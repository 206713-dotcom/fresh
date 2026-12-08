/* Physics Bites: A Level question generators (Cambridge 9702 style, original). */
(function () {
  const G = PB.gen, f = PB.fnum;
  // constants as on the Cambridge 9702 data sheet
  const g = 9.81, c = 3.00e8, e = 1.60e-19, h = 6.63e-34, me = 9.11e-31, mp = 1.67e-27, amu = 1.66e-27, e0 = 8.85e-12,
    Gc = 6.67e-11, NA = 6.02e23, kB = 1.38e-23, Rm = 8.31, sig = 5.67e-8;
  const PI = Math.PI, deg = PI / 180, sin = x => Math.sin(x * deg), cos = x => Math.cos(x * deg), tan = x => Math.tan(x * deg);
  // x rounded properly to n s.f. (3 by default) as a string
  const s3 = (x, n) => { n = n || 3; return PB.sf(+(+x).toPrecision(n), n); };
  // an answer with its unit
  const ans = (x, u, n) => s3(x, n) + (u ? (u === '°' ? '' : ' ') + u : '');
  // a given value rounded to 3 s.f. (so the answer is worked from what is printed)
  const p3 = x => +(+x).toPrecision(3);
  const N = (q, n, u, steps, w) => ({ q, n, u, steps, w });
  // 'a 5' but 'an 8', 'an 11', 'an 18'
  const aN = x => (/^(8|1[18](\.\d+)?$|1[18]\d{3}(\.\d+)?$)/.test(f(x)) ? 'an ' : 'a ') + f(x), AN = x => { const s = aN(x); return s[0].toUpperCase() + s.slice(1); };
  const C = (R, q, right, wrong, w) => { const m = R.mc(right, wrong); return { q, o: m.o, k: m.k, w }; };
  // a choice template from a list of facts { q, a, x: [wrong, ...], w? }; w is the shared key idea
  const facts = (d, list, w) => ({ d, make: R => { const it = R.pick(list); return C(R, it.q, it.a, R.shuffle(it.x).slice(0, 3), it.w || w); } });

  /* ---------- Units, uncertainties & vectors ---------- */
  const BASE = [['force', 'kg m s⁻²'], ['energy', 'kg m² s⁻²'], ['power', 'kg m² s⁻³'], ['pressure', 'kg m⁻¹ s⁻²'], ['electric charge', 'A s'],
    ['potential difference', 'kg m² s⁻³ A⁻¹'], ['resistance', 'kg m² s⁻³ A⁻²'], ['momentum', 'kg m s⁻¹'], ['density', 'kg m⁻³'],
    ['the Young modulus', 'kg m⁻¹ s⁻²'], ['the spring constant', 'kg s⁻²'], ['specific heat capacity', 'm² s⁻² K⁻¹'], ['resistivity', 'kg m³ s⁻³ A⁻²']];
  const PW = { 1: '', 2: '²', 3: '³' };
  G('al-units', [
    { d: 1, make(R) {
      const [qn, un] = R.pick(BASE);
      const wr = R.shuffle([...new Set(BASE.map(b => b[1]).filter(x => x !== un))]).slice(0, 3);
      return C(R, `What are the SI base units of ${qn}?`, un, wr, 'Write a defining equation for the quantity and replace every quantity in it by its base units.');
    } },
    { d: 1, make(R) {
      const [what, L, dL, un] = R.pick([['A length', R.step(20, 95, 0.5), R.pick([0.1, 0.2, 0.5]), 'cm'], ['A time', R.step(10, 60, 0.1), R.pick([0.1, 0.2, 0.3]), 's'],
        ['A mass', R.step(50, 400, 1), R.pick([1, 2, 5]), 'g'], ['A current', R.step(0.2, 2.5, 0.05), R.pick([0.01, 0.02, 0.05]), 'A']]);
      const p = dL / L * 100;
      return N(`${what} is measured as (${f(L)} ± ${f(dL)}) ${un}. What is its percentage uncertainty?`, p, '%',
        ['percentage uncertainty = absolute uncertainty / value × 100', `= ${f(dL)} / ${f(L)} × 100`, `= ${ans(p, '%', 2)}`],
        'Divide the absolute uncertainty by the measured value, then multiply by 100.');
    } },
    { d: 2, make(R) {
      const Rv = R.step(2, 20, 0.1), d = R.step(0.20, 0.50, 0.01), L = R.int(50, 100);
      const pR = 0.1 / Rv * 100, pd = 0.01 / d * 100, pL = 0.1 / L * 100, p = pR + 2 * pd + pL;
      return N(`The resistivity of a wire is found from ρ = πd²R / (4L). R = (${f(Rv)} ± 0.1) Ω, d = (${f(d)} ± 0.01) mm and L = (${f(L)} ± 0.1) cm. What is the percentage uncertainty in ρ?`, p, '%',
        ['%ρ = %R + 2 × %d + %L (π and 4 have no uncertainty)', `= ${s3(pR, 2)} + 2 × ${s3(pd, 2)} + ${s3(pL, 2)}`, `= ${ans(p, '%', 2)}`],
        'A quantity squared doubles its percentage uncertainty: d² counts twice.');
    } },
    { d: 2, make(R) {
      const pw = R.shuffle([1, 2, 3, 0.5]).slice(0, 3), pc = [R.int(1, 4), R.int(1, 5), R.int(1, 3)].map(x => x * R.pick([0.5, 1]));
      const t = (L, k) => k === 0.5 ? '√' + L : L + PW[k];
      const p = pw[0] * pc[0] + pw[1] * pc[1] + pw[2] * pc[2];
      return N(`A quantity is calculated from X = ${t('A', pw[0])} × ${t('B', pw[1])} / ${t('C', pw[2])}. The percentage uncertainties in A, B and C are ${f(pc[0])}%, ${f(pc[1])}% and ${f(pc[2])}%. What is the percentage uncertainty in X?`, p, '%',
        ['Percentage uncertainties add for products and quotients, each multiplied by its power', `%X = ${f(pw[0])} × ${f(pc[0])} + ${f(pw[1])} × ${f(pc[1])} + ${f(pw[2])} × ${f(pc[2])}`, `= ${ans(p, '%', 2)}`],
        'Dividing still adds percentage uncertainties, and a square root halves one.');
    } },
    { d: 2, make(R) {
      const F = R.int(12, 90), th = R.pick([15, 20, 25, 30, 35, 40, 50, 55, 60, 65, 70]), hz = R.r() < 0.5;
      const what = R.pick(['A rope pulls a sledge', 'A cable pulls a crate', 'A child pulls a trolley by its handle']);
      const n = hz ? F * cos(th) : F * sin(th);
      return N(`${what} with a force of ${f(F)} N at ${f(th)}° above the horizontal. What is the ${hz ? 'horizontal' : 'vertical'} component of the force?`, n, 'N',
        [hz ? 'horizontal component = F cos θ' : 'vertical component = F sin θ', `= ${f(F)} × ${hz ? 'cos' : 'sin'} ${f(th)}°`, `= ${ans(n, 'N')}`],
        'The component next to the angle uses cos; the one opposite the angle uses sin.');
    } },
    { d: 2, make(R) {
      const vb = R.step(1.5, 5, 0.1), vc = R.step(0.5, 3, 0.1), ang = R.r() < 0.5;
      const n = ang ? Math.atan(vc / vb) / deg : Math.hypot(vb, vc);
      return N(`A boat is steered straight across a river at ${f(vb)} m/s relative to the water. The river flows at ${f(vc)} m/s parallel to the banks. ${ang ? 'At what angle to the straight-across direction does the boat actually travel?' : 'What is the resultant speed of the boat?'}`, n, ang ? '°' : 'm/s',
        ang ? ['tan θ = current / boat speed', `θ = tan⁻¹(${f(vc)} / ${f(vb)})`, `= ${ans(n, '°')}`] : ['The velocities are perpendicular: v = √(vb² + vc²)', `= √(${f(vb)}² + ${f(vc)}²)`, `= ${ans(n, 'm/s')}`],
        'Perpendicular vectors combine by Pythagoras, not by simple addition.');
    } },
    { d: 3, make(R) {
      const m = R.step(20, 90, 0.1), d = R.step(2.00, 3.50, 0.01);
      const rho = m / (PI * d * d * d / 6) * 1000, p = 0.1 / m * 100 + 3 * 0.01 / d * 100, n = rho * p / 100;
      return N(`A ball bearing has mass (${f(m)} ± 0.1) g and diameter (${f(d)} ± 0.01) cm. What is the absolute uncertainty in its density, in kg m⁻³?`, n, 'kg m⁻³',
        [`ρ = m / (πd³/6) = ${s3(rho)} kg m⁻³`, `%ρ = %m + 3 × %d = ${s3(0.1 / m * 100, 2)} + 3 × ${s3(0.01 / d * 100, 2)} = ${s3(p, 2)}%`, `Δρ = ${s3(p, 2)}% of ${s3(rho)} = ${ans(n, 'kg m⁻³', 2)}`],
        'The diameter is cubed, so its percentage uncertainty counts three times.');
    } },
    { d: 3, make(R) {
      const L = R.step(0.400, 1.200, 0.005), t = +(20 * 2 * PI * Math.sqrt(L / g)).toFixed(1);
      const pL = 0.002 / L * 100, pt = 0.2 / t * 100, p = pL + 2 * pt;
      return N(`A student finds g from g = 4π²L / T². The pendulum length is (${f(L)} ± 0.002) m and the time for 20 oscillations is (${f(t)} ± 0.2) s. What is the percentage uncertainty in g?`, p, '%',
        [`%L = 0.002 / ${f(L)} × 100 = ${s3(pL, 2)}%; %T = 0.2 / ${f(t)} × 100 = ${s3(pt, 2)}% (the same as for 20T)`, `%g = %L + 2 × %T`, `= ${ans(p, '%', 2)}`],
        'Timing many oscillations keeps the same absolute uncertainty but shrinks the percentage one.');
    } }
  ]);

  /* ---------- Kinematics ---------- */
  G('al-kinematics', [
    { d: 1, make(R) {
      const u = R.int(0, 15), a = R.step(0.5, 3, 0.1), t = R.int(3, 12), v = u + a * t;
      return N(`A car moving at ${f(u)} m/s accelerates uniformly at ${f(a)} m/s² for ${f(t)} s. What is its final speed?`, v, 'm/s',
        ['v = u + at', `= ${f(u)} + ${f(a)} × ${f(t)}`, `= ${ans(v, 'm/s')}`], 'Acceleration is the change in velocity each second.');
    } },
    { d: 1, make(R) {
      const a = R.step(0.5, 4, 0.1), t = R.int(4, 15), s = 0.5 * a * t * t;
      const who = R.pick(['A train', 'A car', 'A motorbike', 'A bus']);
      return N(`${who} starts from rest and accelerates uniformly at ${f(a)} m/s² for ${f(t)} s. How far does it travel?`, s, 'm',
        ['s = ut + ½at² with u = 0', `= ½ × ${f(a)} × ${f(t)}²`, `= ${ans(s, 'm')}`], 'Do not forget to square the time.');
    } },
    { d: 2, make(R) {
      const u = R.int(12, 35), a = R.step(3, 8, 0.5), s = u * u / (2 * a);
      return N(`A car travelling at ${f(u)} m/s brakes with a uniform deceleration of ${f(a)} m/s². What is its braking distance?`, s, 'm',
        ['v² = u² + 2as with v = 0 and a = −' + f(a) + ' m/s²', `s = u² / (2a) = ${f(u)}² / (2 × ${f(a)})`, `= ${ans(s, 'm')}`],
        'Braking distance goes with the square of the speed.');
    } },
    { d: 2, make(R) {
      const u = R.step(5, 25, 0.5), hh = R.r() < 0.5, H = u * u / (2 * g), t = u / g;
      return N(`A ball is thrown vertically upwards at ${f(u)} m/s. Ignoring air resistance, ${hh ? 'what maximum height does it reach' : 'how long does it take to reach its highest point'}? (g = 9.81 m/s²)`, hh ? H : t, hh ? 'm' : 's',
        hh ? ['At the top v = 0: 0 = u² − 2gs', `s = u² / (2g) = ${f(u)}² / (2 × 9.81)`, `= ${ans(H, 'm')}`] : ['At the top v = 0: 0 = u − gt', `t = u / g = ${f(u)} / 9.81`, `= ${ans(t, 's')}`],
        'At the highest point the velocity is zero but the acceleration is still g downwards.');
    } },
    { d: 2, make(R) {
      const H = R.step(2, 80, 0.5), tm = R.r() < 0.5, t = Math.sqrt(2 * H / g), v = Math.sqrt(2 * g * H);
      return N(`A stone is dropped from rest from a height of ${f(H)} m. Ignoring air resistance, ${tm ? 'how long does it take to reach the ground' : 'at what speed does it hit the ground'}?`, tm ? t : v, tm ? 's' : 'm/s',
        tm ? ['s = ½gt²', `t = √(2s/g) = √(2 × ${f(H)} / 9.81)`, `= ${ans(t, 's')}`] : ['v² = u² + 2gs with u = 0', `v = √(2 × 9.81 × ${f(H)})`, `= ${ans(v, 'm/s')}`],
        'Free-fall time grows with the square root of the height, not in proportion to it.');
    } },
    { d: 2, make(R) {
      const u = R.int(2, 12), v = u + R.int(4, 20), t = R.int(4, 20), s = (u + v) / 2 * t;
      return N(`A runner's speed increases uniformly from ${f(u)} m/s to ${f(v)} m/s in ${f(t)} s. How far does the runner travel in this time?`, s, 'm',
        ['s = (u + v)t / 2', `= (${f(u)} + ${f(v)}) × ${f(t)} / 2`, `= ${ans(s, 'm')}`], 'For uniform acceleration the average velocity is (u + v)/2.');
    } },
    { d: 3, make(R) {
      const u = R.step(4, 18, 0.5), H = R.int(10, 60);
      const t = (u + Math.sqrt(u * u + 2 * g * H)) / g;
      return N(`A ball is thrown vertically upwards at ${f(u)} m/s from the edge of a cliff ${f(H)} m above the sea. Ignoring air resistance, how long after being thrown does it hit the sea?`, t, 's',
        ['Take up as positive: −' + f(H) + ' = ' + f(u) + 't − ½ × 9.81 × t²', `4.905t² − ${f(u)}t − ${f(H)} = 0`, `t = [${f(u)} + √(${f(u)}² + 4 × 4.905 × ${f(H)})] / 9.81 = ${ans(t, 's')}`],
        'The displacement is negative: the ball ends below where it started.');
    } },
    { d: 3, make(R) {
      const v = R.int(13, 31), tr = R.step(0.5, 1.2, 0.1), a = R.step(4, 8, 0.5), s = v * tr + v * v / (2 * a);
      return N(`A driver travelling at ${f(v)} m/s sees a hazard. The reaction time is ${f(tr)} s, then the brakes give a uniform deceleration of ${f(a)} m/s². What is the total stopping distance?`, s, 'm',
        [`thinking distance = ${f(v)} × ${f(tr)} = ${s3(v * tr)} m`, `braking distance = v² / (2a) = ${f(v)}² / (2 × ${f(a)}) = ${s3(v * v / (2 * a))} m`, `total = ${ans(s, 'm')}`],
        'During the reaction time the car still moves at full speed.');
    } },
    { d: 3, make(R) {
      const a1 = R.step(0.5, 2, 0.1), t1 = R.int(5, 20), t2 = R.int(10, 60), a2 = R.step(0.5, 3, 0.1), v = a1 * t1;
      const s = 0.5 * v * t1 + v * t2 + v * v / (2 * a2);
      return N(`A tram starts from rest and accelerates at ${f(a1)} m/s² for ${f(t1)} s, travels at constant speed for ${f(t2)} s, then decelerates uniformly at ${f(a2)} m/s² until it stops. What is the total distance travelled?`, s, 'm',
        [`top speed v = ${f(a1)} × ${f(t1)} = ${s3(v)} m/s`, `distances: ½ × ${s3(v)} × ${f(t1)} + ${s3(v)} × ${f(t2)} + ${s3(v)}² / (2 × ${f(a2)})`, `= ${ans(s, 'm')}`],
        'Split the journey into stages; the area under the v–t graph is the distance.');
    } }
  ]);

  /* ---------- Projectile motion ---------- */
  G('al-projectile', [
    { d: 1, make(R) {
      const [what, H, v] = R.pick([['A ball rolls off a horizontal table top', R.step(0.70, 1.20, 0.05), R.step(0.5, 3, 0.1)], ['A stone is kicked horizontally off a cliff', R.int(10, 60), R.int(3, 15)], ['A parcel slides horizontally off a flat roof', R.step(3, 15, 0.5), R.step(1, 6, 0.5)]]), t = Math.sqrt(2 * H / g);
      return N(`${what} ${f(H)} m high at ${f(v)} m/s. Ignoring air resistance, how long is it in the air?`, t, 's',
        ['Vertically: s = ½gt² (initial vertical velocity is zero)', `t = √(2 × ${f(H)} / 9.81)`, `= ${ans(t, 's')}`],
        'The horizontal speed does not change the time to fall.');
    } },
    { d: 2, make(R) {
      const H = R.step(1, 50, 0.5), v = R.int(3, 25), t = Math.sqrt(2 * H / g), x = v * t;
      const what = R.pick(['A ball is kicked horizontally off a cliff', 'A stone is thrown horizontally from a bridge', 'A parcel slides horizontally off a roof']);
      return N(`${what} ${f(H)} m above the ground at ${f(v)} m/s. Ignoring air resistance, how far horizontally does it travel before landing?`, x, 'm',
        [`time to fall: t = √(2 × ${f(H)} / 9.81) = ${s3(t)} s`, `x = vt = ${f(v)} × ${s3(t)}`, `= ${ans(x, 'm')}`],
        'Horizontal and vertical motions are independent: horizontally the speed is constant.');
    } },
    { d: 2, make(R) {
      const u = R.int(8, 30), th = R.int(15, 75), t = 2 * u * sin(th) / g;
      return N(`A ball is projected from level ground at ${f(u)} m/s at ${f(th)}° above the horizontal. Ignoring air resistance, what is its time of flight?`, t, 's',
        [`vertical component = ${f(u)} sin ${f(th)}° = ${s3(u * sin(th))} m/s`, 't = 2u sin θ / g', `= ${ans(t, 's')}`],
        'Only the vertical component decides how long the ball stays up.');
    } },
    { d: 2, make(R) {
      const u = R.int(8, 30), th = R.int(15, 75), H = Math.pow(u * sin(th), 2) / (2 * g);
      return N(`A ball is launched at ${f(u)} m/s at ${f(th)}° above the horizontal. Ignoring air resistance, what is the maximum height it rises above its starting point?`, H, 'm',
        [`vertical component = ${f(u)} sin ${f(th)}° = ${s3(u * sin(th))} m/s`, 'At the top vertical velocity = 0: H = (u sin θ)² / (2g)', `= ${ans(H, 'm')}`],
        'Use the vertical component only; the horizontal velocity is still there at the top.');
    } },
    { d: 3, make(R) {
      const u = R.int(8, 30), th = R.int(15, 75), x = u * u * sin(2 * th) / g;
      return N(`A golf ball is hit from level ground at ${f(u)} m/s at ${f(th)}° to the horizontal. Ignoring air resistance, how far away does it land?`, x, 'm',
        [`time of flight t = 2 × ${f(u)} sin ${f(th)}° / 9.81 = ${s3(2 * u * sin(th) / g)} s`, `range = u cos θ × t = ${s3(u * cos(th))} × ${s3(2 * u * sin(th) / g)}`, `= ${ans(x, 'm')}`],
        'Range = horizontal speed × time of flight.');
    } },
    { d: 3, make(R) {
      const H = R.step(2, 60, 0.5), v = R.int(4, 25), vy = Math.sqrt(2 * g * H), s = Math.hypot(v, vy);
      return N(`A stone is thrown horizontally at ${f(v)} m/s from a height of ${f(H)} m. Ignoring air resistance, what is its speed just before it hits the ground?`, s, 'm/s',
        [`vertical velocity: vy = √(2 × 9.81 × ${f(H)}) = ${s3(vy)} m/s`, `speed = √(${f(v)}² + ${s3(vy)}²)`, `= ${ans(s, 'm/s')}`],
        'Combine the unchanged horizontal velocity with the vertical velocity by Pythagoras.');
    } },
    { d: 3, make(R) {
      const H = R.step(2, 60, 0.5), v = R.int(4, 25), vy = Math.sqrt(2 * g * H), a = Math.atan(vy / v) / deg;
      return N(`A ball leaves a horizontal ledge at ${f(v)} m/s and falls ${f(H)} m to the ground. Ignoring air resistance, at what angle below the horizontal does it hit the ground?`, a, '°',
        [`vy = √(2 × 9.81 × ${f(H)}) = ${s3(vy)} m/s`, `tan θ = vy / vx = ${s3(vy)} / ${f(v)}`, `θ = ${ans(a, '°')}`],
        'The direction of motion is set by the ratio of the vertical and horizontal velocities.');
    } },
    { d: 3, make(R) {
      const u = R.int(14, 30), th = R.int(25, 60), rng = u * u * sin(2 * th) / g, x = Math.round(rng * R.step(0.3, 0.7, 0.05));
      const y = x * tan(th) - g * x * x / (2 * u * u * cos(th) * cos(th));
      return N(`A ball is kicked from the ground at ${f(u)} m/s at ${f(th)}° above the horizontal towards a wall ${f(x)} m away. Ignoring air resistance, how high above the ground is the ball when it reaches the wall?`, y, 'm',
        [`t = x / (u cos θ) = ${f(x)} / (${f(u)} cos ${f(th)}°) = ${s3(x / (u * cos(th)))} s`, `y = (u sin θ)t − ½gt²`, `= ${ans(y, 'm')}`],
        'Find the time from the horizontal motion, then use it in the vertical motion.');
    } }
  ]);

  /* ---------- Dynamics ---------- */
  G('al-dynamics', [
    { d: 1, make(R) {
      const m = R.int(2, 40), fr = R.int(2, 30), F = fr + R.int(5, 60), a = (F - fr) / m;
      return N(`${AN(m)} kg box is pulled along a floor by a horizontal force of ${f(F)} N. The frictional force is ${f(fr)} N. What is its acceleration?`, a, 'm/s²',
        [`resultant force = ${f(F)} − ${f(fr)} = ${f(F - fr)} N`, `a = F / m = ${f(F - fr)} / ${f(m)}`, `= ${ans(a, 'm/s²')}`], 'Use the resultant force in F = ma, not the applied force.');
    } },
    { d: 2, make(R) {
      const th = R.int(10, 40), a = g * sin(th);
      return N(`A block slides down a smooth (frictionless) slope inclined at ${f(th)}° to the horizontal. What is its acceleration? (g = 9.81 m/s²)`, a, 'm/s²',
        ['component of weight along the slope = mg sin θ', `a = g sin θ = 9.81 × sin ${f(th)}°`, `= ${ans(a, 'm/s²')}`], 'Along the slope use sin θ; the normal reaction balances mg cos θ.');
    } },
    { d: 2, make(R) {
      const m = R.int(2, 25), th = R.int(20, 45), fr = +(m * g * sin(th) * R.step(0.2, 0.7, 0.05)).toFixed(1), a = g * sin(th) - fr / m;
      return N(`${AN(m)} kg crate slides down a ramp inclined at ${f(th)}° to the horizontal. The frictional force on it is ${f(fr)} N. What is its acceleration?`, a, 'm/s²',
        [`component of weight down the slope = ${f(m)} × 9.81 × sin ${f(th)}° = ${s3(m * g * sin(th))} N`, `a = (${s3(m * g * sin(th))} − ${f(fr)}) / ${f(m)}`, `= ${ans(a, 'm/s²')}`],
        'Friction acts up the slope, against the motion.');
    } },
    { d: 2, make(R) {
      const m = R.int(5, 12) * 100, a = R.step(0.5, 2.5, 0.1), cs = R.int(0, 3);
      const txt = ['accelerating upwards', 'accelerating downwards', 'moving upwards and slowing down', 'moving downwards and slowing down'][cs];
      const up = cs === 0 || cs === 3, T = m * (g + (up ? a : -a));
      return N(`A lift of total mass ${f(m)} kg is ${txt} at ${f(a)} m/s². What is the tension in the cable?`, T, 'N',
        [`The acceleration is ${up ? 'upwards' : 'downwards'}, so T − mg = ${up ? '+' : '−'}ma`, `T = ${f(m)} × (9.81 ${up ? '+' : '−'} ${f(a)})`, `= ${ans(T, 'N')}`],
        'Decide the direction of the acceleration first: slowing down while moving up means accelerating down.');
    } },
    { d: 3, make(R) {
      const m1 = R.step(0.5, 5, 0.1), m2 = R.step(0.1, 2, 0.1), a = m2 * g / (m1 + m2), T = m1 * a, ask = R.r() < 0.5;
      return N(`${AN(m1)} kg block on a smooth horizontal table is joined by a light string over a frictionless pulley to a hanging ${f(m2)} kg mass. ${ask ? 'What is the tension in the string?' : 'What is the acceleration of the system?'}`, ask ? T : a, ask ? 'N' : 'm/s²',
        ['whole system: m₂g = (m₁ + m₂)a', `a = ${f(m2)} × 9.81 / ${f(+(m1 + m2).toFixed(2))} = ${ask ? s3(a) + ' m/s²' : ans(a, 'm/s²')}`].concat(ask ? [`block on table: T = m₁a = ${f(m1)} × ${s3(a)} = ${ans(T, 'N')}`] : []),
        'The hanging weight accelerates both masses; the tension is less than the hanging weight.');
    } },
    { d: 2, make(R) {
      const m = R.int(55, 95), k = R.step(0.20, 0.30, 0.01), v = Math.sqrt(m * g / k);
      return N(`A skydiver of mass ${f(m)} kg (with equipment) falls with air resistance F = kv², where k = ${f(k)} kg/m. What is the terminal velocity?`, v, 'm/s',
        ['At terminal velocity drag = weight: kv² = mg', `v = √(${f(m)} × 9.81 / ${f(k)})`, `= ${ans(v, 'm/s')}`], 'At terminal velocity the resultant force, and so the acceleration, is zero.');
    } },
    { d: 3, make(R) {
      const m = R.int(55, 95), vt = R.int(40, 60), v = R.int(10, vt - 10), D = m * g * (v / vt) * (v / vt), a = g - D / m;
      return N(`A skydiver of mass ${f(m)} kg has a terminal velocity of ${f(vt)} m/s. Air resistance is proportional to speed squared. What is the acceleration when the speed is ${f(v)} m/s?`, a, 'm/s²',
        [`drag = mg × (v / vt)² = ${f(m)} × 9.81 × (${f(v)}/${f(vt)})² = ${s3(D)} N`, `a = (mg − drag) / m`, `= ${ans(a, 'm/s²')}`],
        'At terminal velocity drag equals weight; at lower speeds drag is a fraction (v/vt)² of it.');
    } },
    { d: 3, make(R) {
      const m1 = R.int(9, 16) * 100, m2 = R.int(3, 8) * 100, r1 = R.int(3, 8) * 100, r2 = R.int(1, 4) * 100, F = r1 + r2 + R.int(10, 40) * 100;
      const a = (F - r1 - r2) / (m1 + m2), T = m2 * a + r2;
      return N(`${AN(m1)} kg car tows ${aN(m2)} kg trailer. The driving force is ${f(F)} N. Resistive forces are ${f(r1)} N on the car and ${f(r2)} N on the trailer. What is the tension in the tow bar?`, T, 'N',
        [`whole system: a = (${f(F)} − ${f(r1)} − ${f(r2)}) / (${f(m1)} + ${f(m2)}) = ${s3(a)} m/s²`, `trailer alone: T − ${f(r2)} = ${f(m2)} × ${s3(a)}`, `T = ${ans(T, 'N')}`],
        'Find a from the whole system, then apply F = ma to the trailer alone.');
    } },
    { d: 1, make(R) {
      const st = R.pick([
        { s: 'just after it is released', a: 'Drag is zero and the acceleration is g.', o: 'any' },
        { s: 'as its speed increases', a: 'Drag increases, so the acceleration decreases.', o: 'any' },
        { s: 'when it has reached terminal velocity', a: 'Drag equals weight and the acceleration is zero.', o: 'any' },
        { s: 'just after the parachute opens', a: 'Drag is greater than weight, so it decelerates.', o: 'para' }]);
      const who = st.o === 'para' ? 'A skydiver' : R.pick(['A skydiver', 'A steel ball dropped in oil', 'A raindrop falling through air']);
      const all = ['Drag is zero and the acceleration is g.', 'Drag increases, so the acceleration decreases.', 'Drag equals weight and the acceleration is zero.', 'Drag is greater than weight, so it decelerates.', 'Drag equals weight, so it stops moving.'];
      return C(R, `${who} falls vertically. Which statement is correct ${st.s}?`, st.a, R.shuffle(all.filter(x => x !== st.a)).slice(0, 3),
        'Weight is constant; drag grows with speed until it balances the weight.');
    } }
  ]);

  /* ---------- Momentum ---------- */
  G('al-momentum', [
    { d: 1, make(R) {
      const [what, m, v] = R.pick([['tennis ball', R.int(55, 60), R.int(20, 50)], ['cricket ball', R.int(155, 165), R.int(20, 40)], ['bullet', R.int(5, 15), R.int(300, 900)], ['golf ball', R.int(44, 46), R.int(30, 70)]]);
      const p = m / 1000 * v;
      return N(`A ${what} of mass ${f(m)} g moves at ${f(v)} m/s. What is its momentum?`, p, 'kg m/s',
        ['p = mv (mass in kg)', `= ${f(m / 1000)} × ${f(v)}`, `= ${ans(p, 'kg m/s')}`], 'Convert grams to kilograms before multiplying.');
    } },
    { d: 2, make(R) {
      const m1 = R.step(0.5, 3, 0.1), m2 = R.step(0.5, 3, 0.1), v1 = R.step(0.5, 4, 0.1), v = m1 * v1 / (m1 + m2);
      return N(`${AN(m1)} kg trolley moving at ${f(v1)} m/s collides with a stationary ${f(m2)} kg trolley and they stick together. What is their common velocity?`, v, 'm/s',
        ['momentum before = momentum after', `${f(m1)} × ${f(v1)} = (${f(m1)} + ${f(m2)})v`, `v = ${ans(v, 'm/s')}`], 'Total momentum is conserved; the combined mass moves off together.');
    } },
    { d: 2, make(R) {
      const m = R.int(50, 450), v1 = R.int(5, 30), v2 = R.int(2, v1), t = R.int(5, 40), F = m / 1000 * (v1 + v2) / (t / 1000);
      const what = R.pick(['ball hits a wall', 'ball hits a bat', 'football hits a goalpost']);
      return N(`${AN(m)} g ${what} at ${f(v1)} m/s and bounces straight back at ${f(v2)} m/s. Contact lasts ${f(t)} ms. What is the average force on the ball?`, F, 'N',
        [`Δp = m(v₂ − v₁) = ${f(m / 1000)} × (${f(v2)} − (−${f(v1)})) = ${s3(m / 1000 * (v1 + v2))} kg m/s`, `F = Δp / Δt = ${s3(m / 1000 * (v1 + v2))} / ${f(t / 1000)}`, `= ${ans(F, 'N')}`],
        'Velocity reverses, so the change in momentum is m(v₁ + v₂), not m(v₁ − v₂).');
    } },
    { d: 2, make(R) {
      const [M, m, v, what] = R.pick([[R.step(3, 6, 0.1), R.int(4, 15), R.int(300, 900), 'rifle'], [R.int(800, 2500), R.int(5, 20), R.int(150, 400), 'cannon'], [R.step(0.8, 1.5, 0.1), R.int(5, 10), R.int(250, 400), 'pistol']]);
      const vr = m / 1000 * v / M;
      return N(`${AN(M)} kg ${what}, initially at rest, fires ${aN(m)} ${what === 'cannon' ? 'kg shell' : 'g bullet'} at ${f(v)} m/s. What is the recoil speed of the ${what}?`, what === 'cannon' ? m * v / M : vr, 'm/s',
        ['total momentum before = 0, so momentum of gun = momentum of projectile', `V = mv / M = ${f(what === 'cannon' ? m : m / 1000)} × ${f(v)} / ${f(M)}`, `= ${ans(what === 'cannon' ? m * v / M : vr, 'm/s')}`],
        'From rest, the two pieces have equal and opposite momenta.');
    } },
    { d: 3, make(R) {
      const m1 = R.step(0.5, 3, 0.1), m2 = R.step(0.5, 3, 0.1), v1 = R.step(1, 5, 0.1), v = m1 * v1 / (m1 + m2);
      const lost = 0.5 * m1 * v1 * v1 - 0.5 * (m1 + m2) * v * v;
      return N(`${AN(m1)} kg trolley at ${f(v1)} m/s hits a stationary ${f(m2)} kg trolley and they stick together. How much kinetic energy is lost in the collision?`, lost, 'J',
        [`v = ${f(m1)} × ${f(v1)} / ${f(m1 + m2)} = ${s3(v)} m/s`, `KE before = ½ × ${f(m1)} × ${f(v1)}² = ${s3(0.5 * m1 * v1 * v1)} J; after = ½ × ${f(m1 + m2)} × ${s3(v)}² = ${s3(0.5 * (m1 + m2) * v * v)} J`, `loss = ${ans(lost, 'J')}`],
        'Momentum is conserved but kinetic energy is not in an inelastic collision.');
    } },
    { d: 3, make(R) {
      let m1 = R.step(0.5, 3, 0.5), m2 = R.step(0.5, 3, 0.5); if (m1 === m2) m2 = m1 + 0.5;
      const u1 = R.step(1, 4, 0.5), v1 = (m1 - m2) / (m1 + m2) * u1, v2 = 2 * m1 / (m1 + m2) * u1, first = R.r() < 0.5;
      return N(`${AN(m1)} kg ball moving at ${f(u1)} m/s makes a head-on, perfectly elastic collision with a stationary ${f(m2)} kg ball. What is the velocity of the ${first ? `${f(m1)} kg` : `${f(m2)} kg`} ball afterwards? (Take the initial direction as positive.)`, first ? v1 : v2, 'm/s',
        [`momentum: ${f(m1)} × ${f(u1)} = ${f(m1)}v₁ + ${f(m2)}v₂`, `elastic: relative speed of approach = separation, so v₂ − v₁ = ${f(u1)}`, `v₁ = ${ans(v1, 'm/s')}, v₂ = ${ans(v2, 'm/s')}`],
        'For an elastic collision, solve the momentum equation together with v₂ − v₁ = u₁ − u₂.');
    } },
    { d: 3, make(R) {
      let m1, m2, v1, v2, v;
      do { m1 = R.step(0.5, 3, 0.1); m2 = R.step(0.5, 3, 0.1); v1 = R.step(0.5, 4, 0.1); v2 = R.step(0.5, 4, 0.1); v = (m1 * v1 - m2 * v2) / (m1 + m2); } while (Math.abs(v) < 0.05);
      return N(`${AN(m1)} kg trolley moving right at ${f(v1)} m/s collides head-on with ${aN(m2)} kg trolley moving left at ${f(v2)} m/s. They stick together. What is their velocity afterwards? (Take right as positive.)`, v, 'm/s',
        ['total momentum before = m₁v₁ + m₂(−v₂)', `= ${f(m1)} × ${f(v1)} − ${f(m2)} × ${f(v2)} = ${s3(m1 * v1 - m2 * v2)} kg m/s`, `v = ${s3(m1 * v1 - m2 * v2)} / ${f(m1 + m2)} = ${ans(v, 'm/s')}`],
        'Momentum is a vector: give the leftward momentum a minus sign.');
    } },
    facts(1, [
      { q: 'In an inelastic collision between two trolleys on a smooth track, which quantity is conserved?', a: 'the total momentum', x: ['the total kinetic energy', 'the speed of each trolley', 'the momentum of each trolley'] },
      { q: 'Which statement is true for a perfectly elastic collision?', a: 'The relative speed of approach equals the relative speed of separation.', x: ['The objects stick together.', 'Some kinetic energy becomes heat.', 'Momentum is lost but kinetic energy is kept.'] },
      { q: 'A ball of mass m hits a wall at speed v and rebounds at the same speed. What is the magnitude of its change in momentum?', a: '2mv', x: ['zero', 'mv', 'mv²'] },
      { q: 'The resultant force on a body is equal to', a: 'its rate of change of momentum', x: ['its change in momentum', 'its momentum × time', 'its rate of change of kinetic energy'] },
      { q: 'A stationary object explodes into two pieces. What is the total momentum of the pieces just afterwards?', a: 'zero', x: ['equal to the kinetic energy released', 'in the direction of the heavier piece', 'in the direction of the lighter piece'] },
      { q: 'Which is a correct unit of impulse (change in momentum)?', a: 'N s', x: ['N s⁻¹', 'J s', 'kg m s⁻²'] }
    ], 'Momentum is always conserved in a collision; kinetic energy only in an elastic one.')
  ]);

  /* ---------- Torque & equilibrium ---------- */
  G('al-equilibrium', [
    { d: 1, make(R) {
      const F = R.int(5, 120), d = R.int(10, 90), M = F * d / 100;
      const what = R.pick(['A spanner is turned', 'A door is pushed', 'A lever is pressed']);
      return N(`${what} with a force of ${f(F)} N applied at right angles, ${f(d)} cm from the pivot. What is the moment of the force?`, M, 'N m',
        ['moment = F × perpendicular distance from the pivot', `= ${f(F)} × ${f(d / 100)}`, `= ${ans(M, 'N m')}`], 'Convert cm to m and use the perpendicular distance.');
    } },
    { d: 2, make(R) {
      const F = R.int(5, 40), D = R.int(30, 45), T = F * D / 100;
      return N(`A driver turns a steering wheel of diameter ${f(D)} cm by applying two equal and opposite forces of ${f(F)} N tangentially at opposite ends of a diameter. What is the torque of this couple?`, T, 'N m',
        ['torque of a couple = one force × perpendicular distance between the forces', `= ${f(F)} × ${f(D / 100)}`, `= ${ans(T, 'N m')}`],
        'Use one of the forces (not both) and the full separation (the diameter).');
    } },
    { d: 2, make(R) {
      const W1 = R.int(20, 70) * 10, d1 = R.step(0.5, 2.0, 0.1); let W2, d2;
      do { W2 = R.int(20, 70) * 10; d2 = W1 * d1 / W2; } while (W2 === W1 || d2 > 2.5 || d2 < 0.3);
      return N(`A uniform see-saw is pivoted at its centre. A child of weight ${f(W1)} N sits ${f(d1)} m from the pivot. How far from the pivot must a child of weight ${f(W2)} N sit on the other side to balance it?`, d2, 'm',
        ['clockwise moment = anticlockwise moment', `${f(W1)} × ${f(d1)} = ${f(W2)} × d`, `d = ${ans(d2, 'm')}`], 'The weight of a uniform see-saw acts at the pivot, so it has no moment.');
    } },
    { d: 3, make(R) {
      const L = R.step(2, 6, 0.5), W = R.int(100, 400), P = R.int(400, 900), x = R.step(0.5, L - 0.5, 0.5), right = R.r() < 0.5;
      const RB = (W * L / 2 + P * x) / L, RA = W + P - RB;
      return N(`A uniform plank of length ${f(L)} m and weight ${f(W)} N rests on supports at each end, A and B. A person of weight ${f(P)} N stands ${f(x)} m from A. What is the upward force from support ${right ? 'B' : 'A'}?`, right ? RB : RA, 'N',
        [`moments about A: R_B × ${f(L)} = ${f(W)} × ${f(L / 2)} + ${f(P)} × ${f(x)}`, `R_B = ${s3(RB)} N`].concat(right ? [] : [`R_A = ${f(W + P)} − ${s3(RB)} = ${ans(RA, 'N')}`]),
        'Take moments about one support to remove its unknown force.');
    } },
    { d: 3, make(R) {
      const W = R.int(50, 300), P = R.pick([0, R.int(50, 400)]), th = R.int(25, 60), T = (W / 2 + P) / sin(th);
      return N(`A uniform horizontal beam of weight ${f(W)} N is hinged to a wall at one end. Its other end is held up by a cable at ${f(th)}° to the beam${P ? ` and carries a load of ${f(P)} N` : ''}. What is the tension in the cable?`, T, 'N',
        [`moments about the hinge (beam length L): T sin ${f(th)}° × L = ${f(W)} × L/2${P ? ` + ${f(P)} × L` : ''}`, `T = (${f(W / 2)}${P ? ` + ${f(P)}` : ''}) / sin ${f(th)}°`, `= ${ans(T, 'N')}`],
        'Only the component of tension perpendicular to the beam has a moment about the hinge.');
    } },
    { d: 2, make(R) {
      let p, y, M, mr, tries = 0;
      do { p = R.int(55, 70); y = R.int(p + 10, 95); M = R.pick([20, 50, 100, 200]); mr = M * (y - p) / (p - 50); tries++; } while ((mr < 60 || mr > 200) && tries < 50);
      return N(`A uniform metre rule balances on a pivot at the ${f(p)} cm mark when ${aN(M)} g mass hangs at the ${f(y)} cm mark. What is the mass of the rule?`, mr, 'g',
        ['The weight of the rule acts at the 50 cm mark', `m × (${f(p)} − 50) = ${f(M)} × (${f(y)} − ${f(p)})`, `m = ${ans(mr, 'g')}`],
        'Measure distances from the pivot, not from the end of the rule.');
    } },
    facts(1, [
      { q: 'A couple consists of', a: 'two equal, opposite, parallel forces whose lines of action do not coincide', x: ['two equal forces acting in the same direction', 'two equal and opposite forces along the same line', 'a single force acting at a distance from a pivot'] },
      { q: 'The torque of a couple is', a: 'one of the forces × the perpendicular distance between them', x: ['the sum of the forces × the perpendicular distance between them', 'one of the forces × the distance from the pivot to it', 'zero, because the forces cancel'] },
      { q: 'The centre of gravity of a body is', a: 'the point through which its whole weight appears to act', x: ['always at its geometric centre', 'the point where most of its mass is', 'the point about which it always rotates'] },
      { q: 'For a body in equilibrium, the principle of moments states that', a: 'the sum of clockwise moments about any point equals the sum of anticlockwise moments about that point', x: ['the clockwise forces equal the anticlockwise forces', 'moments balance only about the centre of gravity', 'each force has zero moment about the pivot'] },
      { q: 'A body is acted on by a couple only. Which statement is correct?', a: 'The resultant force is zero but the resultant torque is not.', x: ['The resultant force and the resultant torque are both zero.', 'The resultant force is not zero but the torque is zero.', 'It accelerates in the direction of the larger force.'] },
      { q: 'A body is in equilibrium when', a: 'the resultant force and the resultant torque on it are both zero', x: ['the resultant force on it is zero, whatever the torque', 'the resultant torque on it is zero, whatever the force', 'it is at rest'] }
    ], 'Equilibrium needs both no resultant force and no resultant torque.')
  ]);

  /* ---------- Density, pressure & upthrust ---------- */
  const LIQ = [['water', 1000], ['sea water', 1030], ['oil', 920], ['paraffin', 800], ['glycerol', 1260]];
  const SOL = [['aluminium', 2700], ['iron', 7900], ['copper', 8900], ['brass', 8500], ['glass', 2500]];
  G('al-fluids', [
    { d: 1, make(R) {
      const [nm, rho] = R.pick(SOL), V = R.int(10, 200), m = p3(rho * V / 1000), d = m / V * 1000;
      return N(`A block of ${nm} has mass ${f(m)} g and volume ${f(V)} cm³. What is its density in kg m⁻³?`, d, 'kg m⁻³',
        ['ρ = m / V', `= ${f(m)} g / ${f(V)} cm³ = ${s3(m / V)} g cm⁻³`, `= ${ans(d, 'kg m⁻³')}`], '1 g cm⁻³ = 1000 kg m⁻³.');
    } },
    { d: 1, make(R) {
      const [nm, rho] = R.pick(LIQ), dh = R.step(0.5, 20, 0.5), p = rho * g * dh / 1000;
      return N(`What is the pressure due to the ${nm} (density ${f(rho)} kg m⁻³) at a depth of ${f(dh)} m below its surface, in kPa?`, p, 'kPa',
        ['Δp = ρgΔh', `= ${f(rho)} × 9.81 × ${f(dh)} = ${s3(p * 1000)} Pa`, `= ${ans(p, 'kPa')}`], 'Pressure in a liquid depends on depth and density, not on the shape of the container.');
    } },
    { d: 2, make(R) {
      const dh = R.step(2, 50, 0.5), p = (1.01e5 + 1030 * g * dh) / 1000;
      return N(`A diver is ${f(dh)} m below the surface of the sea (density 1030 kg m⁻³). Atmospheric pressure is 1.01 × 10⁵ Pa. What is the total pressure on the diver, in kPa?`, p, 'kPa',
        [`ρgh = 1030 × 9.81 × ${f(dh)} = ${s3(1030 * g * dh)} Pa`, 'total pressure = atmospheric pressure + ρgh', `= ${ans(p, 'kPa')}`], 'Total pressure includes the atmosphere pressing on the surface.');
    } },
    { d: 2, make(R) {
      const [nm, rho] = R.pick(LIQ), a = R.int(4, 20), b = R.int(4, 20), cc = R.int(4, 20), V = a * b * cc * 1e-6, U = rho * g * V;
      return N(`A block measuring ${f(a)} cm × ${f(b)} cm × ${f(cc)} cm is fully submerged in ${nm} of density ${f(rho)} kg m⁻³. What is the upthrust on it?`, U, 'N',
        [`V = ${f(a * b * cc)} cm³ = ${f(V)} m³`, `upthrust = ρgV = ${f(rho)} × 9.81 × ${f(V)}`, `= ${ans(U, 'N')}`], 'Upthrust is the weight of fluid displaced: use the fluid density, not the block density.');
    } },
    { d: 3, make(R) {
      const [nm, rs] = R.pick(SOL), V = R.int(50, 500), rl = R.pick([1000, 1030]), Rd = (rs - rl) * g * V * 1e-6;
      return N(`A ${nm} object (density ${f(rs)} kg m⁻³) of volume ${f(V)} cm³ hangs from a newton meter while fully submerged in ${rl === 1000 ? 'water' : 'sea water'} of density ${f(rl)} kg m⁻³. What does the newton meter read?`, Rd, 'N',
        [`weight = ${f(rs)} × 9.81 × ${f(V * 1e-6)} = ${s3(rs * g * V * 1e-6)} N`, `upthrust = ${f(rl)} × 9.81 × ${f(V * 1e-6)} = ${s3(rl * g * V * 1e-6)} N`, `reading = weight − upthrust = ${ans(Rd, 'N')}`],
        'The newton meter reads the weight minus the upthrust.');
    } },
    { d: 3, make(R) {
      const [nm, ro, rl, ln] = R.pick([['wooden', R.int(50, 80) * 10, 1000, 'water'], ['ice', 920, 1030, 'sea water'], ['wooden', R.int(40, 75) * 10, 1030, 'sea water'], ['plastic', R.int(85, 95) * 10, 1000, 'water']]);
      const a = R.int(5, 30), d = a * ro / rl;
      return N(`A ${nm} cube of side ${f(a)} cm and density ${f(ro)} kg m⁻³ floats upright in ${ln} (density ${f(rl)} kg m⁻³). How deep is the bottom of the cube below the surface, in cm?`, d, 'cm',
        ['Floating: upthrust = weight, so ρ_liquid × g × a²d = ρ_cube × g × a³', `d = a × ρ_cube / ρ_liquid = ${f(a)} × ${f(ro)} / ${f(rl)}`, `= ${ans(d, 'cm')}`],
        'A floating object displaces its own weight of liquid.');
    } },
    { d: 2, make(R) {
      const [nm, rho] = R.pick([['water', 1000], ['mercury', 13600], ['oil', 920]]), dp = R.int(2, 30) * 100, dh = dp / (rho * g) * 100;
      return N(`A U-tube manometer containing ${nm} (density ${f(rho)} kg m⁻³) is connected to a gas supply whose pressure is ${f(dp)} Pa above atmospheric pressure. What is the difference in liquid levels, in cm?`, dh, 'cm',
        ['Δp = ρgΔh', `Δh = ${f(dp)} / (${f(rho)} × 9.81) = ${s3(dh / 100)} m`, `= ${ans(dh, 'cm')}`], 'A denser liquid gives a smaller height difference for the same pressure.');
    } }
  ]);

  /* ---------- Work, energy & power ---------- */
  G('al-energy', [
    { d: 1, make(R) {
      const [what, m, v] = R.pick([['car', R.int(8, 20) * 100, R.int(10, 35)], ['cyclist and bicycle', R.int(60, 100), R.int(4, 15)], ['ball', R.step(0.1, 0.5, 0.05), R.int(5, 40)], ['lorry', R.int(10, 40) * 1000, R.int(8, 25)]]);
      const E = 0.5 * m * v * v, kj = E > 1e4;
      return N(`A ${what} of mass ${f(m)} kg moves at ${f(v)} m/s. What is its kinetic energy${kj ? ', in kJ' : ''}?`, kj ? E / 1000 : E, kj ? 'kJ' : 'J',
        ['KE = ½mv²', `= ½ × ${f(m)} × ${f(v)}²`, `= ${ans(kj ? E / 1000 : E, kj ? 'kJ' : 'J')}`], 'Square the speed only, not the mass.');
    } },
    { d: 1, make(R) {
      const m = R.int(2, 80), dh = R.step(0.5, 30, 0.5), E = m * g * dh;
      return N(`${AN(m)} kg load is lifted vertically through ${f(dh)} m. What is its gain in gravitational potential energy?`, E, 'J',
        ['ΔEp = mgΔh', `= ${f(m)} × 9.81 × ${f(dh)}`, `= ${ans(E, 'J')}`], 'Use the vertical height gained.');
    } },
    { d: 2, make(R) {
      const F = R.int(3, 12) * 100, v = R.int(15, 35), P = F * v / 1000;
      return N(`A car travels at a constant ${f(v)} m/s against total resistive forces of ${f(F)} N. What useful power does the engine deliver, in kW?`, P, 'kW',
        ['At constant speed, driving force = resistive force', `P = Fv = ${f(F)} × ${f(v)} = ${s3(F * v)} W`, `= ${ans(P, 'kW')}`], 'P = Fv uses the driving force, which equals the resistance at steady speed.');
    } },
    { d: 2, make(R) {
      const m = R.int(20, 200), dh = R.step(2, 20, 0.5), t = R.int(5, 40), Pin = Math.ceil(m * g * dh / t / R.step(0.4, 0.85, 0.05) / 10) * 10, eff = m * g * dh / (Pin * t) * 100;
      return N(`An electric motor with an input power of ${f(Pin)} W lifts ${aN(m)} kg load through ${f(dh)} m in ${f(t)} s. What is its efficiency?`, eff, '%',
        [`useful energy = mgh = ${f(m)} × 9.81 × ${f(dh)} = ${s3(m * g * dh)} J`, `input energy = Pt = ${f(Pin)} × ${f(t)} = ${f(Pin * t)} J`, `efficiency = ${ans(eff, '%')}`],
        'Efficiency = useful output ÷ total input, both as energies (or both as powers).');
    } },
    { d: 2, make(R) {
      const F = R.int(20, 150), s = R.int(3, 40), th = R.pick([15, 20, 25, 30, 35, 40, 45, 50, 60]), W = F * s * cos(th);
      return N(`A ${R.pick(['suitcase', 'sledge', 'box'])} is pulled ${f(s)} m along level ground by a force of ${f(F)} N at ${f(th)}° above the horizontal. How much work does the force do?`, W, 'J',
        ['W = Fs cos θ (θ between force and displacement)', `= ${f(F)} × ${f(s)} × cos ${f(th)}°`, `= ${ans(W, 'J')}`], 'Only the component of force along the displacement does work.');
    } },
    { d: 3, make(R) {
      const m = R.int(20, 80), th = R.int(15, 40), L = R.int(5, 40), H = L * sin(th), fr = Math.round(m * g * sin(th) * R.step(0.2, 0.6, 0.05)), v = Math.sqrt(2 * (m * g * H - fr * L) / m);
      return N(`${AN(m)} kg child starts from rest at the top of a slide ${f(L)} m long, inclined at ${f(th)}° to the horizontal. A constant frictional force of ${f(fr)} N acts. What is the speed at the bottom?`, v, 'm/s',
        [`height = ${f(L)} sin ${f(th)}° = ${s3(H)} m; GPE lost = ${s3(m * g * H)} J`, `work against friction = ${f(fr)} × ${f(L)} = ${f(fr * L)} J`, `½mv² = ${s3(m * g * H - fr * L)} J, so v = ${ans(v, 'm/s')}`],
        'KE gained = GPE lost − work done against friction.');
    } },
    { d: 3, make(R) {
      const m = R.int(9, 20) * 100, th = R.int(2, 8), Fr = R.int(3, 8) * 100, v = R.int(10, 30), P = (m * g * sin(th) + Fr) * v / 1000;
      return N(`${AN(m)} kg car drives up a road inclined at ${f(th)}° to the horizontal at a constant ${f(v)} m/s. Resistive forces total ${f(Fr)} N. What power does the engine deliver, in kW?`, P, 'kW',
        [`driving force = mg sin θ + resistance = ${s3(m * g * sin(th))} + ${f(Fr)} = ${s3(m * g * sin(th) + Fr)} N`, `P = Fv = ${s3(m * g * sin(th) + Fr)} × ${f(v)}`, `= ${ans(P, 'kW')}`],
        'Up a slope the engine must also supply the component of weight along the slope.');
    } }
  ]);

  /* ---------- Stress, strain & Young modulus ---------- */
  const YM = [['steel', 2.0e11], ['copper', 1.2e11], ['brass', 1.0e11], ['aluminium', 7.0e10]];
  G('al-materials', [
    { d: 1, make(R) {
      const F = R.int(50, 2000), A = R.step(0.5, 20, 0.5), s = F / A;
      return N(`A force of ${f(F)} N stretches a wire of cross-sectional area ${f(A)} mm². What is the tensile stress, in MPa?`, s, 'MPa',
        ['σ = F / A', `= ${f(F)} / (${f(A)} × 10⁻⁶) = ${s3(s * 1e6)} Pa`, `= ${ans(s, 'MPa')}`], '1 mm² = 10⁻⁶ m², and 1 N/mm² = 1 MPa.');
    } },
    { d: 1, make(R) {
      const L = R.step(0.5, 3, 0.1), x = R.step(0.2, 5, 0.1), st = x / 1000 / L;
      return N(`A wire of original length ${f(L)} m extends by ${f(x)} mm. What is the strain? (Give it as a number, no unit.)`, st, '',
        ['strain = extension / original length', `= ${f(x / 1000)} / ${f(L)}`, `= ${s3(st)}`], 'Strain is a ratio, so both lengths must be in the same unit.');
    } },
    { d: 2, make(R) {
      const [nm, E] = R.pick(YM), d = R.step(0.30, 0.80, 0.05), L = R.step(1.5, 3.0, 0.1), F = R.int(20, 100), A = PI * Math.pow(d / 1000, 2) / 4;
      const x = p3(F * L / (E * A) * 1000), Ec = F * L / (A * x / 1000) / 1e9;
      return N(`A ${nm} wire of length ${f(L)} m and diameter ${f(d)} mm extends by ${f(x)} mm under a load of ${f(F)} N. What is the Young modulus, in GPa?`, Ec, 'GPa',
        [`A = πd²/4 = π × (${f(d / 1000)})² / 4 = ${s3(A)} m²`, `E = FL / (Ax) = ${f(F)} × ${f(L)} / (${s3(A)} × ${f(x / 1000)})`, `= ${ans(Ec * 1e9, 'Pa')} = ${ans(Ec, 'GPa')}`],
        'Use the radius (or πd²/4) for the area, not the diameter in πr².');
    } },
    { d: 2, make(R) {
      const [nm, E] = R.pick(YM), d = R.step(0.30, 1.00, 0.05), L = R.step(1.0, 4.0, 0.5), F = R.int(20, 150), A = PI * Math.pow(d / 1000, 2) / 4, x = F * L / (E * A) * 1000;
      return N(`A ${nm} wire (Young modulus ${s3(E, 2)} Pa) is ${f(L)} m long with diameter ${f(d)} mm. What is its extension under a tension of ${f(F)} N, in mm?`, x, 'mm',
        [`A = π × (${f(d / 2000)})² = ${s3(A)} m²`, `x = FL / (EA) = ${f(F)} × ${f(L)} / (${s3(E, 2)} × ${s3(A)})`, `= ${ans(x, 'mm')}`], 'Rearrange E = (F/A)/(x/L) for x.');
    } },
    { d: 2, make(R) {
      const F = R.int(5, 200), x = R.step(2, 50, 1), E = 0.5 * F * x / 1000;
      return N(`A spring (obeying Hooke's law) extends by ${f(x)} mm when the force on it rises steadily from zero to ${f(F)} N. How much elastic potential energy does it store?`, E, 'J',
        ['E = ½Fx (area under the force–extension graph)', `= ½ × ${f(F)} × ${f(x / 1000)}`, `= ${ans(E, 'J')}`], 'The force grows from zero, so the energy is half of F × x.');
    } },
    { d: 3, make(R) {
      const F1 = R.int(2, 20), x1 = R.int(2, 10), k = F1 / (x1 / 100), x2 = R.int(x1 + 1, 25), E = 0.5 * k * Math.pow(x2 / 100, 2);
      return N(`A spring extends by ${f(x1)} cm when ${aN(F1)} N load hangs from it. Assuming the limit of proportionality is not passed, how much energy is stored when its extension is ${f(x2)} cm?`, E, 'J',
        [`k = F / x = ${f(F1)} / ${f(x1 / 100)} = ${s3(k)} N/m`, `E = ½kx² = ½ × ${s3(k)} × ${f(x2 / 100)}²`, `= ${ans(E, 'J')}`], 'Energy goes with extension squared, so it is not simply proportional to x.');
    } },
    { d: 3, make(R) {
      const [nm, E] = R.pick(YM), L = R.step(1.0, 3.0, 0.5), d = R.step(0.4, 1.0, 0.1), F = R.int(30, 150), A = PI * Math.pow(d / 1000, 2) / 4, x = F * L / (E * A), En = 0.5 * F * x * 1000;
      return N(`A ${nm} wire (E = ${s3(E, 2)} Pa), ${f(L)} m long and ${f(d)} mm in diameter, is stretched elastically by a force rising to ${f(F)} N. How much strain energy is stored, in mJ?`, En, 'mJ',
        [`A = πd²/4 = ${s3(A)} m²; x = FL/(EA) = ${s3(x * 1000)} mm`, `E = ½Fx = ½ × ${f(F)} × ${s3(x)}`, `= ${ans(En, 'mJ')}`], 'Find the extension first, then use the area under the line, ½Fx.');
    } },
    { d: 1, make(R) {
      const T = [['limit of proportionality', 'the point beyond which extension is no longer proportional to force'],
        ['elastic limit', 'the point beyond which the material will not return to its original length when the load is removed'],
        ['ultimate tensile stress', 'the greatest stress the material can withstand before breaking'],
        ['plastic deformation', 'a change of shape that remains when the load is removed'],
        ['elastic deformation', 'a change of shape that disappears completely when the load is removed'],
        ['Young modulus', 'the ratio of stress to strain within the limit of proportionality'],
        ['spring constant', 'the force per unit extension of a spring'],
        ['strain', 'the extension divided by the original length']];
      const it = R.pick(T);
      return C(R, `Which term is defined as ${it[1]}?`, it[0], R.shuffle(T.filter(t => t !== it).map(t => t[0])).slice(0, 3), 'Learn the exact wording: elastic limit and limit of proportionality are different points.');
    } }
  ]);

  /* ---------- Progressive waves ---------- */
  G('al-waves', [
    { d: 1, make(R) {
      const [nm, v, fr] = R.pick([['A sound wave in air', 340, R.int(100, 4000)], ['A water wave', R.step(0.2, 2, 0.1), R.step(0.5, 4, 0.5)], ['A wave on a string', R.int(20, 200), R.int(20, 400)], ['Ultrasound in soft tissue', 1540, R.int(1, 10) * 1e6]]);
      const lam = v / fr, ask = R.int(0, 2), lp = p3(lam);
      if (ask === 0) return N(`${nm} has frequency ${f(fr)} Hz and wavelength ${f(lp)} m. What is its speed?`, fr * lp, 'm/s', ['v = fλ', `= ${f(fr)} × ${f(lp)}`, `= ${ans(fr * lp, 'm/s')}`], 'Speed = frequency × wavelength.');
      if (ask === 1) return N(`${nm} travels at ${f(v)} m/s with frequency ${f(fr)} Hz. What is its wavelength?`, lam, 'm', ['λ = v / f', `= ${f(v)} / ${f(fr)}`, `= ${ans(lam, 'm')}`], 'Rearrange v = fλ for λ.');
      return N(`${nm} travels at ${f(v)} m/s with wavelength ${f(lp)} m. What is its frequency?`, v / lp, 'Hz', ['f = v / λ', `= ${f(v)} / ${f(lp)}`, `= ${ans(v / lp, 'Hz')}`], 'Rearrange v = fλ for f.');
    } },
    { d: 1, make(R) {
      const fr = R.int(20, 2000), T = 1000 / fr;
      return N(`A wave has frequency ${f(fr)} Hz. What is its period, in ms?`, T, 'ms', ['T = 1 / f', `= 1 / ${f(fr)} = ${s3(T / 1000)} s`, `= ${ans(T, 'ms')}`], 'Period and frequency are reciprocals.');
    } },
    { d: 2, make(R) {
      const I1 = R.step(0.5, 10, 0.5), k = R.pick([1.5, 2, 2.5, 3, 0.5, 0.25, 4]), I2 = I1 * k * k;
      return N(`A wave has intensity ${f(I1)} W m⁻². Its amplitude is then multiplied by ${f(k)}, with no other change. What is the new intensity?`, I2, 'W m⁻²',
        ['intensity ∝ amplitude²', `I = ${f(I1)} × ${f(k)}²`, `= ${ans(I2, 'W m⁻²')}`], 'Intensity goes with amplitude squared, not amplitude.');
    } },
    { d: 2, make(R) {
      const lam = R.int(20, 120), dx = R.int(2, lam - 1), ph = 360 * dx / lam;
      return N(`A progressive wave has wavelength ${f(lam)} cm. What is the phase difference between two points ${f(dx)} cm apart along the direction of travel, in degrees?`, ph, '°',
        ['phase difference = (Δx / λ) × 360°', `= (${f(dx)} / ${f(lam)}) × 360°`, `= ${ans(ph, '°')}`], 'One whole wavelength corresponds to 360° (2π rad).');
    } },
    { d: 2, make(R) {
      const P = R.pick([R.int(1, 50) / 10, R.int(5, 100)]), r = R.step(0.5, 20, 0.5), I = P / (4 * PI * r * r);
      return N(`A small source emits ${f(P)} W of sound uniformly in all directions. What is the intensity ${f(r)} m away?`, I, 'W m⁻²',
        ['I = P / (4πr²)', `= ${f(P)} / (4π × ${f(r)}²)`, `= ${ans(I, 'W m⁻²')}`], 'The power spreads over the surface of a sphere, 4πr².');
    } },
    { d: 3, make(R) {
      const r1 = R.step(1, 10, 0.5), r2 = R.step(r1 + 1, 40, 0.5), A1 = R.step(0.5, 8, 0.5), A2 = A1 * r1 / r2;
      return N(`A point source radiates waves uniformly. At ${f(r1)} m from it the amplitude is ${f(A1)} μm. Assuming no absorption, what is the amplitude ${f(r2)} m from the source?`, A2, 'μm',
        ['I ∝ 1/r² and I ∝ A², so A ∝ 1/r', `A = ${f(A1)} × ${f(r1)} / ${f(r2)}`, `= ${ans(A2, 'μm')}`], 'Amplitude falls as 1/r, intensity as 1/r².');
    } },
    { d: 3, make(R) {
      const tb = R.pick([0.1, 0.2, 0.5, 1, 2]), x = R.step(1.5, 8, 0.5), T = tb * x / 1000, fr = 1 / T, lam = 340 / fr;
      return N(`A microphone connected to an oscilloscope picks up a sound. One complete wave spans ${f(x)} divisions and the time-base is ${f(tb)} ms per division. The speed of sound is 340 m/s. What is the wavelength of the sound?`, lam, 'm',
        [`T = ${f(x)} × ${f(tb)} ms = ${s3(T * 1000)} ms; f = 1/T = ${s3(fr)} Hz`, `λ = v / f = 340 / ${s3(fr)}`, `= ${ans(lam, 'm')}`], 'Read the period from the time axis first; frequency is 1/T.');
    } },
    { d: 3, make(R) {
      const v = R.pick([340, 1500, R.int(20, 120)]), fr = R.int(50, 800), lam = v / fr, dx = p3(lam * R.step(0.1, 0.9, 0.05)), ph = 360 * dx / lam;
      return N(`A wave of frequency ${f(fr)} Hz travels at ${f(v)} m/s. What is the phase difference between two points ${f(dx)} m apart along its path, in degrees?`, ph, '°',
        [`λ = v / f = ${f(v)} / ${f(fr)} = ${s3(lam)} m`, `φ = (${f(dx)} / ${s3(lam)}) × 360°`, `= ${ans(ph, '°')}`], 'Find the wavelength before working out the fraction of a cycle.');
    } },
    facts(1, [
      { q: 'In a transverse wave, the particles of the medium oscillate', a: 'at right angles to the direction of energy transfer', x: ['parallel to the direction of energy transfer', 'in circles around the direction of travel', 'only along the direction the wave moves'] },
      { q: 'In a longitudinal wave, the particles of the medium oscillate', a: 'parallel to the direction of energy transfer', x: ['at right angles to the direction of energy transfer', 'only at the compressions', 'in the direction of travel without returning'] },
      { q: 'Which of these is a longitudinal wave?', a: 'sound in air', x: ['light', 'microwaves', 'a wave on a stretched string', 'X-rays'] },
      { q: 'Which of these is a transverse wave?', a: 'a radio wave', x: ['sound in air', 'ultrasound in water', 'a compression wave in a spring'] },
      { q: 'What does a progressive wave transfer?', a: 'energy, without a net transfer of the medium', x: ['the medium itself, from source to receiver', 'mass and energy together', 'only momentum, not energy'] },
      { q: 'Two points on a progressive wave are half a wavelength apart. Their phase difference is', a: '180°', x: ['90°', '360°', '0°'] }
    ], 'Transverse: oscillation perpendicular to travel; longitudinal: parallel to travel.')
  ]);

  /* ---------- Doppler effect ---------- */
  G('al-doppler', [
    { d: 1, make(R) {
      const fs = R.int(3, 12) * 100, vs = R.int(10, 40), fo = fs * 340 / (340 - vs);
      const what = R.pick(['An ambulance siren', 'A train horn', 'A car horn', 'A police siren']);
      return N(`${what} emits sound of frequency ${f(fs)} Hz and moves at ${f(vs)} m/s directly towards a stationary listener. The speed of sound is 340 m/s. What frequency does the listener hear?`, fo, 'Hz',
        ['approaching: fo = fs × v / (v − vs)', `= ${f(fs)} × 340 / (340 − ${f(vs)})`, `= ${ans(fo, 'Hz')}`], 'An approaching source squeezes the wavefronts: the frequency heard is higher.');
    } },
    { d: 1, make(R) {
      const fs = R.int(3, 12) * 100, vs = R.int(10, 40), fo = fs * 340 / (340 + vs);
      return N(`A ${R.pick(['motorbike', 'train', 'racing car', 'fire engine'])} sounding ${aN(fs)} Hz horn moves directly away from a stationary listener at ${f(vs)} m/s. The speed of sound is 340 m/s. What frequency does the listener hear?`, fo, 'Hz',
        ['receding: fo = fs × v / (v + vs)', `= ${f(fs)} × 340 / (340 + ${f(vs)})`, `= ${ans(fo, 'Hz')}`], 'A receding source stretches the wavelength: the frequency heard is lower.');
    } },
    { d: 2, make(R) {
      const fs = R.int(3, 12) * 100, vs0 = R.int(10, 40), fo = Math.round(fs * 340 / (340 - vs0)), vs = 340 * (1 - fs / fo);
      return N(`A source of sound of frequency ${f(fs)} Hz moves directly towards a stationary observer, who hears ${f(fo)} Hz. The speed of sound is 340 m/s. How fast is the source moving?`, vs, 'm/s',
        ['fo = fs v / (v − vs), so v − vs = fs v / fo', `vs = 340 − ${f(fs)} × 340 / ${f(fo)}`, `= ${ans(vs, 'm/s')}`], 'Rearrange carefully: the source speed appears in the denominator.');
    } },
    { d: 2, make(R) {
      const fs = R.int(3, 12) * 100, vs = R.int(10, 40), fa = fs * 340 / (340 - vs), fr = fs * 340 / (340 + vs), d = fa - fr;
      return N(`A car sounding ${aN(fs)} Hz horn drives past a stationary pedestrian at ${f(vs)} m/s. The speed of sound is 340 m/s. By how much does the frequency heard drop as the car passes?`, d, 'Hz',
        [`approaching: ${f(fs)} × 340 / ${f(340 - vs)} = ${s3(fa)} Hz`, `receding: ${f(fs)} × 340 / ${f(340 + vs)} = ${s3(fr)} Hz`, `drop = ${ans(d, 'Hz')}`], 'Use v − vs while approaching and v + vs while receding.');
    } },
    { d: 3, make(R) {
      const fs = R.int(3, 12) * 100, v0 = R.int(15, 45), fa = Math.round(fs * 340 / (340 - v0)), fr = Math.round(fs * 340 / (340 + v0)), vs = 340 * (fa - fr) / (fa + fr);
      return N(`A train passes a stationary observer at constant speed. The observer hears its horn at ${f(fa)} Hz as it approaches and ${f(fr)} Hz as it moves away. The speed of sound is 340 m/s. What is the speed of the train?`, vs, 'm/s',
        [`fs × 340 = ${f(fa)}(340 − vs) = ${f(fr)}(340 + vs)`, `vs = 340 × (${f(fa)} − ${f(fr)}) / (${f(fa)} + ${f(fr)})`, `= ${ans(vs, 'm/s')}`], 'Write fs v for both cases and set them equal to remove the unknown fs.');
    } },
    { d: 3, make(R) {
      const fs0 = R.int(3, 12) * 100, v0 = R.int(15, 45), fa = Math.round(fs0 * 340 / (340 - v0)), fr = Math.round(fs0 * 340 / (340 + v0)), fs = 2 * fa * fr / (fa + fr);
      return N(`As a car passes a stationary listener at constant speed, its horn is heard at ${f(fa)} Hz approaching and ${f(fr)} Hz receding. The speed of sound is 340 m/s. What frequency does the horn actually emit?`, fs, 'Hz',
        [`vs = 340 × (${f(fa)} − ${f(fr)}) / (${f(fa)} + ${f(fr)}) = ${s3(340 * (fa - fr) / (fa + fr))} m/s`, `fs = fa × (340 − vs) / 340 (equivalently 2fa fr / (fa + fr))`, `= ${ans(fs, 'Hz')}`], 'The emitted frequency lies between the two heard frequencies.');
    } },
    { d: 2, make(R) {
      const fs = R.int(3, 12) * 100, vs = R.int(10, 40), ahead = R.r() < 0.5, lam = (ahead ? 340 - vs : 340 + vs) / fs;
      return N(`A source emitting ${f(fs)} Hz moves at ${f(vs)} m/s. The speed of sound is 340 m/s. What is the wavelength of the sound ${ahead ? 'directly in front of' : 'directly behind'} the source?`, lam, 'm',
        [`In one period the source moves vs / f ${ahead ? 'towards' : 'away from'} the wave it just emitted`, `λ = (340 ${ahead ? '−' : '+'} ${f(vs)}) / ${f(fs)}`, `= ${ans(lam, 'm')}`], 'The moving source changes the wavelength; the wave speed in air stays the same.');
    } },
    facts(1, [
      { q: 'A source of sound moves towards a stationary observer. Compared with the emitted sound, the sound received has', a: 'a higher frequency and the same speed', x: ['a higher frequency and a higher speed', 'a lower frequency and the same speed', 'the same frequency and a shorter wavelength'] },
      { q: 'A source of sound moves away from a stationary observer. The observed wavelength is', a: 'longer than the emitted wavelength', x: ['shorter than the emitted wavelength', 'the same as the emitted wavelength', 'longer, because the wave travels faster'] },
      { q: 'A car with its horn on drives past you at constant speed. The pitch you hear', a: 'is constant and high, then falls quickly as it passes and is constant and low', x: ['rises steadily as it approaches, then falls', 'is the same throughout, only louder when close', 'is low as it approaches and high as it moves away'] },
      { q: 'The Doppler effect is used in medicine to measure', a: 'the speed of blood flow', x: ['the thickness of bone', 'the activity of a tracer', 'the attenuation of X-rays'] },
      { q: 'Light from a galaxy moving away from Earth is', a: 'shifted to longer wavelengths (redshift)', x: ['shifted to shorter wavelengths (blueshift)', 'unchanged in wavelength but dimmer', 'shifted to higher frequencies'] }
    ], 'Relative motion of the source changes the frequency and wavelength received, not the wave speed.')
  ]);

  /* ---------- EM spectrum & polarisation ---------- */
  const REG = ['radio waves', 'microwaves', 'infrared', 'visible light', 'ultraviolet', 'X-rays', 'gamma rays'];
  G('al-polarisation', [
    { d: 1, make(R) {
      const I0 = R.int(10, 200), th = R.pick([10, 20, 25, 30, 35, 40, 45, 50, 55, 60, 70, 75, 80]), I = I0 * Math.pow(cos(th), 2);
      return N(`Plane-polarised light of intensity ${f(I0)} W m⁻² falls on a polarising filter whose transmission axis is at ${f(th)}° to the plane of polarisation. What intensity is transmitted?`, I, 'W m⁻²',
        ['Malus\'s law: I = I₀ cos²θ', `= ${f(I0)} × cos² ${f(th)}°`, `= ${ans(I, 'W m⁻²')}`], 'Square the cosine: amplitude goes with cos θ, intensity with cos²θ.');
    } },
    { d: 2, make(R) {
      const I0 = R.int(10, 200), th = R.pick([10, 20, 25, 30, 35, 40, 45, 50, 55, 60, 70]), I = 0.5 * I0 * Math.pow(cos(th), 2);
      return N(`Unpolarised light of intensity ${f(I0)} W m⁻² passes through two ideal polarising filters whose transmission axes are at ${f(th)}° to each other. What intensity emerges?`, I, 'W m⁻²',
        [`after the first filter: I₀/2 = ${f(I0 / 2)} W m⁻²`, `after the second: ${f(I0 / 2)} × cos² ${f(th)}°`, `= ${ans(I, 'W m⁻²')}`], 'The first filter halves unpolarised light whatever its orientation.');
    } },
    { d: 2, make(R) {
      const r = R.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.9]), th = Math.acos(Math.sqrt(r)) / deg;
      return N(`Plane-polarised light passes through an analyser and ${f(r * 100)}% of its intensity is transmitted. What is the angle between the plane of polarisation and the analyser's transmission axis?`, th, '°',
        [`I/I₀ = cos²θ = ${f(r)}`, `cos θ = √${f(r)} = ${s3(Math.sqrt(r))}`, `θ = ${ans(th, '°')}`], 'Take the square root before the inverse cosine.');
    } },
    { d: 3, make(R) {
      const I0 = R.int(20, 400), th = R.pick([15, 20, 30, 40, 45, 50, 60, 70, 75]), I = 0.5 * I0 * Math.pow(cos(th), 2) * Math.pow(cos(90 - th), 2);
      return N(`Unpolarised light of intensity ${f(I0)} W m⁻² meets three ideal polarisers. The second is at ${f(th)}° to the first and the third is at 90° to the first. What intensity emerges from the third?`, I, 'W m⁻²',
        [`after 1: ${f(I0 / 2)} W m⁻²; after 2: × cos² ${f(th)}° = ${s3(0.5 * I0 * Math.pow(cos(th), 2))} W m⁻²`, `angle between 2 and 3 = ${f(90 - th)}°; after 3: × cos² ${f(90 - th)}°`, `= ${ans(I, 'W m⁻²')}`], 'Each filter uses the angle to the filter just before it, not to the first.');
    } },
    { d: 3, make(R) {
      const I1 = R.int(5, 80), t1 = R.pick([0, 10, 20, 30]), t2 = R.pick([40, 45, 50, 60, 70, 80]), I2 = I1 * Math.pow(cos(t2) / cos(t1), 2);
      return N(`Plane-polarised light passes through an analyser. With the analyser axis at ${f(t1)}° to the plane of polarisation the transmitted intensity is ${f(I1)} W m⁻². What is it when the analyser is turned to ${f(t2)}°?`, I2, 'W m⁻²',
        [`I₀ = ${f(I1)} / cos² ${f(t1)}° = ${s3(I1 / Math.pow(cos(t1), 2))} W m⁻²`, `I = I₀ cos² ${f(t2)}°`, `= ${ans(I2, 'W m⁻²')}`], 'Find the incident intensity first, then apply Malus\'s law at the new angle.');
    } },
    { d: 2, make(R) {
      const i = R.int(0, 4), [lam, lu, mult, fu, fd] = [[R.int(1, 300), 'm', 1, 'MHz', 1e6], [R.step(1, 10, 0.5), 'cm', 0.01, 'GHz', 1e9], [R.step(1, 50, 0.5), 'μm', 1e-6, 'Hz', 1], [R.int(400, 700), 'nm', 1e-9, 'Hz', 1], [R.int(10, 380), 'nm', 1e-9, 'Hz', 1]][i];
      const fr = c / (lam * mult) / fd;
      return N(`What is the frequency of ${REG[i]} of wavelength ${f(lam)} ${lu}${fu === 'Hz' ? '' : ', in ' + fu}?`, fr, fu,
        ['f = c / λ', `= 3.00 × 10⁸ / ${f(lam * mult)}`, `= ${ans(fr, fu)}`], 'All electromagnetic waves travel at c in a vacuum.');
    } },
    { d: 1, make(R) {
      const i = R.int(0, 6), lam = [R.int(1, 900) + ' m', R.int(1, 9) + ' cm', R.int(2, 90) + ' μm', R.int(42, 68) * 10 + ' nm', R.int(5, 30) * 10 + ' nm', R.pick(['0.1', '0.5', '1', '2']) + ' nm', R.pick(['0.01', '0.1', '0.5', '1']) + ' pm'][i];
      return C(R, `An electromagnetic wave in a vacuum has wavelength ${lam}. In which region of the spectrum is it?`, REG[i], R.shuffle(REG.filter((x, j) => Math.abs(j - i) >= 1)).slice(0, 3),
        'From long to short wavelength: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma.');
    } },
    facts(1, [
      { q: 'Which of these waves can be polarised?', a: 'microwaves', x: ['sound in air', 'ultrasound in tissue', 'a longitudinal wave on a slinky'] },
      { q: 'Which of these waves cannot be polarised?', a: 'sound in air', x: ['light', 'radio waves', 'a transverse wave on a rope'] },
      { q: 'The fact that light can be polarised shows that light is', a: 'a transverse wave', x: ['a longitudinal wave', 'a stream of particles only', 'a wave that needs a medium'] },
      { q: 'In plane-polarised light the oscillations are', a: 'in one plane only, perpendicular to the direction of travel', x: ['in all planes perpendicular to the direction of travel', 'parallel to the direction of travel', 'in one plane only, parallel to the direction of travel'] },
      { q: 'Unpolarised light of intensity I₀ passes through one ideal polarising filter. The transmitted intensity is', a: 'I₀/2', x: ['I₀', 'I₀/4', 'zero'] },
      { q: 'Plane-polarised light passes through an analyser whose axis is at 90° to the plane of polarisation. The transmitted intensity is', a: 'zero', x: ['half the incident intensity', 'a quarter of the incident intensity', 'the full incident intensity'] },
      { q: 'All electromagnetic waves in a vacuum have the same', a: 'speed', x: ['frequency', 'wavelength', 'photon energy'] }
    ], 'Only transverse waves can be polarised; Malus\'s law gives I = I₀ cos²θ.')
  ]);

  /* ---------- Stationary waves & diffraction ---------- */
  G('al-stationary', [
    { d: 1, make(R) {
      const x = R.step(2, 40, 0.5), na = R.r() < 0.5, lam = na ? 4 * x : 2 * x;
      return N(`On a stationary wave, the distance between ${na ? 'a node and the nearest antinode' : 'two adjacent nodes'} is ${f(x)} cm. What is the wavelength?`, lam, 'cm',
        [na ? 'node to adjacent antinode = λ/4' : 'adjacent nodes are λ/2 apart', `λ = ${na ? 4 : 2} × ${f(x)}`, `= ${ans(lam, 'cm')}`], 'Adjacent nodes are half a wavelength apart, not a whole wavelength.');
    } },
    { d: 2, make(R) {
      const L = R.step(0.3, 1.5, 0.05), v = R.int(50, 400), n = R.int(1, 4), fr = n * v / (2 * L), nm = ['fundamental (first harmonic)', 'second harmonic', 'third harmonic', 'fourth harmonic'][n - 1];
      return N(`A string fixed at both ends is ${f(L)} m long. Waves travel along it at ${f(v)} m/s. What is the frequency of its ${nm}?`, fr, 'Hz',
        [`fundamental: L = λ/2, so f₁ = v / (2L) = ${s3(v / (2 * L))} Hz`, `f${n === 1 ? '₁' : ' = ' + n + 'f₁'}`, `= ${ans(fr, 'Hz')}`], 'A string fixed at both ends has nodes at both ends: L = nλ/2.');
    } },
    { d: 2, make(R) {
      const L = R.int(10, 120), third = R.r() < 0.5, fr = (third ? 3 : 1) * 340 / (4 * L / 100);
      return N(`A pipe ${f(L)} cm long is closed at one end and open at the other. The speed of sound is 340 m/s. Ignoring end corrections, what is the frequency of the ${third ? 'lowest overtone (third harmonic)' : 'fundamental'}?`, fr, 'Hz',
        [`fundamental: L = λ/4, λ = ${f(4 * L / 100)} m`, third ? 'next possible: L = 3λ/4, f = 3v / (4L)' : 'f = v / λ = v / (4L)', `= ${ans(fr, 'Hz')}`], 'A closed pipe has a node at the closed end and an antinode at the open end, so only odd harmonics.');
    } },
    { d: 2, make(R) {
      const fr = R.pick([128, 256, 288, 320, 384, 440, 512]), L = 340 / (2 * fr) * 100;
      return N(`A pipe open at both ends sounds its fundamental at ${f(fr)} Hz. The speed of sound is 340 m/s. Ignoring end corrections, how long is the pipe, in cm?`, L, 'cm',
        ['open at both ends: antinode at each end, L = λ/2', `λ = 340 / ${f(fr)} = ${s3(340 / fr)} m`, `L = ${ans(L, 'cm')}`], 'An open pipe has antinodes at both ends.');
    } },
    { d: 2, make(R) {
      const L = R.step(0.5, 2, 0.1), n = R.int(1, 5), fr = R.int(10, 120), v = 2 * L * fr / n;
      return N(`A string ${f(L)} m long is fixed at both ends and vibrates at ${f(fr)} Hz, forming a stationary wave with ${n === 1 ? 'one loop' : f(n) + ' loops'} (antinodes). What is the speed of waves on the string?`, v, 'm/s',
        [`each loop is λ/2, so λ = 2L / n = ${s3(2 * L / n)} m`, `v = fλ = ${f(fr)} × ${s3(2 * L / n)}`, `= ${ans(v, 'm/s')}`], 'Count loops: each one is half a wavelength.');
    } },
    { d: 3, make(R) {
      const fr = R.pick([256, 288, 320, 384, 512]), v0 = R.int(335, 350), lam = v0 / fr, L1 = +(lam / 4 * 100 - R.step(0.8, 1.6, 0.1)).toFixed(1), L2 = +(L1 + lam / 2 * 100).toFixed(1), v = 2 * fr * (L2 - L1) / 100;
      return N(`A tuning fork of frequency ${f(fr)} Hz is held over a resonance tube closed at the bottom. Resonance is heard at air column lengths of ${f(L1)} cm and then ${f(L2)} cm. What is the speed of sound?`, v, 'm/s',
        ['successive resonances are λ/2 apart (the end correction cancels)', `λ = 2 × (${f(L2)} − ${f(L1)}) cm = ${s3(2 * (L2 - L1))} cm`, `v = fλ = ${ans(v, 'm/s')}`], 'Using the difference of two lengths removes the unknown end correction.');
    } },
    { d: 3, make(R) {
      const lam = R.step(2.4, 3.6, 0.1), Nn = R.int(4, 9), D = +((Nn - 1) * lam / 2).toFixed(2), fr = c / (2 * D / (Nn - 1) / 100) / 1e9;
      return N(`Microwaves reflected from a metal plate form a stationary wave. A detector moved ${f(D)} cm along the wave passes from one node to another, through ${f(Nn)} nodes in all (counting both ends). What is the frequency of the microwaves, in GHz?`, fr, 'GHz',
        [`${f(Nn)} nodes span ${f(Nn - 1)} half-wavelengths: λ = 2 × ${f(D)} / ${f(Nn - 1)} = ${s3(2 * D / (Nn - 1))} cm`, `f = c / λ = 3.00 × 10⁸ / ${s3(2 * D / (Nn - 1) / 100)}`, `= ${ans(fr, 'GHz')}`], 'N nodes enclose N − 1 half-wavelengths, not N.');
    } },
    facts(1, [
      { q: 'Compared with a progressive wave, a stationary wave', a: 'does not transfer energy along the wave', x: ['transfers energy at twice the wave speed', 'has the same amplitude at every point', 'has a phase that changes steadily along the wave'] },
      { q: 'Two points on a stationary wave lie between the same pair of adjacent nodes. Their phase difference is', a: '0°', x: ['90°', '180°', 'it depends on their separation'] },
      { q: 'Two points on a stationary wave are in adjacent loops (either side of one node). Their phase difference is', a: '180°', x: ['0°', '90°', '360°'] },
      { q: 'A stationary wave is formed by', a: 'two waves of the same frequency travelling in opposite directions', x: ['two waves of different frequency travelling in the same direction', 'one wave reflecting with a change of frequency', 'two waves of the same frequency travelling in the same direction'] },
      { q: 'Diffraction of waves through a gap is greatest when', a: 'the gap width is about the same as the wavelength', x: ['the gap is much wider than the wavelength', 'the wavelength is much shorter than the gap', 'the waves have a large amplitude'] },
      { q: 'At an antinode of a stationary wave the amplitude is', a: 'a maximum', x: ['zero', 'half the maximum', 'the same as everywhere else'] }
    ], 'Stationary waves store energy between nodes; points within a loop are in phase.')
  ]);

  /* ---------- Interference ---------- */
  G('al-interference', [
    { d: 1, make(R) {
      const lam0 = R.int(420, 690), a = R.step(0.2, 1.0, 0.05), D = R.step(1.0, 3.0, 0.1), x = p3(lam0 * 1e-9 * D / (a / 1000) * 1000), lam = a / 1000 * x / 1000 / D * 1e9;
      return N(`In a two-slit experiment the slit separation is ${f(a)} mm, the screen is ${f(D)} m away and the fringe separation is ${f(x)} mm. What is the wavelength of the light, in nm?`, lam, 'nm',
        ['λ = ax / D', `= ${f(a / 1000)} × ${f(x / 1000)} / ${f(D)}`, `= ${ans(lam, 'nm')}`], 'Put a and x in metres before using λ = ax/D.');
    } },
    { d: 2, make(R) {
      const [src, lam] = R.pick([['a red laser', 633], ['a green laser', 532], ['a sodium lamp', 589], ['a violet laser', 405]]), a = R.step(0.2, 1.0, 0.05), D = R.step(1.0, 3.5, 0.1), x = lam * 1e-9 * D / (a / 1000) * 1000;
      return N(`Light of wavelength ${f(lam)} nm from ${src} passes through two slits ${f(a)} mm apart. What is the fringe separation on a screen ${f(D)} m away, in mm?`, x, 'mm',
        ['x = λD / a', `= ${f(lam * 1e-9)} × ${f(D)} / ${f(a / 1000)}`, `= ${ans(x, 'mm')}`], 'Closer slits or a longer wavelength give wider fringes.');
    } },
    { d: 2, make(R) {
      const Nl = R.pick([100, 300, 400, 500, 600]), lam = R.int(420, 690), d = 1e-3 / Nl; let n = R.int(1, 3); while (n * lam * 1e-9 / d >= 1) n--;
      const th = Math.asin(n * lam * 1e-9 / d) / deg;
      return N(`Light of wavelength ${f(lam)} nm falls normally on a diffraction grating with ${f(Nl)} lines per mm. At what angle to the normal is the ${['first', 'second', 'third'][n - 1]}-order maximum?`, th, '°',
        [`d = 1 / (${f(Nl)} × 10³) = ${s3(d)} m`, `sin θ = nλ / d = ${f(n)} × ${f(lam * 1e-9)} / ${s3(d)} = ${s3(n * lam * 1e-9 / d)}`, `θ = ${ans(th, '°')}`], 'd is the spacing between lines: 1 divided by lines per metre.');
    } },
    { d: 2, make(R) {
      let Nl, lam, d; do { Nl = R.pick([100, 200, 300, 400, 500, 600, 750]); lam = R.int(400, 700); d = 1e-3 / Nl; } while (Math.abs(d / (lam * 1e-9) - Math.round(d / (lam * 1e-9))) < 0.05);
      const n = Math.floor(d / (lam * 1e-9));
      return N(`Light of wavelength ${f(lam)} nm is shone normally on a grating with ${f(Nl)} lines per mm. What is the highest order of maximum that can be seen?`, n, '',
        [`d = ${s3(d)} m; sin θ ≤ 1, so n ≤ d / λ`, `d / λ = ${s3(d)} / ${f(lam * 1e-9)} = ${s3(d / (lam * 1e-9))}`, `highest order n = ${f(n)}`], 'Round down: sin θ cannot exceed 1.');
    } },
    { d: 3, make(R) {
      const Nl = R.pick([300, 400, 500]), l1 = R.int(430, 500), l2 = R.int(620, 680), d = 1e-3 / Nl, n = 2;
      const t1 = Math.asin(n * l1 * 1e-9 / d) / deg, t2 = Math.asin(n * l2 * 1e-9 / d) / deg;
      return N(`Light containing wavelengths ${f(l1)} nm and ${f(l2)} nm falls normally on a grating with ${f(Nl)} lines per mm. What is the angle between the two second-order maxima?`, t2 - t1, '°',
        [`d = ${s3(d)} m`, `θ₁ = sin⁻¹(2 × ${f(l1)} × 10⁻⁹ / d) = ${s3(t1)}°; θ₂ = sin⁻¹(2 × ${f(l2)} × 10⁻⁹ / d) = ${s3(t2)}°`, `difference = ${ans(t2 - t1, '°')}`], 'Work out each angle separately: angles are not proportional to wavelength.');
    } },
    { d: 3, make(R) {
      const lam0 = R.int(420, 690), a = R.step(0.3, 1.0, 0.05), D = R.step(1.5, 3.5, 0.1), k = R.int(5, 12), W = p3(k * lam0 * 1e-9 * D / (a / 1000) * 1000), lam = a / 1000 * (W / k / 1000) / D * 1e9;
      return N(`In a Young's double-slit experiment with slits ${f(a)} mm apart and a screen ${f(D)} m away, the distance across ${f(k)} fringe spacings is ${f(W)} mm. What is the wavelength, in nm?`, lam, 'nm',
        [`x = ${f(W)} / ${f(k)} = ${s3(W / k)} mm`, 'λ = ax / D', `= ${f(a / 1000)} × ${s3(W / k / 1000)} / ${f(D)} = ${ans(lam, 'nm')}`], 'Measuring across many fringes reduces the percentage uncertainty in x.');
    } },
    { d: 2, make(R) {
      const Nl = R.pick([300, 400, 500, 600]), n = R.int(1, 2), d = 1e-3 / Nl, lam0 = R.int(420, 690);
      const th = +(Math.asin(n * lam0 * 1e-9 / d) / deg).toFixed(1), lam = d * sin(th) / n * 1e9;
      return N(`A grating with ${f(Nl)} lines per mm gives a ${n === 1 ? 'first' : 'second'}-order maximum at ${f(th)}° to the normal. What is the wavelength of the light, in nm?`, lam, 'nm',
        [`d = 1 / (${f(Nl)} × 10³) = ${s3(d)} m`, `λ = d sin θ / n = ${s3(d)} × sin ${f(th)}° / ${f(n)}`, `= ${ans(lam, 'nm')}`], 'Divide by the order n.');
    } },
    { d: 1, make(R) {
      const lam = R.int(400, 700), m = R.pick([0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.5, 2.75, 3]), ph = (m * 360) % 360;
      return C(R, `Two coherent sources emit light of wavelength ${f(lam)} nm in phase. At a point P the path difference is ${f(m * lam)} nm. What is the phase difference of the two waves at P (between 0° and 360°)?`, ph + '°', [0, 90, 180, 270].filter(x => x !== ph).map(x => x + '°'),
        'Path difference ÷ λ gives the fraction of a cycle; whole wavelengths give a bright fringe, odd half-wavelengths a dark one.');
    } },
    facts(1, [
      { q: 'Two sources are coherent if they have', a: 'a constant phase difference', x: ['the same amplitude', 'the same intensity', 'a phase difference that changes steadily'] },
      { q: 'Two coherent sources oscillate in phase. A dark fringe forms where the path difference is', a: 'an odd number of half-wavelengths', x: ['a whole number of wavelengths', 'zero', 'a quarter of a wavelength'] },
      { q: 'In a two-slit experiment the slits are moved closer together. The fringe separation', a: 'increases', x: ['decreases', 'stays the same', 'becomes zero'] },
      { q: 'In a two-slit experiment, red light is replaced by blue light. The fringes', a: 'move closer together', x: ['move further apart', 'stay the same distance apart', 'disappear'] },
      { q: 'The principle of superposition states that when two waves meet, the resultant displacement is', a: 'the sum of the individual displacements', x: ['the larger of the two displacements', 'the product of the two displacements', 'always zero'] },
      { q: 'A diffraction grating is used instead of two slits because it gives', a: 'sharper, brighter maxima at larger angles', x: ['wider and dimmer fringes', 'maxima at smaller angles that are easier to see', 'a single maximum only'] }
    ], 'Interference needs coherent sources; path difference decides bright or dark.')
  ]);

  /* ---------- Current & charge carriers ---------- */
  G('al-current', [
    { d: 1, make(R) {
      const I = R.step(0.1, 5, 0.1), t = R.pick([R.int(10, 120), R.int(2, 30) * 60]), Q = I * t, el = R.r() < 0.5;
      return el ? N(`A current of ${f(I)} A flows in a wire for ${f(t)} s. How many electrons pass a point in the wire?`, Q / e, '',
        [`Q = It = ${f(I)} × ${f(t)} = ${f(Q)} C`, `number = Q / e = ${f(Q)} / 1.60 × 10⁻¹⁹`, `= ${s3(Q / e)}`], 'Each electron carries 1.60 × 10⁻¹⁹ C, so divide the total charge by e.')
        : N(`A current of ${f(I)} A flows for ${f(t)} s. How much charge passes?`, Q, 'C', ['Q = It', `= ${f(I)} × ${f(t)}`, `= ${ans(Q, 'C')}`], 'Time must be in seconds.');
    } },
    { d: 2, make(R) {
      const I = R.step(0.5, 5, 0.1), d = R.step(0.3, 1.5, 0.1), A = PI * Math.pow(d / 2000, 2), v = I / (8.5e28 * A * e) * 1000;
      return N(`A copper wire of diameter ${f(d)} mm carries ${f(I)} A. Copper has 8.5 × 10²⁸ free electrons per m³. What is the drift speed of the electrons, in mm/s?`, v, 'mm/s',
        [`A = πd²/4 = ${s3(A)} m²`, `v = I / (nAq) = ${f(I)} / (8.5 × 10²⁸ × ${s3(A)} × 1.60 × 10⁻¹⁹)`, `= ${s3(v / 1000)} m/s = ${ans(v, 'mm/s')}`], 'Drift speeds are tiny (fractions of a mm/s) even for large currents.');
    } },
    { d: 2, make(R) {
      if (R.r() < 0.5) {
        const V = R.pick([6, 12, 24]), Rr = R.int(2, 60), P = V * V / Rr;
        return N(`${AN(Rr)} Ω resistor is connected to ${aN(V)} V supply. What power does it dissipate?`, P, 'W', ['P = V² / R', `= ${f(V)}² / ${f(Rr)}`, `= ${ans(P, 'W')}`], 'P = V²/R avoids working out the current first.');
      }
      const V = R.pick([120, 230]), Rr = R.int(20, 120), t = R.int(2, 10), P = V * V / Rr, E = P * t * 60 / 1000;
      return N(`${AN(Rr)} Ω heater element is connected to ${aN(V)} V supply. How much energy does it transfer in ${f(t)} minutes, in kJ?`, E, 'kJ',
        [`P = V² / R = ${f(V)}² / ${f(Rr)} = ${s3(P)} W`, `E = Pt = ${s3(P)} × ${f(t * 60)}`, `= ${ans(E, 'kJ')}`], 'Find the power, then multiply by the time in seconds.');
    } },
    { d: 2, make(R) {
      const mAh = R.int(5, 50) * 100, V = R.pick([3.7, 3.8, 3.85]), Q = mAh * 3.6, E = Q * V / 1000;
      const ask = R.r() < 0.5;
      return ask ? N(`A phone battery is rated ${f(mAh)} mA h. How much charge can it deliver, in C?`, Q, 'C', ['1 mA h = 10⁻³ A × 3600 s = 3.6 C', `Q = ${f(mAh)} × 3.6`, `= ${ans(Q, 'C')}`], 'Convert hours to seconds and milliamps to amps.')
        : N(`${AN(V)} V phone battery is rated ${f(mAh)} mA h. How much energy does it store, in kJ?`, E, 'kJ', [`Q = ${f(mAh)} × 10⁻³ × 3600 = ${f(Q)} C`, `W = QV = ${f(Q)} × ${f(V)}`, `= ${ans(E, 'kJ')}`], 'Energy = charge × potential difference.');
    } },
    { d: 3, make(R) {
      const d1 = R.step(0.5, 2, 0.1); let d2; do { d2 = R.step(0.5, 2, 0.1); } while (d2 === d1);
      const r = Math.pow(d2 / d1, 2);
      return N(`The same current flows through two copper wires joined in series. Wire 1 has diameter ${f(d1)} mm and wire 2 has diameter ${f(d2)} mm. What is the ratio (drift speed in wire 1) / (drift speed in wire 2)?`, r, '',
        ['I = nAvq with the same I, n and q, so v ∝ 1/A ∝ 1/d²', `v₁ / v₂ = (d₂ / d₁)² = (${f(d2)} / ${f(d1)})²`, `= ${s3(r)}`], 'Area goes with diameter squared: a thinner wire has a faster drift speed.');
    } },
    { d: 3, make(R) {
      const I = R.int(5, 500), V = R.int(1, 30) * 100, n = I * 1e-6 / e, P = I * 1e-6 * V;
      const ask = R.r() < 0.5;
      return ask ? N(`An electron beam carries a current of ${f(I)} μA. How many electrons pass a point in the beam each second?`, n, '', ['N per second = I / e', `= ${f(I * 1e-6)} / 1.60 × 10⁻¹⁹`, `= ${s3(n)}`], 'Current is charge per second; each electron carries e.')
        : N(`Electrons are accelerated through ${f(V)} V forming a beam of current ${f(I)} μA. What power is delivered to the beam, in W?`, P, 'W', ['P = IV', `= ${f(I * 1e-6)} × ${f(V)}`, `= ${ans(P, 'W')}`], 'Each coulomb gains V joules, and I coulombs pass each second.');
    } },
    { d: 1, make(R) {
      const V = R.pick([1.5, 3, 4.5, 6, 9, 12]), I = R.step(0.1, 2, 0.1), t = R.int(1, 30), W = V * I * t * 60 / 1000;
      return N(`${AN(V)} V battery supplies ${f(I)} A to a motor for ${f(t)} minutes. How much energy does it transfer, in kJ?`, W, 'kJ',
        ['W = VIt', `= ${f(V)} × ${f(I)} × ${f(t * 60)}`, `= ${s3(W * 1000)} J = ${ans(W, 'kJ')}`], 'Convert minutes to seconds.');
    } }
  ]);

  /* ---------- Resistivity ---------- */
  const RHO = [['nichrome', 1.1e-6], ['constantan', 4.9e-7], ['manganin', 4.4e-7], ['copper', 1.7e-8], ['tungsten', 5.6e-8]];
  G('al-resistivity', [
    { d: 1, make(R) {
      const [nm, rho] = R.pick(RHO), L = R.step(0.5, 5, 0.5), d = R.step(0.1, 1.0, 0.05), A = PI * Math.pow(d / 2000, 2), Rr = rho * L / A;
      return N(`A ${nm} wire (resistivity ${f(rho)} Ω m) is ${f(L)} m long with diameter ${f(d)} mm. What is its resistance?`, Rr, 'Ω',
        [`A = πd²/4 = ${s3(A)} m²`, `R = ρL / A = ${f(rho)} × ${f(L)} / ${s3(A)}`, `= ${ans(Rr, 'Ω')}`], 'Use the radius (d/2) in πr², and convert mm to m.');
    } },
    { d: 2, make(R) {
      const [nm, rho0] = R.pick(RHO.slice(0, 3)), L = R.step(0.5, 2, 0.1), d = R.step(0.2, 0.6, 0.02), A = PI * Math.pow(d / 2000, 2), Rr = p3(rho0 * L / A), rho = Rr * A / L * 1e6;
      return N(`${AN(L)} m length of ${nm} wire of diameter ${f(d)} mm has resistance ${f(Rr)} Ω. What is the resistivity of ${nm}, in μΩ m?`, rho, 'μΩ m',
        [`A = πd²/4 = ${s3(A)} m²`, `ρ = RA / L = ${f(Rr)} × ${s3(A)} / ${f(L)} = ${s3(rho * 1e-6)} Ω m`, `= ${ans(rho, 'μΩ m')}`], 'Resistivity is a property of the material, not of the wire\'s size.');
    } },
    { d: 2, make(R) {
      const R0 = R.int(2, 50), k = R.pick([1.5, 2, 3]), Rn = R0 * k * k;
      return N(`A wire of resistance ${f(R0)} Ω is stretched uniformly to ${f(k)} times its original length. Its volume and resistivity stay the same. What is its new resistance?`, Rn, 'Ω',
        [`length × ${f(k)}; constant volume, so area ÷ ${f(k)}`, `R = ρL/A increases by ${f(k)} × ${f(k)}`, `R = ${f(R0)} × ${f(k * k)} = ${ans(Rn, 'Ω')}`], 'Stretching makes the wire both longer and thinner: resistance rises by the square of the factor.');
    } },
    { d: 2, make(R) {
      const [nm, rho] = R.pick(RHO.slice(0, 3)), Rr = R.int(1, 30), d = R.step(0.2, 0.8, 0.05), A = PI * Math.pow(d / 2000, 2), L = Rr * A / rho;
      return N(`What length of ${nm} wire (resistivity ${f(rho)} Ω m) of diameter ${f(d)} mm is needed to make ${aN(Rr)} Ω resistor?`, L, 'm',
        [`A = π × (${f(d / 2000)})² = ${s3(A)} m²`, `L = RA / ρ = ${f(Rr)} × ${s3(A)} / ${f(rho)}`, `= ${ans(L, 'm')}`], 'Rearrange R = ρL/A for L.');
    } },
    { d: 3, make(R) {
      const p = R.pick([0.5, 2, 3, 4]), q = R.pick([0.5, 2, 3]), r = p / (q * q);
      return N(`Wires X and Y are made of the same metal. X is ${f(p)} times as long as Y and has ${f(q)} times Y's diameter. What is the ratio (resistance of X) / (resistance of Y)?`, r, '',
        ['R = ρL/A with A ∝ d²', `R_X / R_Y = (L_X / L_Y) / (d_X / d_Y)² = ${f(p)} / ${f(q)}²`, `= ${s3(r)}`], 'Doubling the diameter quarters the resistance.');
    } },
    { d: 2, make(R) {
      const V = R.step(0.5, 12, 0.5), I = R.int(20, 500), Rr = V / (I / 1000);
      const what = R.pick(['a filament lamp', 'a thermistor', 'a light-dependent resistor', 'a semiconductor diode (forward biased)']);
      return N(`When the potential difference across ${what} is ${f(V)} V, the current is ${f(I)} mA. What is its resistance at this point?`, Rr, 'Ω',
        ['R = V / I (the ratio, not the gradient of the I–V graph)', `= ${f(V)} / ${f(I / 1000)}`, `= ${ans(Rr, 'Ω')}`], 'Resistance is V/I at that point, even when the graph is curved.');
    } },
    facts(1, [
      { q: 'Why does the resistance of a filament lamp increase as the current through it increases?', a: 'The filament gets hotter, so its ions vibrate more and impede the electrons.', x: ['More electrons become free as it warms, so resistance rises.', 'The filament gets longer as more current flows.', 'Resistance always rises with current in any component.'] },
      { q: 'What happens to the resistance of an NTC thermistor as its temperature rises?', a: 'It decreases, because more charge carriers are released.', x: ['It increases, because the ions vibrate more.', 'It stays constant, like an ohmic conductor.', 'It decreases, because the material contracts.'] },
      { q: 'What happens to the resistance of a light-dependent resistor when the light intensity increases?', a: 'It decreases.', x: ['It increases.', 'It stays the same.', 'It becomes infinite.'] },
      { q: 'The I–V graph of a metal wire at constant temperature is', a: 'a straight line through the origin', x: ['a curve that flattens at higher voltage', 'zero current until about 0.6 V', 'a straight line that does not pass through the origin'] },
      { q: 'A semiconductor diode in reverse bias has', a: 'a very high resistance, so almost no current', x: ['a very low resistance', 'a resistance that falls with reverse voltage', 'the same resistance as in forward bias'] },
      { q: 'Which component obeys Ohm\'s law?', a: 'a metal wire kept at constant temperature', x: ['a filament lamp', 'a thermistor', 'a diode'] }
    ], 'Resistance is V/I; it changes with temperature and light in lamps, thermistors and LDRs.')
  ]);

  /* ---------- D.C. circuits ---------- */
  G('al-dc-circuits', [
    { d: 1, make(R) {
      const E = R.pick([1.5, 3, 4.5, 6, 9, 12]), r = R.step(0.2, 3, 0.1), I = R.step(0.1, E / r * 0.6, 0.1), V = E - I * r;
      return N(`A cell has e.m.f. ${f(E)} V and internal resistance ${f(r)} Ω. What is its terminal potential difference when it supplies ${f(I)} A?`, V, 'V',
        ['V = E − Ir', `= ${f(E)} − ${f(I)} × ${f(r)}`, `= ${ans(V, 'V')}`], 'The "lost volts" Ir are used inside the cell.');
    } },
    { d: 2, make(R) {
      const E = R.pick([1.5, 3, 4.5, 6, 9, 12]), Rx = R.int(2, 30), r0 = R.step(0.2, 3, 0.1), I = p3(E / (Rx + r0)), r = E / I - Rx;
      return N(`A battery of e.m.f. ${f(E)} V is connected to ${aN(Rx)} Ω resistor and the current is ${f(I)} A. What is the internal resistance of the battery?`, r, 'Ω',
        ['E = I(R + r)', `r = E / I − R = ${f(E)} / ${f(I)} − ${f(Rx)}`, `= ${ans(r, 'Ω')}`], 'The total resistance in the circuit includes r.');
    } },
    { d: 2, make(R) {
      const R1 = R.int(1, 20) * 5, R2 = R.int(1, 20) * 5, R3 = R.int(1, 20) * 5, p = R2 * R3 / (R2 + R3), T = R1 + p;
      return N(`${AN(R1)} Ω resistor is in series with a parallel pair of ${f(R2)} Ω and ${f(R3)} Ω resistors. What is the total resistance?`, T, 'Ω',
        [`parallel: 1/R = 1/${f(R2)} + 1/${f(R3)}, so R = ${s3(p)} Ω`, `total = ${f(R1)} + ${s3(p)}`, `= ${ans(T, 'Ω')}`], 'A parallel combination is always smaller than its smallest resistor.');
    } },
    { d: 2, make(R) {
      const E = R.pick([3, 6, 9, 12]), r = R.step(0.5, 3, 0.5), Rx = R.int(2, 20), I = E / (Rx + r), P = I * I * Rx;
      return N(`A battery of e.m.f. ${f(E)} V and internal resistance ${f(r)} Ω is connected to ${aN(Rx)} Ω resistor. What power is dissipated in the resistor?`, P, 'W',
        [`I = E / (R + r) = ${f(E)} / ${f(Rx + r)} = ${s3(I)} A`, `P = I²R = ${s3(I)}² × ${f(Rx)}`, `= ${ans(P, 'W')}`], 'Include the internal resistance when finding the current.');
    } },
    { d: 3, make(R) {
      const E = R.pick([1.5, 3, 4.5, 6, 9, 12]), r = R.step(0.5, 4, 0.5), P = E * E / (4 * r);
      return N(`A power supply has e.m.f. ${f(E)} V and internal resistance ${f(r)} Ω. What is the maximum power it can deliver to an external resistor?`, P, 'W',
        ['Maximum power transfer when R = r', `I = E / 2r = ${s3(E / (2 * r))} A; P = I²r = E² / (4r)`, `= ${f(E)}² / (4 × ${f(r)}) = ${ans(P, 'W')}`], 'Maximum power is delivered when the load resistance equals the internal resistance.');
    } },
    { d: 3, make(R) {
      const E1 = R.pick([6, 9, 12]), E2 = R.pick([1.5, 3, 4.5]), R1 = R.int(2, 20), R2 = R.int(2, 20), I = (E1 - E2) / (R1 + R2);
      return N(`${AN(E1)} V cell and ${aN(E2)} V cell (both with negligible internal resistance) are connected in a single loop with their positive terminals facing each other, together with ${f(R1)} Ω and ${f(R2)} Ω resistors in series. What is the current?`, I, 'A',
        ['Kirchhoff\'s second law: sum of e.m.f.s = sum of IR around the loop', `${f(E1)} − ${f(E2)} = I(${f(R1)} + ${f(R2)})`, `I = ${ans(I, 'A')}`], 'Opposing e.m.f.s subtract round the loop.');
    } },
    { d: 3, make(R) {
      const E = R.pick([6, 9, 12, 24]), R1 = R.int(2, 20), R2 = R.int(2, 20) * 2, R3 = R.int(2, 20) * 2, p = R2 * R3 / (R2 + R3), I = E / (R1 + p), I3 = I * R2 / (R2 + R3);
      return N(`${AN(E)} V supply (no internal resistance) is connected to ${aN(R1)} Ω resistor in series with ${f(R2)} Ω and ${f(R3)} Ω resistors in parallel. What is the current in the ${f(R3)} Ω resistor?`, I3, 'A',
        [`R_total = ${f(R1)} + ${s3(p)} = ${s3(R1 + p)} Ω; I = ${s3(I)} A`, `pd across the parallel pair = ${s3(I)} × ${s3(p)} = ${s3(I * p)} V`, `I₃ = ${s3(I * p)} / ${f(R3)} = ${ans(I3, 'A')}`], 'Kirchhoff\'s first law: the current splits between the parallel branches.');
    } },
    { d: 3, make(R) {
      let E, r, I1, I2, V1, V2;
      do { E = R.pick([1.5, 3, 4.5, 6, 9, 12]); r = R.step(0.2, 2.5, 0.1); I1 = R.step(0.1, 0.8, 0.1); I2 = +(I1 + R.step(0.2, 1, 0.1)).toFixed(2); V1 = +(E - I1 * r).toFixed(3); V2 = +(E - I2 * r).toFixed(3); } while (V2 < 0.3 * E);
      const askE = R.r() < 0.5;
      const rc = (V1 - V2) / (I2 - I1), Ec = V1 + I1 * rc;
      return N(`The terminal pd of a battery is ${f(V1)} V when it supplies ${f(I1)} A and ${f(V2)} V when it supplies ${f(I2)} A. What is its ${askE ? 'e.m.f.' : 'internal resistance'}?`, askE ? Ec : rc, askE ? 'V' : 'Ω',
        ['V = E − Ir for both readings', `r = (${f(V1)} − ${f(V2)}) / (${f(I2)} − ${f(I1)}) = ${s3(rc)} Ω`].concat(askE ? [`E = ${f(V1)} + ${f(I1)} × ${s3(rc)} = ${ans(Ec, 'V')}`] : []), 'Two readings give two equations; subtract to remove E.');
    } },
    facts(1, [
      { q: 'Kirchhoff\'s first law is a consequence of the conservation of', a: 'charge', x: ['energy', 'momentum', 'mass'] },
      { q: 'Kirchhoff\'s second law is a consequence of the conservation of', a: 'energy', x: ['charge', 'current', 'momentum'] },
      { q: 'The e.m.f. of a source is', a: 'the energy transferred from other forms to electrical energy per unit charge', x: ['the electrical energy transferred to other forms per unit charge', 'the force that pushes charge round the circuit', 'the current it supplies per ohm'] },
      { q: 'The potential difference across a component is', a: 'the electrical energy transferred to other forms per unit charge passing through it', x: ['the energy transferred to electrical energy per unit charge', 'the charge passing per unit time', 'the energy per unit current'] },
      { q: 'When the current drawn from a battery increases, its terminal pd', a: 'decreases, because more volts are lost across the internal resistance', x: ['increases, because more energy is supplied', 'stays equal to the e.m.f.', 'decreases, because the e.m.f. falls'] },
      { q: 'Resistors in parallel have a combined resistance that is', a: 'less than the smallest individual resistance', x: ['greater than the largest individual resistance', 'the average of the resistances', 'equal to the sum of the resistances'] }
    ], 'Junction rule: charge is conserved; loop rule: energy is conserved.')
  ]);

  /* ---------- Potential dividers ---------- */
  G('al-potential-divider', [
    { d: 1, make(R) {
      const Vin = R.pick([5, 6, 9, 12]), R1 = R.int(1, 50), R2 = R.int(1, 50), V = Vin * R2 / (R1 + R2);
      return N(`${AN(Vin)} V supply is connected across resistors of ${f(R1)} kΩ and ${f(R2)} kΩ in series. What is the potential difference across the ${f(R2)} kΩ resistor?`, V, 'V',
        ['V_out = V_in × R₂ / (R₁ + R₂)', `= ${f(Vin)} × ${f(R2)} / ${f(R1 + R2)}`, `= ${ans(V, 'V')}`], 'The supply pd shares in proportion to the resistances.');
    } },
    { d: 2, make(R) {
      const Vin = R.pick([5, 6, 9, 12]), R1 = R.int(1, 50), Vo = R.step(0.5, Vin - 0.5, 0.5), R2 = Vo * R1 / (Vin - Vo);
      return N(`A potential divider has ${aN(R1)} kΩ resistor in series with a resistor R across ${aN(Vin)} V supply. What value of R, in kΩ, gives ${f(Vo)} V across R?`, R2, 'kΩ',
        [`pd across ${f(R1)} kΩ = ${f(Vin)} − ${f(Vo)} = ${f(Vin - Vo)} V; the current is the same in both`, `R / ${f(R1)} = ${f(Vo)} / ${f(Vin - Vo)}`, `R = ${ans(R2, 'kΩ')}`], 'In series the pds are in the same ratio as the resistances.');
    } },
    { d: 2, make(R) {
      const Vin = R.pick([5, 6, 9, 12]), Rf = R.int(1, 20), [cond, RT] = R.pick([['20 °C', R.int(5, 20)], ['5 °C', R.int(20, 40)], ['60 °C', R.step(0.5, 3, 0.1)], ['40 °C', R.step(2, 6, 0.5)]]), V = Vin * Rf / (Rf + RT);
      return N(`A thermistor and ${aN(Rf)} kΩ fixed resistor are in series across ${aN(Vin)} V supply. At ${cond} the thermistor's resistance is ${f(RT)} kΩ. What is the pd across the fixed resistor?`, V, 'V',
        ['V = V_in × R_fixed / (R_fixed + R_T)', `= ${f(Vin)} × ${f(Rf)} / ${f(Rf + RT)}`, `= ${ans(V, 'V')}`], 'Make sure you use the resistor the output is taken across.');
    } },
    { d: 3, make(R) {
      const Vin = R.pick([6, 9, 12]), R1 = R.int(5, 100), R2 = R.int(5, 100), Rv = R.pick([10, 20, 50, 100]), p = R2 * Rv / (R2 + Rv), V = Vin * p / (R1 + p);
      return N(`Two resistors, ${f(R1)} kΩ and ${f(R2)} kΩ, are in series across ${aN(Vin)} V supply. A voltmeter of resistance ${f(Rv)} kΩ is connected across the ${f(R2)} kΩ resistor. What does it read?`, V, 'V',
        [`${f(R2)} kΩ in parallel with ${f(Rv)} kΩ = ${s3(p)} kΩ`, `V = ${f(Vin)} × ${s3(p)} / (${f(R1)} + ${s3(p)})`, `= ${ans(V, 'V')}`], 'A voltmeter that is not ideal lowers the resistance it is connected across.');
    } },
    { d: 2, make(R) {
      const E0 = R.pick([2, 3, 4]), L = 100, El = R.step(0.5, E0 - 0.2, 0.01), l = El / E0 * L, lp = +l.toFixed(1), E = E0 * lp / L;
      return N(`A uniform potentiometer wire 1.00 m long is connected to a driver cell of e.m.f. ${f(E0)} V with negligible internal resistance. A test cell balances (zero galvanometer current) at ${f(lp)} cm. What is the e.m.f. of the test cell?`, E, 'V',
        ['pd per cm = ' + f(E0) + ' V / 100 cm', `E = ${f(E0)} × ${f(lp)} / 100`, `= ${ans(E, 'V')}`], 'At balance no current flows through the test cell, so the potentiometer measures its e.m.f.');
    } },
    { d: 3, make(R) {
      const E0 = R.pick([2, 4, 6]), Rs = R.int(1, 20), Rw = R.int(2, 10), Vw = E0 * Rw / (Rw + Rs), E = +(Vw * R.step(0.3, 0.9, 0.05)).toFixed(3), l = E / Vw * 100;
      return N(`A potentiometer wire 1.00 m long of resistance ${f(Rw)} Ω is in series with ${aN(Rs)} Ω resistor and ${aN(E0)} V driver cell of negligible internal resistance. At what length of wire, in cm, will a cell of e.m.f. ${f(E)} V balance?`, l, 'cm',
        [`pd across the wire = ${f(E0)} × ${f(Rw)} / ${f(Rw + Rs)} = ${s3(Vw)} V`, `l = (${f(E)} / ${s3(Vw)}) × 100 cm`, `= ${ans(l, 'cm')}`], 'Only the pd across the wire itself is spread over its 100 cm.');
    } },
    { d: 1, make(R) {
      const comp = R.pick(['an LDR', 'a thermistor']), ldr = comp === 'an LDR', inc = R.r() < 0.5, onComp = R.r() < 0.5;
      const change = ldr ? (inc ? 'the light gets brighter' : 'the room gets darker') : (inc ? 'the temperature rises' : 'the temperature falls');
      const Rdown = inc; // brighter or hotter: resistance falls
      const up = onComp ? !Rdown : Rdown;
      return C(R, `A potential divider is made from ${comp} in series with a fixed resistor across a constant supply. The output is taken across the ${onComp ? (ldr ? 'LDR' : 'thermistor') : 'fixed resistor'}. What happens to the output pd when ${change}?`,
        up ? 'It increases.' : 'It decreases.', [up ? 'It decreases.' : 'It increases.', 'It stays the same.', 'It becomes equal to the supply pd.'],
        'The component whose resistance rises takes a larger share of the supply pd.');
    } }
  ]);

  /* ---------- Particle physics ---------- */
  const QC = { u: 2 / 3, d: -1 / 3, s: -1 / 3, c: 2 / 3, 'ū': -2 / 3, 'd̄': 1 / 3, 's̄': 1 / 3, 'c̄': -2 / 3 };
  const HAD = [['proton', 'uud'], ['neutron', 'udd'], ['π⁺ meson', 'u d̄'], ['π⁻ meson', 'd ū'], ['K⁺ meson', 'u s̄'], ['K⁰ meson', 'd s̄'], ['K⁻ meson', 's ū'], ['antiproton', 'ū ū d̄'], ['Λ⁰ baryon', 'uds']];
  const ISO = [['carbon-14', 14, 6, 'β⁻'], ['strontium-90', 90, 38, 'β⁻'], ['cobalt-60', 60, 27, 'β⁻'], ['iodine-131', 131, 53, 'β⁻'], ['potassium-40', 40, 19, 'β⁻'], ['sodium-22', 22, 11, 'β⁺'], ['fluorine-18', 18, 9, 'β⁺'], ['uranium-238', 238, 92, 'α'], ['radium-226', 226, 88, 'α'], ['polonium-210', 210, 84, 'α'], ['americium-241', 241, 95, 'α']];
  G('al-particles', [
    { d: 1, make(R) {
      const [nm, q] = R.pick(HAD);
      return C(R, `What is the quark composition of a ${nm}?`, q, R.shuffle([...new Set(HAD.map(x => x[1]))].filter(x => x !== q)).slice(0, 3), 'Baryons are three quarks; mesons are a quark and an antiquark.');
    } },
    { d: 1, make(R) {
      const kind = R.r() < 0.5, qs = kind ? [R.pick(['u', 'd', 's', 'c']), R.pick(['u', 'd', 's']), R.pick(['u', 'd', 's'])] : [R.pick(['u', 'd', 's', 'c']), R.pick(['ū', 'd̄', 's̄', 'c̄'])];
      const n = Math.round(qs.reduce((a, x) => a + QC[x], 0));
      return N(`A hadron has quark composition ${qs.join(' ')}. What is its charge, in units of e? (u, c: +⅔e; d, s: −⅓e; antiquarks have the opposite charge.)`, n, '',
        [qs.map(x => `${x}: ${QC[x] > 0 ? '+' : '−'}${Math.abs(QC[x]) > 0.5 ? '⅔' : '⅓'}`).join(', '), `total = ${n > 0 ? '+' : ''}${n}e`], 'An antiquark has the opposite charge to its quark.');
    } },
    { d: 2, make(R) {
      const [nm, A, Z, mode] = R.pick(ISO), askZ = R.r() < 0.5;
      const Zd = mode === 'α' ? Z - 2 : mode === 'β⁻' ? Z + 1 : Z - 1, Ad = mode === 'α' ? A - 4 : A;
      return N(`${nm[0].toUpperCase() + nm.slice(1)} (nucleon number ${A}, proton number ${Z}) decays by ${mode} emission. What is the ${askZ ? 'proton number' : 'nucleon number'} of the daughter nucleus?`, askZ ? Zd : Ad, '',
        [mode === 'α' ? 'α emission: A falls by 4, Z falls by 2' : mode === 'β⁻' ? 'β⁻ emission: a neutron becomes a proton; A unchanged, Z rises by 1' : 'β⁺ emission: a proton becomes a neutron; A unchanged, Z falls by 1', `daughter: A = ${Ad}, Z = ${Zd}`], 'β decay leaves the nucleon number unchanged.');
    } },
    { d: 2, make(R) {
      const [nm, A, Z] = R.pick(ISO), up = R.r() < 0.5, n = up ? 2 * Z + (A - Z) : Z + 2 * (A - Z);
      return N(`How many ${up ? 'up' : 'down'} quarks are there in a nucleus of ${nm} (${A} nucleons, ${Z} protons)?`, n, '',
        [`protons = ${Z} (uud), neutrons = ${A - Z} (udd)`, up ? `up quarks = 2 × ${Z} + ${A - Z}` : `down quarks = ${Z} + 2 × ${A - Z}`, `= ${n}`], 'A proton is uud and a neutron is udd.');
    } },
    facts(2, [
      { q: 'In β⁻ decay, which quark change takes place?', a: 'a down quark changes to an up quark', x: ['an up quark changes to a down quark', 'a down quark changes to a strange quark', 'an up quark changes to a strange quark'] },
      { q: 'In β⁺ decay, which quark change takes place?', a: 'an up quark changes to a down quark', x: ['a down quark changes to an up quark', 'an up quark changes to a strange quark', 'a down quark changes to a strange quark'] },
      { q: 'Which particles are emitted in β⁻ decay?', a: 'an electron and an electron antineutrino', x: ['an electron and an electron neutrino', 'a positron and an electron neutrino', 'a positron and an electron antineutrino'] },
      { q: 'Which particles are emitted in β⁺ decay?', a: 'a positron and an electron neutrino', x: ['a positron and an electron antineutrino', 'an electron and an electron antineutrino', 'an electron and an electron neutrino'] },
      { q: 'Why do the β particles from one radioactive isotope have a range of kinetic energies?', a: 'The energy released is shared with a (anti)neutrino.', x: ['The nucleus releases different amounts of energy each time.', 'Some β particles are slowed by the nucleus.', 'The β particles collide with each other.'] },
      { q: 'Which force is responsible for β decay?', a: 'the weak interaction', x: ['the strong interaction', 'the electromagnetic interaction', 'gravity'] }
    ], 'In β decay a quark changes flavour by the weak interaction; lepton number is conserved.'),
    { d: 1, make(R) {
      const L = ['an electron', 'a muon', 'an electron neutrino', 'a positron', 'a tau'], B = ['a proton', 'a neutron', 'an antiproton', 'a Λ⁰ particle'], M = ['a π⁺ meson (pion)', 'a K⁺ meson (kaon)', 'a π⁰ meson (pion)'];
      const cat = R.pick([['a lepton', L, B.concat(M)], ['a baryon', B, L.concat(M)], ['a meson', M, L.concat(B)], ['a hadron', B.concat(M), L], ['a fundamental particle (not made of smaller particles)', L, B.concat(M)]]);
      const not = R.r() < 0.4, right = R.pick(not ? cat[2] : cat[1]), wrong = R.shuffle(not ? cat[1] : cat[2]).slice(0, 3);
      return C(R, `Which of these is ${not ? 'NOT ' : ''}${cat[0]}?`, right, wrong, 'Leptons are fundamental; hadrons are made of quarks: baryons (three quarks) and mesons (quark + antiquark).');
    } },
    { d: 3, make(R) {
      const RX = [['n → p + e⁻ + ν̄ₑ', 'none'], ['p → n + e⁺ + νₑ (inside a nucleus)', 'none'], ['p + e⁻ → n + νₑ', 'none'], ['p + ν̄ₑ → n + e⁺', 'none'], ['π⁺ → μ⁺ + ν_μ', 'none'],
        ['n → p + e⁻', 'lepton'], ['p → n + e⁺ (inside a nucleus)', 'lepton'], ['n → p + e⁻ + νₑ', 'lepton'], ['n → p + e⁺ + νₑ', 'charge'], ['p + p → p + n + π⁰', 'charge'], ['p → π⁺ + π⁰', 'baryon'], ['p + p → p + p + n', 'baryon']];
      const [rx, k] = R.pick(RX), L = { none: 'none: it is allowed', charge: 'charge', baryon: 'baryon number', lepton: 'lepton number' };
      return C(R, `Consider ${rx}. Which quantity is NOT conserved?`, L[k], Object.keys(L).filter(x => x !== k).map(x => L[x]),
        'Check charge, baryon number and lepton number on each side; antiparticles count −1.');
    } }
  ]);

  /* ---------- Circular motion ---------- */
  G('al-circular', [
    { d: 1, make(R) {
      const [what, rpm] = R.pick([['A washing machine drum', R.int(6, 14) * 100], ['A vinyl record', R.pick([33, 45, 78])], ['A car wheel', R.int(3, 12) * 100], ['A fan blade', R.int(5, 15) * 100]]), w = 2 * PI * rpm / 60;
      return N(`${what} turns at ${f(rpm)} revolutions per minute. What is its angular speed?`, w, 'rad/s',
        ['ω = 2π × (revolutions per second)', `= 2π × ${f(rpm)} / 60`, `= ${ans(w, 'rad/s')}`], 'One revolution is 2π radians; convert minutes to seconds.');
    } },
    { d: 1, make(R) {
      const v = R.int(5, 40), r = R.int(10, 200), a = v * v / r;
      return N(`A car travels round a bend of radius ${f(r)} m at a constant ${f(v)} m/s. What is its centripetal acceleration?`, a, 'm/s²',
        ['a = v² / r', `= ${f(v)}² / ${f(r)}`, `= ${ans(a, 'm/s²')}`], 'Constant speed in a circle still means acceleration, towards the centre.');
    } },
    { d: 2, make(R) {
      const m = R.step(0.1, 2, 0.1), r = R.step(0.2, 1.5, 0.1), useW = R.r() < 0.5, v = R.step(1, 8, 0.5), w = R.step(2, 15, 0.5), T = useW ? m * w * w * r : m * v * v / r;
      return N(`${AN(m)} kg puck on a smooth horizontal table is tied to a string and moves in a circle of radius ${f(r)} m ${useW ? `with angular speed ${f(w)} rad/s` : `at ${f(v)} m/s`}. What is the tension in the string?`, T, 'N',
        [useW ? 'T = mω²r' : 'T = mv² / r', useW ? `= ${f(m)} × ${f(w)}² × ${f(r)}` : `= ${f(m)} × ${f(v)}² / ${f(r)}`, `= ${ans(T, 'N')}`], 'The tension provides the centripetal force.');
    } },
    { d: 2, make(R) {
      const m = R.int(8, 20) * 100, r = R.int(20, 150), F = R.int(4, 12) * 1000, v = Math.sqrt(F * r / m);
      return N(`The maximum sideways friction force the road can provide on ${aN(m)} kg car is ${f(F)} N. What is the greatest speed at which it can take a flat bend of radius ${f(r)} m?`, v, 'm/s',
        ['friction provides the centripetal force: F = mv² / r', `v = √(${f(F)} × ${f(r)} / ${f(m)})`, `= ${ans(v, 'm/s')}`], 'If more centripetal force is needed than friction can give, the car skids outwards.');
    } },
    { d: 3, make(R) {
      const m = R.step(0.1, 1.5, 0.1), r = R.step(0.3, 1.2, 0.1), vmin = Math.sqrt(g * r), v = R.step(Math.ceil(vmin + 1), Math.ceil(vmin + 6), 0.5), top = R.r() < 0.5, T = top ? m * v * v / r - m * g : m * v * v / r + m * g;
      return N(`${AN(m)} kg ball on a string of length ${f(r)} m is swung in a vertical circle. At the ${top ? 'top' : 'bottom'} of the circle its speed is ${f(v)} m/s. What is the tension in the string there?`, T, 'N',
        [top ? 'At the top, T + mg = mv²/r' : 'At the bottom, T − mg = mv²/r', top ? `T = ${f(m)} × ${f(v)}² / ${f(r)} − ${f(m)} × 9.81` : `T = ${f(m)} × ${f(v)}² / ${f(r)} + ${f(m)} × 9.81`, `= ${ans(T, 'N')}`],
        'At the top weight helps provide the centripetal force; at the bottom the tension must also hold the weight up.');
    } },
    { d: 3, make(R) {
      const r = R.step(2, 15, 0.5), top = R.r() < 0.5, vt = Math.sqrt(g * r), vb = Math.sqrt(5 * g * r);
      return N(`A roller-coaster car goes round a vertical loop of radius ${f(r)} m. Ignoring friction, what is the minimum speed it must have at the ${top ? 'top of the loop' : 'bottom of the loop'} to stay on the track?`, top ? vt : vb, 'm/s',
        ['At the top, at minimum speed, weight alone gives the centripetal force: mg = mv²/r', `v_top = √(gr) = √(9.81 × ${f(r)}) = ${top ? ans(vt, 'm/s') : s3(vt) + ' m/s'}`].concat(top ? [] : [`energy: ½v_bottom² = ½v_top² + g(2r), so v_bottom = √(5gr) = ${ans(vb, 'm/s')}`]),
        'At the minimum speed the normal force at the top is zero.');
    } },
    { d: 2, make(R) {
      const [what, d, rpm] = R.pick([['A bicycle wheel of diameter 0.70 m', 0.70, R.int(100, 300)], ['A drill bit of diameter 8.0 mm', 0.008, R.int(10, 30) * 100], ['A car tyre of diameter 0.64 m', 0.64, R.int(300, 1200)], ['A grinding wheel of diameter 0.20 m', 0.20, R.int(20, 40) * 100]]);
      const v = 2 * PI * rpm / 60 * d / 2;
      return N(`${what} spins at ${f(rpm)} revolutions per minute. What is the speed of a point on its rim?`, v, 'm/s',
        [`ω = 2π × ${f(rpm)} / 60 = ${s3(2 * PI * rpm / 60)} rad/s`, `v = ωr = ${s3(2 * PI * rpm / 60)} × ${f(d / 2)}`, `= ${ans(v, 'm/s')}`], 'Use the radius, half the diameter.');
    } },
    { d: 3, make(R) {
      const m = R.step(0.1, 1, 0.05), r = R.step(0.3, 1.5, 0.1), Tm = R.int(10, 80), rpm = Math.sqrt(Tm / (m * r)) * 60 / (2 * PI);
      return N(`${AN(m)} kg mass is whirled in a horizontal circle of radius ${f(r)} m on a smooth table by a string that breaks at a tension of ${f(Tm)} N. What is the maximum number of revolutions per minute?`, rpm, 'rev/min',
        [`T = mω²r, so ω = √(${f(Tm)} / (${f(m)} × ${f(r)})) = ${s3(Math.sqrt(Tm / (m * r)))} rad/s`, 'rev/min = ω × 60 / 2π', `= ${ans(rpm, 'rev/min')}`], 'Find ω first, then convert radians per second to revolutions per minute.');
    } }
  ]);

  /* ---------- Gravitational fields ---------- */
  const PLAN = [['Mars', 6.42e23, 3.39e6], ['the Moon', 7.35e22, 1.74e6], ['Jupiter', 1.90e27, 6.99e7], ['Venus', 4.87e24, 6.05e6], ['Mercury', 3.30e23, 2.44e6]];
  const ME = 5.97e24, RE = 6.37e6, EARTH = 'Earth has mass 5.97 × 10²⁴ kg and radius 6.37 × 10⁶ m.';
  G('al-gravfields', [
    { d: 1, make(R) {
      const [nm, M, r] = R.pick(PLAN), gs = Gc * M / (r * r);
      return N(`${nm[0].toUpperCase() + nm.slice(1)} has mass ${f(M)} kg and radius ${f(r)} m. What is the gravitational field strength at its surface?`, gs, 'N/kg',
        ['g = GM / r²', `= 6.67 × 10⁻¹¹ × ${f(M)} / (${f(r)})²`, `= ${ans(gs, 'N/kg')}`], 'Square the radius, and measure it from the centre.');
    } },
    { d: 2, make(R) {
      const hk = R.pick([R.int(2, 20) * 100, R.int(3, 40) * 1000]), r = RE + hk * 1000, gh = Gc * ME / (r * r);
      return N(`${EARTH} What is the gravitational field strength ${f(hk)} km above the surface?`, gh, 'N/kg',
        [`r = 6.37 × 10⁶ + ${f(hk * 1000)} = ${s3(r)} m`, `g = GM / r² = 6.67 × 10⁻¹¹ × 5.97 × 10²⁴ / (${s3(r)})²`, `= ${ans(gh, 'N/kg')}`], 'Add the height to the radius: r is measured from the centre.');
    } },
    { d: 2, make(R) {
      const hk = R.int(2, 20) * 100, r = RE + hk * 1000, v = Math.sqrt(Gc * ME / r) / 1000;
      return N(`${EARTH} A satellite is in a circular orbit ${f(hk)} km above the surface. What is its orbital speed, in km/s?`, v, 'km/s',
        ['GMm/r² = mv²/r, so v = √(GM/r)', `= √(6.67 × 10⁻¹¹ × 5.97 × 10²⁴ / ${s3(r)})`, `= ${s3(v * 1000)} m/s = ${ans(v, 'km/s')}`], 'Gravity provides the centripetal force; the satellite\'s mass cancels.');
    } },
    { d: 2, make(R) {
      const hk = R.int(2, 20) * 100, r = RE + hk * 1000, T = 2 * PI * Math.sqrt(r * r * r / (Gc * ME)) / 60;
      return N(`${EARTH} What is the period of a satellite in a circular orbit ${f(hk)} km above the surface, in minutes?`, T, 'min',
        ['T = 2π√(r³ / GM)', `r = ${s3(r)} m`, `T = ${s3(T * 60)} s = ${ans(T, 'min')}`], 'From GMm/r² = mω²r with ω = 2π/T.');
    } },
    { d: 3, make(R) {
      const [nm, M, Rp, Td] = R.pick([['Earth', ME, RE, 24], ['Mars', 6.42e23, 3.39e6, 24.6], ['Jupiter', 1.90e27, 6.99e7, 9.93], ['Saturn', 5.68e26, 5.82e7, 10.7], ['Uranus', 8.68e25, 2.54e7, 17.2], ['Neptune', 1.02e26, 2.46e7, 16.1]]), T = Td * 3600, r = Math.cbrt(Gc * M * T * T / (4 * PI * PI)), hk = (r - Rp) / 1000, askR = R.r() < 0.4;
      return N(`${nm} has mass ${f(M)} kg, radius ${f(Rp)} m and rotates once every ${f(Td)} hours. ${askR ? 'What is the radius, in km, of the orbit of a satellite that stays above the same point on its equator?' : 'How high above its surface, in km, must a satellite orbit to stay above the same point on the equator?'}`, askR ? r / 1000 : hk, 'km',
        [`T = ${f(Td)} × 3600 = ${f(T)} s; GMm/r² = m(2π/T)²r, so r³ = GMT² / 4π²`, askR ? `r = ${s3(r)} m = ${ans(r / 1000, 'km')}` : `r = ${s3(r)} m`].concat(askR ? [] : [`height = r − R = ${ans(hk, 'km')}`]), 'The orbit radius is from the centre; subtract the planet\'s radius for the height.');
    } },
    { d: 3, make(R) {
      const m = R.int(2, 20) * 100, h1 = R.int(2, 10) * 100, h2 = R.pick([R.int(15, 40) * 100, 35800]), r1 = RE + h1 * 1000, r2 = RE + h2 * 1000, E = Gc * ME * m * (1 / r1 - 1 / r2) / 1e9;
      return N(`${EARTH} How much energy, in GJ, is needed to move ${aN(m)} kg satellite from an orbit radius of ${s3(r1)} m to an orbit radius of ${s3(r2)} m? (Consider gravitational potential energy only.)`, E, 'GJ',
        ['ΔEp = GMm(1/r₁ − 1/r₂)', `= 6.67 × 10⁻¹¹ × 5.97 × 10²⁴ × ${f(m)} × (1/${s3(r1)} − 1/${s3(r2)})`, `= ${s3(E * 1e9)} J = ${ans(E, 'GJ')}`], 'Potential energy is −GMm/r: it rises (towards zero) as r grows.');
    } },
    { d: 2, make(R) {
      const [nm, a] = R.pick([['Mars', 1.52], ['Jupiter', 5.20], ['Venus', 0.723], ['Saturn', 9.58], ['an asteroid', R.step(2.2, 3.3, 0.1)], ['a comet', R.int(10, 40)]]), T = Math.pow(a, 1.5);
      return N(`Earth orbits the Sun once a year at radius 1.00 AU. Another body, ${nm}, orbits the Sun at ${f(a)} AU. Using Kepler's third law (T² ∝ r³), what is its orbital period, in years?`, T, 'years',
        ['T² / r³ is the same for all bodies orbiting the Sun', `T = 1 × (${f(a)} / 1)^(3/2)`, `= ${ans(T, 'years')}`], 'Raise the radius ratio to the power 3/2, not 2/3.');
    } },
    { d: 1, make(R) {
      const [nm, M, r0] = R.pick([['Earth', ME, RE]].concat(PLAN)), k = R.pick([1, 2, 3, 4]), r = r0 * k, phi = -Gc * M / r / 1e6;
      return N(`${nm[0].toUpperCase() + nm.slice(1)} has mass ${f(M)} kg and radius ${f(r0)} m. What is the gravitational potential ${k === 1 ? 'at its surface' : `at a distance of ${f(k)} radii from its centre`}, in MJ/kg?`, phi, 'MJ/kg',
        ['φ = −GM / r', `= −6.67 × 10⁻¹¹ × ${f(M)} / ${f(r)}`, `= ${s3(phi * 1e6)} J/kg = ${ans(phi, 'MJ/kg')}`], 'Gravitational potential is negative: zero at infinity.');
    } },
    { d: 3, make(R) {
      const [pn, mn, r, Td] = R.pick([['Jupiter', 'Io', 4.22e8, 1.77], ['Jupiter', 'Europa', 6.71e8, 3.55], ['Saturn', 'Titan', 1.22e9, 15.9], ['Earth', 'the Moon', 3.84e8, 27.3], ['Mars', 'Phobos', 9.38e6, 0.319]]), T = Td * 86400, M = 4 * PI * PI * r * r * r / (Gc * T * T);
      return N(`${mn[0].toUpperCase() + mn.slice(1)} orbits ${pn} in a near-circular orbit of radius ${f(r)} m with period ${f(Td)} days. What is the mass of ${pn}?`, M, 'kg',
        [`T = ${f(Td)} × 86400 = ${s3(T)} s`, 'GMm/r² = m(2π/T)²r, so M = 4π²r³ / (GT²)', `= ${ans(M, 'kg')}`], 'The orbiting body\'s own mass cancels, so only the central mass can be found.');
    } },
    facts(1, [
      { q: 'A geostationary satellite', a: 'orbits above the equator with a period of 24 hours, moving west to east', x: ['orbits over the poles with a period of 24 hours', 'orbits above the equator with a period of 12 hours', 'stays still in space above one point'] },
      { q: 'Gravitational potential at a point is', a: 'the work done per unit mass in bringing a small mass from infinity to the point', x: ['the work done per unit mass in moving a mass from the point to infinity', 'the force per unit mass at the point', 'the potential energy of any mass at the point'] },
      { q: 'Gravitational field strength at a point is', a: 'the force per unit mass on a small mass placed there', x: ['the work done per unit mass bringing a mass from infinity', 'the potential energy per unit mass', 'the acceleration of any object, whatever the forces on it'] },
      { q: 'Why is gravitational potential always negative?', a: 'It is zero at infinity and work is done by the field as a mass moves in', x: ['Gravity is a repulsive force', 'Mass can be negative', 'It is measured from the surface of the Earth'] },
      { q: 'The distance from a planet\'s centre doubles. The gravitational field strength becomes', a: 'one quarter of its value', x: ['half its value', 'twice its value', 'unchanged'] },
      { q: 'The distance from a planet\'s centre doubles. The gravitational potential becomes', a: 'half its value (still negative)', x: ['one quarter of its value', 'twice its value', 'positive'] }
    ], 'g ∝ 1/r² but φ ∝ −1/r.')
  ]);

  /* ---------- Temperature & thermal properties ---------- */
  const SHC = [['water', 4200], ['aluminium', 900], ['copper', 390], ['iron', 450], ['oil', 2000]];
  G('al-temperature', [
    { d: 1, make(R) {
      const [nm, cc] = R.pick(SHC), m = R.step(0.2, 5, 0.1), dT = R.int(5, 70), E = m * cc * dT / 1000;
      return N(`How much energy, in kJ, is needed to raise the temperature of ${f(m)} kg of ${nm} (specific heat capacity ${f(cc)} J kg⁻¹ K⁻¹) by ${f(dT)} K?`, E, 'kJ',
        ['E = mcΔθ', `= ${f(m)} × ${f(cc)} × ${f(dT)}`, `= ${s3(E * 1000)} J = ${ans(E, 'kJ')}`], 'A change of 1 K is the same size as a change of 1 °C.');
    } },
    { d: 1, make(R) {
      const melt = R.r() < 0.5, m = R.step(0.1, 3, 0.1), L = melt ? 3.34e5 : 2.26e6, E = m * L / 1000;
      return N(`How much energy, in kJ, is needed to ${melt ? 'melt' : 'boil away'} ${f(m)} kg of ${melt ? 'ice at 0 °C' : 'water at 100 °C'}? (Specific latent heat of ${melt ? 'fusion' : 'vaporisation'} of water = ${f(L)} J/kg.)`, E, 'kJ',
        ['E = mL', `= ${f(m)} × ${f(L)}`, `= ${ans(E, 'kJ')}`], 'During a change of state the temperature stays constant.');
    } },
    { d: 2, make(R) {
      const [nm, c0] = R.pick(SHC), m = R.step(0.5, 2, 0.1), P = R.pick([24, 36, 50, 100]), t = R.int(3, 15) * 60, dT = p3(P * t / (m * c0)), cc = P * t / (m * dT);
      return N(`${AN(P)} W heater warms ${aN(m)} kg block of ${nm} for ${f(t / 60)} minutes and its temperature rises by ${f(dT)} K. Assuming no heat losses, what is the specific heat capacity of ${nm}?`, cc, 'J kg⁻¹ K⁻¹',
        [`energy = Pt = ${f(P)} × ${f(t)} = ${f(P * t)} J`, `c = E / (mΔθ) = ${f(P * t)} / (${f(m)} × ${f(dT)})`, `= ${ans(cc, 'J kg⁻¹ K⁻¹')}`], 'Heat losses in a real experiment make the measured c too large.');
    } },
    { d: 2, make(R) {
      const m = R.step(0.1, 1, 0.05), T0 = R.int(5, 25), E = (m * 2100 * T0 + m * 3.34e5) / 1000;
      return N(`How much energy, in kJ, is needed to turn ${f(m)} kg of ice at −${f(T0)} °C into water at 0 °C? (c of ice = 2100 J kg⁻¹ K⁻¹; latent heat of fusion = 3.34 × 10⁵ J/kg.)`, E, 'kJ',
        [`warm the ice: ${f(m)} × 2100 × ${f(T0)} = ${s3(m * 2100 * T0)} J`, `melt it: ${f(m)} × 3.34 × 10⁵ = ${s3(m * 3.34e5)} J`, `total = ${ans(E, 'kJ')}`], 'Warm the solid to its melting point first, then melt it.');
    } },
    { d: 3, make(R) {
      const m1 = R.step(0.1, 1, 0.05), T1 = R.int(60, 95), m2 = R.step(0.1, 1, 0.05), T2 = R.int(5, 30), T = (m1 * T1 + m2 * T2) / (m1 + m2);
      return N(`${f(m1)} kg of water at ${f(T1)} °C is mixed with ${f(m2)} kg of water at ${f(T2)} °C. Assuming no energy is lost to the surroundings, what is the final temperature?`, T, '°C',
        ['energy lost by hot water = energy gained by cold water', `${f(m1)} × c × (${f(T1)} − T) = ${f(m2)} × c × (T − ${f(T2)})`, `T = ${ans(T, '°C')}`], 'c cancels because both are water.');
    } },
    { d: 3, make(R) {
      const P = R.pick([2000, 2200, 2500, 3000]), m = R.step(0.5, 1.7, 0.1), T0 = R.int(10, 25), mb = R.step(0.05, 0.3, 0.05), E = m * 4200 * (100 - T0) + mb * 2.26e6, t = E / P;
      return N(`${AN(P)} W kettle contains ${f(m)} kg of water at ${f(T0)} °C. It is left on until ${f(mb)} kg of water has boiled away. Assuming no heat losses, for how long is it switched on? (c = 4200 J kg⁻¹ K⁻¹, L_v = 2.26 × 10⁶ J/kg)`, t, 's',
        [`to 100 °C: ${f(m)} × 4200 × ${f(100 - T0)} = ${s3(m * 4200 * (100 - T0))} J`, `to boil off: ${f(mb)} × 2.26 × 10⁶ = ${s3(mb * 2.26e6)} J`, `t = E / P = ${s3(E)} / ${f(P)} = ${ans(t, 's')}`], 'Add the heating stage and the boiling stage, then divide by the power.');
    } },
    { d: 1, make(R) {
      const toK = R.r() < 0.5, th = R.int(-200, 500), T = R.int(4, 800);
      return toK ? N(`What is ${f(th)} °C on the thermodynamic (kelvin) scale?`, th + 273.15, 'K', ['T / K = θ / °C + 273.15', `= ${f(th)} + 273.15`, `= ${f(th + 273.15)} K`], 'Add 273.15 (273 is accepted to 3 s.f.).')
        : N(`What is ${f(T)} K on the Celsius scale?`, T - 273.15, '°C', ['θ / °C = T / K − 273.15', `= ${f(T)} − 273.15`, `= ${f(T - 273.15)} °C`], 'Subtract 273.15.');
    } },
    { d: 2, make(R) {
      const R0 = R.step(90, 110, 0.5), R100 = +(R0 * 1.385).toFixed(1), th0 = R.int(15, 90), Rx = +(R0 + (R100 - R0) * th0 / 100).toFixed(1), th = (Rx - R0) / (R100 - R0) * 100;
      return N(`A platinum resistance thermometer reads ${f(R0)} Ω at 0 °C and ${f(R100)} Ω at 100 °C. Assuming resistance varies linearly with temperature on this scale, what temperature gives a reading of ${f(Rx)} Ω?`, th, '°C',
        ['θ = (R − R₀) / (R₁₀₀ − R₀) × 100 °C', `= (${f(Rx)} − ${f(R0)}) / (${f(R100)} − ${f(R0)}) × 100`, `= ${ans(th, '°C')}`], 'A thermometric property scale assumes a linear change between the fixed points.');
    } },
    { d: 3, make(R) {
      const P1 = R.pick([40, 50, 60]), P2 = R.pick([20, 25, 30]), t = R.int(3, 6) * 60, hl = R.int(2, 8), m1 = p3((P1 - hl) * t / 2.26e6 * 1000), m2 = p3((P2 - hl) * t / 2.26e6 * 1000), L = (P1 - P2) * t / ((m1 - m2) / 1000) / 1000;
      return N(`Water is kept boiling by an immersion heater. At ${f(P1)} W, ${f(m1)} g boils away in ${f(t / 60)} minutes; at ${f(P2)} W, ${f(m2)} g boils away in the same time. The rate of heat loss is the same each time. What is the specific latent heat of vaporisation, in kJ/kg?`, L, 'kJ/kg',
        [`P₁t = m₁L + loss and P₂t = m₂L + loss`, `L = (P₁ − P₂)t / (m₁ − m₂) = ${f(P1 - P2)} × ${f(t)} / ${f((m1 - m2) / 1000)}`, `= ${ans(L, 'kJ/kg')}`], 'Subtracting the two runs removes the unknown heat loss.');
    } }
  ]);

  /* ---------- Ideal gases ---------- */
  const GAS = [['helium', 4.0], ['neon', 20], ['nitrogen', 28], ['oxygen', 32], ['argon', 40], ['carbon dioxide', 44]];
  G('al-ideal-gas', [
    { d: 1, make(R) {
      const p = R.int(80, 300), V = R.step(0.5, 20, 0.5), th = R.int(0, 60), n = p * 1e3 * V * 1e-3 / (Rm * (th + 273.15));
      return N(`A container of volume ${f(V)} × 10⁻³ m³ holds an ideal gas at ${f(p)} kPa and ${f(th)} °C. How many moles of gas are there?`, n, 'mol',
        [`T = ${f(th)} + 273 = ${f(th + 273.15)} K`, `n = pV / (RT) = ${f(p * 1e3)} × ${f(V * 1e-3)} / (8.31 × ${f(th + 273.15)})`, `= ${ans(n, 'mol')}`], 'Temperature must be in kelvin, pressure in Pa and volume in m³.');
    } },
    { d: 2, make(R) {
      const p1 = R.int(90, 250), V1 = R.step(1, 10, 0.5), V2 = R.step(1, 10, 0.5), t1 = R.int(0, 40), t2 = R.int(40, 200), p2 = p1 * V1 * (t2 + 273.15) / (V2 * (t1 + 273.15));
      return N(`An ideal gas at ${f(p1)} kPa occupies ${f(V1)} litres at ${f(t1)} °C. It is changed to ${f(V2)} litres at ${f(t2)} °C. What is its new pressure, in kPa?`, p2, 'kPa',
        ['p₁V₁/T₁ = p₂V₂/T₂ with T in kelvin', `p₂ = ${f(p1)} × ${f(V1)} × ${f(t2 + 273.15)} / (${f(V2)} × ${f(t1 + 273.15)})`, `= ${ans(p2, 'kPa')}`], 'Convert °C to K; using °C gives a very wrong answer.');
    } },
    { d: 2, make(R) {
      const p = R.int(80, 300), V = R.step(0.5, 20, 0.5), T = R.int(250, 400), Nn = p * 1e3 * V * 1e-3 / (kB * T);
      return N(`How many molecules are in ${f(V)} × 10⁻³ m³ of an ideal gas at ${f(p)} kPa and ${f(T)} K?`, Nn, '',
        ['pV = NkT', `N = ${f(p * 1e3)} × ${f(V * 1e-3)} / (1.38 × 10⁻²³ × ${f(T)})`, `= ${s3(Nn)}`], 'Use the Boltzmann constant k with the number of molecules N.');
    } },
    { d: 2, make(R) {
      const th = R.int(-50, 500), E = 1.5 * kB * (th + 273.15);
      return N(`What is the mean translational kinetic energy of a molecule of an ideal gas at ${f(th)} °C?`, E, 'J',
        ['⟨Ek⟩ = (3/2)kT', `= 1.5 × 1.38 × 10⁻²³ × ${f(th + 273.15)}`, `= ${ans(E, 'J')}`], 'The mean kinetic energy depends only on the thermodynamic temperature, not on the gas.');
    } },
    { d: 3, make(R) {
      const [nm, M] = R.pick(GAS), T = R.int(250, 600), v = Math.sqrt(3 * Rm * T / (M / 1000));
      return N(`What is the root-mean-square speed of ${nm} molecules (molar mass ${f(M)} g/mol) at ${f(T)} K?`, v, 'm/s',
        [`mass of a molecule m = ${f(M / 1000)} / 6.02 × 10²³ = ${s3(M / 1000 / NA)} kg`, '½m⟨c²⟩ = (3/2)kT, so c_rms = √(3kT/m)', `= ${ans(v, 'm/s')}`], 'Molar mass must be in kg/mol; lighter molecules move faster at the same temperature.');
    } },
    { d: 3, make(R) {
      const T1 = R.int(250, 400), k = R.pick([1.5, 2, 3, 0.5]), dbl = R.r() < 0.5;
      if (dbl) { const T2 = T1 * k * k; return N(`The r.m.s. speed of the molecules of an ideal gas at ${f(T1)} K is to be multiplied by ${f(k)}. To what temperature must the gas be ${k > 1 ? 'heated' : 'cooled'}?`, T2, 'K', ['c_rms ∝ √T, so T ∝ c_rms²', `T₂ = ${f(T1)} × ${f(k)}²`, `= ${ans(T2, 'K')}`], 'Speed goes with √T, so to double speed the temperature is multiplied by four.'); }
      const c1 = R.int(300, 1500), T2 = R.int(250, 900), c2 = c1 * Math.sqrt(T2 / T1);
      return N(`The r.m.s. speed of the molecules of a gas at ${f(T1)} K is ${f(c1)} m/s. What is it at ${f(T2)} K?`, c2, 'm/s', ['c_rms ∝ √T', `c₂ = ${f(c1)} × √(${f(T2)} / ${f(T1)})`, `= ${ans(c2, 'm/s')}`], 'Use the square root of the temperature ratio, in kelvin.');
    } },
    { d: 2, make(R) {
      const [nm, M] = R.pick(GAS), p = R.int(90, 300), th = R.int(0, 100), rho = p * 1e3 * M / 1000 / (Rm * (th + 273.15));
      return N(`What is the density of ${nm} (molar mass ${f(M)} g/mol) at ${f(p)} kPa and ${f(th)} °C, assuming it is an ideal gas?`, rho, 'kg m⁻³',
        ['ρ = m / V = nM / V = pM / (RT)', `= ${f(p * 1e3)} × ${f(M / 1000)} / (8.31 × ${f(th + 273.15)})`, `= ${ans(rho, 'kg m⁻³')}`], 'Combine pV = nRT with mass = nM.');
    } },
    { d: 3, make(R) {
      const p = R.int(80, 300), rho = R.step(0.15, 2.0, 0.01), v = Math.sqrt(3 * p * 1e3 / rho);
      return N(`A gas has pressure ${f(p)} kPa and density ${f(rho)} kg m⁻³. Using pV = ⅓Nm⟨c²⟩, what is the root-mean-square speed of its molecules?`, v, 'm/s',
        ['Nm / V = ρ, so p = ⅓ρ⟨c²⟩', `c_rms = √(3p/ρ) = √(3 × ${f(p * 1e3)} / ${f(rho)})`, `= ${ans(v, 'm/s')}`], 'Total mass ÷ volume is the density, which tidies the kinetic theory equation.');
    } }
  ]);

  /* ---------- First law of thermodynamics ---------- */
  G('al-thermodynamics', [
    { d: 1, make(R) {
      let q, W; do { q = R.int(-50, 200) * 10; W = R.int(-50, 50) * 10; } while (q === 0 || W === 0);
      const dU = q + W, qt = q >= 0 ? `${f(q)} J of heat is supplied to the gas` : `the gas loses ${f(-q)} J of heat`, wt = W >= 0 ? `${f(W)} J of work is done on the gas` : `the gas does ${f(-W)} J of work on its surroundings`;
      return N(`In a process, ${qt} and ${wt}. What is the increase in internal energy of the gas? (Negative for a decrease.)`, dU, 'J',
        ['ΔU = q + W (q = heat supplied to, W = work done on, the gas)', `= (${f(q)}) + (${f(W)})`, `= ${ans(dU, 'J')}`], 'Work done BY the gas counts as negative W.');
    } },
    { d: 2, make(R) {
      const p = R.int(1, 5) * 1e5, V1 = R.step(1, 5, 0.5), V2 = +(V1 + R.step(0.5, 3, 0.5)).toFixed(1), Wby = p * (V2 - V1) * 1e-3, q = Math.ceil(Wby * R.step(1.5, 3, 0.1) / 10) * 10, dU = q - Wby;
      return N(`A gas expands at a constant pressure of ${f(p)} Pa from ${f(V1)} × 10⁻³ m³ to ${f(V2)} × 10⁻³ m³ while ${f(q)} J of heat is supplied to it. What is the increase in its internal energy?`, dU, 'J',
        [`work done on gas W = −pΔV = −${f(p)} × ${f((V2 - V1) * 1e-3)} = −${s3(Wby)} J`, `ΔU = q + W = ${f(q)} − ${s3(Wby)}`, `= ${ans(dU, 'J')}`], 'An expanding gas does work, so W (work done on it) is negative.');
    } },
    { d: 2, make(R) {
      const p = R.int(1, 4) * 1e5, V1 = R.step(2, 6, 0.5), V2 = +(V1 - R.step(0.5, 1.5, 0.5)).toFixed(1), W = p * (V1 - V2) * 1e-3, ql = Math.round(W * R.step(0.2, 1.5, 0.1) / 10) * 10, dU = W - ql;
      return N(`A gas is compressed at a constant pressure of ${f(p)} Pa from ${f(V1)} × 10⁻³ m³ to ${f(V2)} × 10⁻³ m³. During this, ${f(ql)} J of heat leaves the gas. What is the change in its internal energy?`, dU, 'J',
        [`W (on gas) = pΔV = ${f(p)} × ${f((V1 - V2) * 1e-3)} = +${s3(W)} J`, `q = −${f(ql)} J`, `ΔU = q + W = ${ans(dU, 'J')}`], 'Compression means work is done on the gas: W is positive.');
    } },
    { d: 3, make(R) {
      const W = R.int(5, 80) * 10, comp = R.r() < 0.5, q = comp ? -W : W;
      return N(`An ideal gas ${comp ? 'is compressed' : 'expands'} slowly at constant temperature, and ${f(W)} J of work is done ${comp ? 'on' : 'by'} the gas. What is the heat supplied to the gas? (Negative if heat leaves it.)`, q, 'J',
        ['Constant temperature: internal energy of an ideal gas does not change, ΔU = 0', `q = −W = −(${comp ? '+' : '−'}${f(W)})`, `= ${ans(q, 'J')}`], 'For an ideal gas U depends only on temperature.');
    } },
    { d: 3, make(R) {
      const n = R.step(0.1, 3, 0.1), dT = R.int(5, 80), cp = R.r() < 0.5, dU = 1.5 * n * Rm * dT, q = cp ? 2.5 * n * Rm * dT : dU;
      return N(`${f(n)} mol of an ideal monatomic gas is heated at constant ${cp ? 'pressure' : 'volume'}, so its temperature rises by ${f(dT)} K. How much heat is supplied? (Internal energy U = (3/2)nRT.)`, q, 'J',
        [`ΔU = (3/2)nRΔT = 1.5 × ${f(n)} × 8.31 × ${f(dT)} = ${s3(dU)} J`].concat(cp ? [`at constant pressure the gas does work pΔV = nRΔT = ${s3(n * Rm * dT)} J, so W = −${s3(n * Rm * dT)} J`, `q = ΔU − W = ${ans(q, 'J')}`] : ['constant volume: W = 0', `q = ΔU = ${ans(q, 'J')}`]),
        'At constant pressure extra heat is needed because the gas does work as it expands.');
    } },
    { d: 2, make(R) {
      const p = R.int(1, 5) * 1e5, V1 = R.int(200, 900), V2 = V1 - R.int(50, 150), W = p * (V1 - V2) * 1e-6;
      return N(`A gas in a syringe is compressed at a constant ${f(p)} Pa from ${f(V1)} cm³ to ${f(V2)} cm³. How much work is done on the gas?`, W, 'J',
        ['W = pΔV', `= ${f(p)} × ${f((V1 - V2) * 1e-6)} m³`, `= ${ans(W, 'J')}`], '1 cm³ = 10⁻⁶ m³.');
    } },
    { d: 2, make(R) {
      let W; do { W = R.int(-90, 90) * 10; } while (W === 0); const q = -W;
      return N(`A gas is taken round a complete cycle back to its starting state. The net work done ${W > 0 ? 'on' : 'by'} the gas during the cycle is ${f(Math.abs(W))} J. What is the net heat supplied to the gas during the cycle? (Negative if heat leaves it.)`, q, 'J',
        ['Back at the start, the internal energy is unchanged: ΔU = 0', `q = −W = −(${W > 0 ? '+' : '−'}${f(Math.abs(W))})`, `= ${ans(q, 'J')}`], 'Over a full cycle ΔU = 0, so net heat in equals net work out.');
    } },
    facts(1, [
      { q: 'A gas is compressed rapidly so that no heat is transferred. Which is correct (W = work done on the gas)?', a: 'W is positive and ΔU is positive: the gas warms up', x: ['W is negative and ΔU is negative: the gas cools', 'W is positive and ΔU is zero', 'q is positive and ΔU is zero'] },
      { q: 'A gas expands rapidly so that no heat is transferred. Which is correct (W = work done on the gas)?', a: 'W is negative and ΔU is negative: the gas cools', x: ['W is positive and ΔU is positive: the gas warms up', 'W is negative and ΔU is zero', 'q is negative and ΔU is zero'] },
      { q: 'A gas is heated at constant volume. Which is correct?', a: 'W = 0 and ΔU equals the heat supplied', x: ['ΔU = 0 and W equals the heat supplied', 'W is negative and ΔU is less than the heat supplied', 'W is positive and ΔU is greater than the heat supplied'] },
      { q: 'An ideal gas expands at constant temperature. Which is correct?', a: 'ΔU = 0 and the heat supplied equals the work done by the gas', x: ['ΔU is positive and no heat is supplied', 'W = 0 and ΔU equals the heat supplied', 'ΔU is negative and heat leaves the gas'] },
      { q: 'An ideal gas is compressed at constant temperature. Which is correct?', a: 'ΔU = 0 and heat leaves the gas', x: ['ΔU is positive and no heat flows', 'ΔU = 0 and heat flows into the gas', 'W is negative and heat flows in'] },
      { q: 'In the first law ΔU = q + W used in Cambridge 9702, W stands for', a: 'the work done on the system', x: ['the work done by the system', 'the weight of the gas', 'the power supplied'] }
    ], 'ΔU = q + W, where q is heat supplied to and W is work done on the gas.')
  ]);

  /* ---------- Simple harmonic motion ---------- */
  G('al-shm', [
    { d: 1, make(R) {
      const fr = R.step(0.5, 10, 0.5), x0 = R.int(1, 20), a = Math.pow(2 * PI * fr, 2) * x0 / 100;
      return N(`An object oscillates with simple harmonic motion at ${f(fr)} Hz with amplitude ${f(x0)} cm. What is its maximum acceleration?`, a, 'm/s²',
        [`ω = 2πf = ${s3(2 * PI * fr)} rad/s`, `a_max = ω²x₀ = ${s3(2 * PI * fr)}² × ${f(x0 / 100)}`, `= ${ans(a, 'm/s²')}`], 'Maximum acceleration is at maximum displacement.');
    } },
    { d: 1, make(R) {
      const m = R.int(50, 1000), k = R.int(5, 200), T = 2 * PI * Math.sqrt(m / 1000 / k);
      return N(`${AN(m)} g mass hangs from a spring of spring constant ${f(k)} N/m. What is the period of its vertical oscillations?`, T, 's',
        ['T = 2π√(m/k)', `= 2π√(${f(m / 1000)} / ${f(k)})`, `= ${ans(T, 's')}`], 'Mass in kg; the period does not depend on the amplitude.');
    } },
    { d: 1, make(R) {
      const L = R.step(0.1, 2.5, 0.05), [pl, gp] = R.pick([['on Earth', 9.81], ['on Earth', 9.81], ['on the Moon (g = 1.62 m/s²)', 1.62], ['on Mars (g = 3.71 m/s²)', 3.71]]), T = 2 * PI * Math.sqrt(L / gp);
      return N(`What is the period of a simple pendulum of length ${f(L)} m ${pl}?`, T, 's',
        [`T = 2π√(L/g)`, `= 2π√(${f(L)} / ${f(gp)})`, `= ${ans(T, 's')}`], 'The period does not depend on the mass of the bob.');
    } },
    { d: 2, make(R) {
      const T = R.step(0.2, 5, 0.1), x0 = R.int(2, 30), v = 2 * PI / T * x0 / 100;
      return N(`An object performs simple harmonic motion with period ${f(T)} s and amplitude ${f(x0)} cm. What is its maximum speed?`, v, 'm/s',
        [`ω = 2π / T = ${s3(2 * PI / T)} rad/s`, `v_max = ωx₀ = ${s3(2 * PI / T)} × ${f(x0 / 100)}`, `= ${ans(v, 'm/s')}`], 'Maximum speed is at the equilibrium position.');
    } },
    { d: 2, make(R) {
      const fr = R.step(0.5, 5, 0.5), x0 = R.int(4, 20), x = R.int(1, x0 - 1), v = 2 * PI * fr * Math.sqrt(x0 * x0 - x * x) / 100;
      return N(`A particle moves with simple harmonic motion of frequency ${f(fr)} Hz and amplitude ${f(x0)} cm. What is its speed when its displacement is ${f(x)} cm?`, v, 'm/s',
        ['v = ω√(x₀² − x²)', `= ${s3(2 * PI * fr)} × √(${f(x0 / 100)}² − ${f(x / 100)}²)`, `= ${ans(v, 'm/s')}`], 'Square both lengths before subtracting.');
    } },
    { d: 2, make(R) {
      const T = R.step(0.2, 4, 0.1), x = R.int(1, 15), a = Math.pow(2 * PI / T, 2) * x / 100;
      return N(`A body oscillates with simple harmonic motion of period ${f(T)} s. What is the magnitude of its acceleration when its displacement from equilibrium is ${f(x)} cm?`, a, 'm/s²',
        ['a = −ω²x', `ω = 2π / ${f(T)} = ${s3(2 * PI / T)} rad/s`, `|a| = ${s3(2 * PI / T)}² × ${f(x / 100)} = ${ans(a, 'm/s²')}`], 'Acceleration is proportional to displacement and directed towards equilibrium.');
    } },
    { d: 3, make(R) {
      const m = R.step(0.1, 2, 0.1), k = R.int(10, 300), x0 = R.int(1, 10), E = 0.5 * k * Math.pow(x0 / 100, 2) * 1000;
      return N(`${AN(m)} kg trolley tethered between springs oscillates with simple harmonic motion of amplitude ${f(x0)} cm. The effective spring constant is ${f(k)} N/m. What is the total energy of the oscillation, in mJ?`, E, 'mJ',
        [`ω = √(k/m) = √(${f(k)} / ${f(m)}) = ${s3(Math.sqrt(k / m))} rad/s`, `E = ½mω²x₀² = ½ × ${f(m)} × ${s3(k / m)} × ${f(x0 / 100)}²`, `= ${ans(E, 'mJ')}`], 'Total energy = maximum kinetic energy = ½mω²x₀².');
    } },
    { d: 3, make(R) {
      const m = R.step(0.1, 2, 0.1), fr = R.step(0.5, 4, 0.5), x0 = R.int(4, 15), x = R.int(1, x0 - 1), w = 2 * PI * fr, KE = 0.5 * m * w * w * (Math.pow(x0 / 100, 2) - Math.pow(x / 100, 2)), big = KE >= 1, n = big ? KE : KE * 1000, un = big ? 'J' : 'mJ';
      return N(`${AN(m)} kg mass oscillates with simple harmonic motion at ${f(fr)} Hz with amplitude ${f(x0)} cm. What is its kinetic energy when its displacement is ${f(x)} cm${big ? '' : ', in mJ'}?`, n, un,
        [`ω = 2π × ${f(fr)} = ${s3(w)} rad/s`, `Ek = ½mω²(x₀² − x²) = ½ × ${f(m)} × ${s3(w)}² × (${f(x0 / 100)}² − ${f(x / 100)}²)`, `= ${ans(n, un)}`], 'Kinetic energy is greatest at the centre and zero at the extremes.');
    } },
    { d: 3, make(R) {
      const T = R.step(0.5, 4, 0.1), x0 = R.int(2, 20); let t, x; do { t = R.step(0.1, 2 * T, 0.1); x = x0 * Math.cos(2 * PI / T * t); } while (Math.abs(x) < 0.05 * x0);
      return N(`A mass on a spring is pulled ${f(x0)} cm from equilibrium and released at t = 0. It moves with simple harmonic motion of period ${f(T)} s. What is its displacement at t = ${f(t)} s? (Positive on the side it was released from.)`, x, 'cm',
        ['x = x₀ cos ωt with ω = 2π/T (calculator in radians)', `ω = ${s3(2 * PI / T)} rad/s, ωt = ${s3(2 * PI / T * t)} rad`, `x = ${f(x0)} cos(${s3(2 * PI / T * t)}) = ${ans(x, 'cm')}`], 'Released from maximum displacement, so use cos, and radians.');
    } },
    { d: 2, make(R) {
      const m = R.int(100, 2000), T = R.step(0.3, 2.5, 0.1), k = 4 * PI * PI * m / 1000 / (T * T);
      return N(`${AN(m)} g mass on a spring oscillates with period ${f(T)} s. What is the spring constant?`, k, 'N/m',
        ['T = 2π√(m/k), so k = 4π²m / T²', `= 4π² × ${f(m / 1000)} / ${f(T)}²`, `= ${ans(k, 'N/m')}`], 'Square the period when rearranging.');
    } }
  ]);

  /* ---------- Damping & resonance ---------- */
  G('al-damping', [
    facts(1, [
      { q: 'An oscillation is lightly damped. Its amplitude', a: 'decreases gradually, while the period stays almost constant', x: ['falls to zero without any oscillation', 'stays constant', 'increases with time'] },
      { q: 'Critical damping is when', a: 'the system returns to equilibrium in the shortest time without oscillating', x: ['the system oscillates with steadily decreasing amplitude', 'the system returns very slowly without oscillating', 'the amplitude of oscillation is greatest'] },
      { q: 'Heavy damping is when', a: 'the system returns to equilibrium slowly without oscillating', x: ['the system returns to equilibrium in the shortest possible time', 'the system oscillates many times before stopping', 'there are no resistive forces'] },
      { q: 'A car\'s suspension is designed to be', a: 'critically damped, so the car settles quickly without bouncing', x: ['lightly damped, so the car bounces gently', 'undamped, so energy is not wasted', 'heavily damped, so the springs never compress'] },
      { q: 'What causes damping of an oscillation?', a: 'resistive forces that transfer energy away from the oscillator', x: ['a driving force at the natural frequency', 'an increase in the restoring force', 'the mass of the oscillator increasing'] },
      { q: 'For a lightly damped pendulum, the energy of the oscillation', a: 'decreases, and is proportional to amplitude squared', x: ['stays constant while the amplitude falls', 'decreases in proportion to the amplitude', 'increases as it slows down'] }
    ], 'Damping removes energy; critical damping returns fastest without oscillating.'),
    facts(2, [
      { q: 'Resonance occurs when', a: 'the driving frequency equals the natural frequency, giving maximum amplitude', x: ['the driving frequency is much greater than the natural frequency', 'the damping is as large as possible', 'the oscillator is left to oscillate freely'] },
      { q: 'The damping of a driven oscillator is increased. The resonance peak', a: 'becomes lower and broader, and moves to a slightly lower frequency', x: ['becomes higher and sharper', 'becomes lower but stays exactly as sharp', 'moves to a much higher frequency'] },
      { q: 'At resonance with light damping, the driven oscillator and the driver', a: 'have the same frequency, and energy transfer from the driver is greatest', x: ['have different frequencies', 'are exactly in phase with no energy transfer', 'oscillate at half the natural frequency'] },
      { q: 'Which is a useful application of resonance?', a: 'magnetic resonance imaging (MRI)', x: ['a bridge swaying in the wind', 'a car panel rattling at one engine speed', 'a wine glass shattering near a loud note'] },
      { q: 'Which is an unwanted effect of resonance?', a: 'a footbridge swaying strongly as people walk across it', x: ['tuning a radio receiver to one station', 'a microwave oven heating water molecules', 'MRI scanning of the body'] },
      { q: 'A forced oscillation always has the same frequency as', a: 'the driving force', x: ['its natural frequency', 'twice the driving frequency', 'its damping force'] }
    ], 'Forced oscillations follow the driver; amplitude peaks when the driver matches the natural frequency.'),
    { d: 2, make(R) {
      const m = R.step(0.1, 2, 0.1), k = R.int(10, 400), f0 = Math.sqrt(k / m) / (2 * PI);
      return N(`${AN(m)} kg mass on a spring of spring constant ${f(k)} N/m is driven by an oscillator of variable frequency. At what driving frequency is the amplitude greatest (assume light damping)?`, f0, 'Hz',
        ['resonance: driving frequency = natural frequency', `f₀ = (1/2π)√(k/m) = (1/2π)√(${f(k)} / ${f(m)})`, `= ${ans(f0, 'Hz')}`], 'With light damping the peak is at the natural frequency.');
    } },
    { d: 2, make(R) {
      const A0 = R.int(5, 30), r = R.pick([0.95, 0.9, 0.85, 0.8, 0.75]), n = R.int(2, 10), A = A0 * Math.pow(r, n);
      return N(`A lightly damped pendulum has amplitude ${f(A0)} cm. Each oscillation, its amplitude falls to ${f(r * 100)}% of its previous value. What is its amplitude after ${f(n)} complete oscillations?`, A, 'cm',
        [`A = A₀ × ${f(r)}ⁿ`, `= ${f(A0)} × ${f(r)}^${n}`, `= ${ans(A, 'cm')}`], 'The amplitude falls by the same fraction each cycle (exponential decay), not by the same amount.');
    } },
    { d: 3, make(R) {
      const r = R.pick([0.95, 0.9, 0.85, 0.8]), n = R.int(2, 8), E = 100 * Math.pow(r, 2 * n);
      return N(`The amplitude of a damped oscillator falls to ${f(r * 100)}% of its previous value each cycle. What percentage of its original energy remains after ${f(n)} cycles?`, E, '%',
        [`amplitude after ${f(n)} cycles = ${f(r)}^${n} = ${s3(Math.pow(r, n))} of the original`, 'energy ∝ amplitude²', `fraction = ${s3(Math.pow(r, n))}² = ${ans(E, '%')}`], 'Energy goes with amplitude squared.');
    } },
    { d: 3, make(R) {
      const fr = R.step(0.4, 2.0, 0.05), L = g / Math.pow(2 * PI * fr, 2) * 100;
      return N(`In a demonstration of resonance, a driver pendulum swings at ${f(fr)} Hz. What length, in cm, should a simple pendulum hung from the same support have to resonate most strongly?`, L, 'cm',
        ['resonance when natural frequency = driving frequency', `f = (1/2π)√(g/L), so L = g / (2πf)²`, `= 9.81 / (2π × ${f(fr)})² = ${ans(L, 'cm')}`], 'The pendulum of the same length as the driver has the same natural frequency.');
    } },
    { d: 3, make(R) {
      const m = R.int(8, 16) * 100, k = R.int(4, 15) * 1e4, d = R.step(2, 8, 0.5), f0 = Math.sqrt(k / m) / (2 * PI), v = f0 * d;
      return N(`A car of mass ${f(m)} kg rests on suspension of total stiffness ${f(k)} N/m. It drives over a road with bumps every ${f(d)} m. At what speed will the suspension resonate?`, v, 'm/s',
        [`natural frequency f₀ = (1/2π)√(${f(k)} / ${f(m)}) = ${s3(f0)} Hz`, 'bumps are met at frequency v / d', `v = f₀d = ${s3(f0)} × ${f(d)} = ${ans(v, 'm/s')}`], 'The driving frequency is the number of bumps passed each second.');
    } }
  ]);

  /* ---------- Electric fields ---------- */
  const kC = 1 / (4 * PI * e0); // 8.99 × 10⁹ N m² C⁻²
  G('al-efields', [
    { d: 1, make(R) {
      const V = R.int(1, 40) * 50, d = R.step(0.5, 10, 0.5), E = V / (d / 100);
      return N(`Two parallel plates ${f(d)} cm apart have a potential difference of ${f(V)} V between them. What is the electric field strength between them?`, E, 'V/m',
        ['E = V / d', `= ${f(V)} / ${f(d / 100)}`, `= ${ans(E, 'V/m')}`], 'The field between parallel plates is uniform; d must be in metres.');
    } },
    { d: 1, make(R) {
      const [nm, q] = R.pick([['an electron', e], ['a proton', e], ['an alpha particle', 2 * e]]), E = R.int(1, 50) * 1000, F = q * E;
      return N(`What is the size of the force on ${nm} in a uniform electric field of strength ${f(E)} V/m?`, F, 'N',
        ['F = qE', `= ${f(q)} × ${f(E)}`, `= ${ans(F, 'N')}`], 'An alpha particle carries charge +2e.');
    } },
    { d: 2, make(R) {
      const Q1 = R.int(1, 50), Q2 = R.int(1, 50), r = R.int(2, 30), F = kC * Q1 * 1e-9 * Q2 * 1e-9 / Math.pow(r / 100, 2);
      return N(`Two small charged spheres carrying ${f(Q1)} nC and ${f(Q2)} nC are ${f(r)} cm apart (centre to centre) in air. What is the size of the electric force between them?`, F, 'N',
        ['F = Q₁Q₂ / (4πε₀r²)', `= ${f(Q1 * 1e-9)} × ${f(Q2 * 1e-9)} / (4π × 8.85 × 10⁻¹² × ${f(r / 100)}²)`, `= ${ans(F, 'N')}`], 'Inverse square law: halve the distance and the force is four times larger.');
    } },
    { d: 2, make(R) {
      const Q = R.int(1, 99), r = R.int(2, 50), E = kC * Q * 1e-9 / Math.pow(r / 100, 2);
      return N(`What is the electric field strength ${f(r)} cm from a point charge of +${f(Q)} nC?`, E, 'N/C',
        ['E = Q / (4πε₀r²)', `= ${f(Q * 1e-9)} / (4π × 8.85 × 10⁻¹² × ${f(r / 100)}²)`, `= ${ans(E, 'N/C')}`], 'Square the distance.');
    } },
    { d: 2, make(R) {
      const Q = R.int(1, 99), r = R.int(2, 50), sph = R.r() < 0.5, V = kC * Q * 1e-9 / (r / 100);
      return N(sph ? `An isolated metal sphere of radius ${f(r)} cm carries a charge of +${f(Q)} nC. What is the potential at its surface?` : `What is the electric potential ${f(r)} cm from a point charge of +${f(Q)} nC?`, V, 'V',
        ['V = Q / (4πε₀r)', `= ${f(Q * 1e-9)} / (4π × 8.85 × 10⁻¹² × ${f(r / 100)})`, `= ${ans(V, 'V')}`], 'Potential goes with 1/r, field strength with 1/r².');
    } },
    { d: 3, make(R) {
      const V = R.int(1, 50) * 100, v = Math.sqrt(2 * e * V / me) / 1000;
      return N(`An electron, initially at rest, is accelerated through a potential difference of ${f(V)} V. What is its final speed, in km/s? (Ignore relativistic effects.)`, v, 'km/s',
        ['eV = ½mv²', `v = √(2 × 1.60 × 10⁻¹⁹ × ${f(V)} / 9.11 × 10⁻³¹)`, `= ${s3(v * 1000)} m/s = ${ans(v, 'km/s')}`], 'The work done by the field, eV, becomes kinetic energy.');
    } },
    { d: 3, make(R) {
      let v, V, d, L, E, a, t, y;
      do { v = R.step(1, 5, 0.1) * 1e7; V = R.int(5, 40) * 10; d = R.step(1, 4, 0.5); L = R.step(3, 8, 0.5); E = V / (d / 100); a = e * E / me; t = L / 100 / v; y = 0.5 * a * t * t * 1000; } while (y > 4 * d || y < 0.2);
      return N(`An electron enters the uniform field between two parallel plates at ${f(v)} m/s, moving parallel to the plates. The plates are ${f(L)} cm long, ${f(d)} cm apart, with a pd of ${f(V)} V between them. How far, in mm, is it deflected sideways by the time it leaves the plates?`, y, 'mm',
        [`E = ${f(V)} / ${f(d / 100)} = ${s3(E)} V/m; a = eE / m = ${s3(a)} m/s²`, `time between plates t = ${f(L / 100)} / ${f(v)} = ${s3(t)} s`, `y = ½at² = ${s3(y / 1000)} m = ${ans(y, 'mm')}`], 'Like a projectile: constant speed along the plates, uniform acceleration across them.');
    } },
    { d: 3, make(R) {
      const n = R.int(1, 8), V = R.int(10, 80) * 10, d = R.step(5, 15, 0.5), m = p3(n * e * V / (g * d / 1000));
      return N(`An oil drop of mass ${f(m)} kg is held stationary between horizontal plates ${f(d)} mm apart with a pd of ${f(V)} V across them. How many excess electrons does the drop carry?`, n, '',
        ['electric force = weight: qV/d = mg', `q = mgd / V = ${f(m)} × 9.81 × ${f(d / 1000)} / ${f(V)} = ${s3(m * g * d / 1000 / V)} C`, `number = q / e = ${s3(m * g * d / 1000 / V / e)}, so ${n} electrons`], 'The charge must be a whole number of electron charges.');
    } },
    { d: 3, make(R) {
      const Q = R.int(5, 99), q = R.int(1, 20), r1 = R.int(10, 50), r2 = R.int(2, r1 - 2), W = kC * Q * 1e-9 * q * 1e-9 * (1 / (r2 / 100) - 1 / (r1 / 100)) * 1e6;
      return N(`A small charge of +${f(q)} nC is moved from ${f(r1)} cm to ${f(r2)} cm from a fixed point charge of +${f(Q)} nC. How much work must be done, in μJ?`, W, 'μJ',
        ['W = qΔV = q × Q/(4πε₀) × (1/r₂ − 1/r₁)', `= ${f(q * 1e-9)} × ${s3(kC * Q * 1e-9)} × (1/${f(r2 / 100)} − 1/${f(r1 / 100)})`, `= ${s3(W * 1e-6)} J = ${ans(W, 'μJ')}`], 'Work is needed to push a like charge closer: it gains potential energy.');
    } }
  ]);

  /* ---------- Capacitors ---------- */
  G('al-capacitors', [
    { d: 1, make(R) {
      const C = R.pick([1, 2.2, 4.7, 10, 22, 47, 100, 220, 470]), V = R.pick([1.5, 3, 5, 6, 9, 12, 15, 25]), Q = C * V, ask = R.r() < 0.5;
      return ask ? N(`${AN(C)} μF capacitor is charged to ${f(V)} V. What charge is stored, in μC?`, Q, 'μC', ['Q = CV', `= ${f(C)} μF × ${f(V)} V`, `= ${ans(Q, 'μC')}`], 'Charge stored is proportional to the pd.')
        : N(`A capacitor stores ${f(Q)} μC when the pd across it is ${f(V)} V. What is its capacitance, in μF?`, C, 'μF', ['C = Q / V', `= ${f(Q)} / ${f(V)}`, `= ${ans(C, 'μF')}`], 'Capacitance is charge stored per unit pd.');
    } },
    { d: 1, make(R) {
      const C = R.pick([10, 22, 47, 100, 220, 470, 1000, 2200]), V = R.pick([3, 5, 6, 9, 12, 15, 25]), W = 0.5 * C * 1e-6 * V * V * 1000;
      return N(`How much energy, in mJ, is stored in ${aN(C)} μF capacitor charged to ${f(V)} V?`, W, 'mJ',
        ['W = ½CV²', `= ½ × ${f(C * 1e-6)} × ${f(V)}²`, `= ${s3(W / 1000)} J = ${ans(W, 'mJ')}`], 'Energy is half QV because the pd rises from zero as charge is added.');
    } },
    { d: 2, make(R) {
      const C1 = R.pick([1, 2, 3, 4, 5, 6, 10, 20, 47]), C2 = R.pick([1, 2, 3, 4, 5, 6, 10, 15, 22]), C = 1 / (1 / C1 + 1 / C2);
      return N(`Capacitors of ${f(C1)} μF and ${f(C2)} μF are connected in series. What is their combined capacitance, in μF?`, C, 'μF',
        ['1/C = 1/C₁ + 1/C₂', `= 1/${f(C1)} + 1/${f(C2)}`, `C = ${ans(C, 'μF')}`], 'In series the combined capacitance is less than the smallest one (opposite to resistors).');
    } },
    { d: 2, make(R) {
      const C1 = R.int(1, 10), C2 = R.int(1, 10), C3 = R.int(1, 20), p = C1 + C2, C = p * C3 / (p + C3);
      return N(`Capacitors of ${f(C1)} μF and ${f(C2)} μF are connected in parallel, and this pair is in series with ${aN(C3)} μF capacitor. What is the total capacitance, in μF?`, C, 'μF',
        [`parallel: ${f(C1)} + ${f(C2)} = ${f(p)} μF`, `series: 1/C = 1/${f(p)} + 1/${f(C3)}`, `C = ${ans(C, 'μF')}`], 'Capacitances add in parallel.');
    } },
    { d: 2, make(R) {
      const Rk = R.pick([1, 2.2, 4.7, 10, 22, 47, 100, 220]), C = R.pick([10, 22, 47, 100, 220, 470, 1000]), tau = Rk * 1e3 * C * 1e-6;
      return N(`${AN(C)} μF capacitor discharges through ${aN(Rk)} kΩ resistor. What is the time constant?`, tau, 's',
        ['τ = RC', `= ${f(Rk * 1e3)} × ${f(C * 1e-6)}`, `= ${ans(tau, 's')}`], 'kΩ × μF gives milliseconds: convert both to base units.');
    } },
    { d: 3, make(R) {
      const C = R.pick([47, 100, 220, 470, 1000]), Rk = R.pick([10, 22, 47, 100]), V0 = R.pick([6, 9, 12, 15]), tau = C * 1e-6 * Rk * 1e3, t = +(tau * R.step(0.2, 2.5, 0.1)).toPrecision(2), V = V0 * Math.exp(-t / tau);
      return N(`${AN(C)} μF capacitor charged to ${f(V0)} V discharges through ${aN(Rk)} kΩ resistor. What is the pd across it after ${f(t)} s?`, V, 'V',
        [`τ = RC = ${s3(tau)} s`, `V = V₀e^(−t/RC) = ${f(V0)} × e^(−${f(t)}/${s3(tau)})`, `= ${ans(V, 'V')}`], 'Discharge is exponential: the same fraction is lost in each equal time interval.');
    } },
    { d: 3, make(R) {
      const C = R.pick([47, 100, 220, 470, 1000]), Rk = R.pick([10, 22, 47, 100]), fr = R.pick([0.5, 0.25, 0.1, 0.2, 0.37, 0.75]), tau = C * 1e-6 * Rk * 1e3, t = tau * Math.log(1 / fr);
      const qty = R.pick(['charge', 'pd']);
      return N(`${AN(C)} μF capacitor discharges through ${aN(Rk)} kΩ resistor. How long does it take for the ${qty} to fall to ${f(fr * 100)}% of its initial value?`, t, 's',
        [`τ = RC = ${s3(tau)} s`, `${f(fr)} = e^(−t/τ), so t = τ ln(1/${f(fr)})`, `= ${ans(t, 's')}`], 'Take natural logs to undo the exponential.');
    } },
    { d: 3, make(R) {
      const C = R.pick([100, 220, 470, 1000, 2200, 4700]), V1 = R.pick([9, 12, 15, 20, 25]), V2 = R.int(1, V1 - 2), W = 0.5 * C * 1e-6 * (V1 * V1 - V2 * V2) * 1000;
      return N(`${AN(C)} μF capacitor partly discharges from ${f(V1)} V to ${f(V2)} V. How much energy, in mJ, does it release?`, W, 'mJ',
        ['ΔW = ½C(V₁² − V₂²)', `= ½ × ${f(C * 1e-6)} × (${f(V1)}² − ${f(V2)}²)`, `= ${ans(W, 'mJ')}`], 'Subtract the energies, not the voltages: ½C(V₁ − V₂)² is wrong.');
    } },
    { d: 2, make(R) {
      const r = R.pick([R.int(1, 50) / 100, R.int(1, 30) / 10]), C = 4 * PI * e0 * r * 1e12;
      return N(`What is the capacitance, in pF, of an isolated conducting sphere of radius ${r >= 1 ? f(r) + ' m' : f(r * 100) + ' cm'}?`, C, 'pF',
        ['C = 4πε₀r', `= 4π × 8.85 × 10⁻¹² × ${f(r)}`, `= ${s3(C * 1e-12)} F = ${ans(C, 'pF')}`], 'Use the radius in metres; 1 pF = 10⁻¹² F.');
    } },
    { d: 3, make(R) {
      const C1 = R.pick([1, 2, 4, 5, 10, 20]), C2 = R.pick([2, 3, 6, 8, 15, 30]), V = R.pick([6, 9, 12, 24]), Ct = C1 * C2 / (C1 + C2), Q = Ct * V, V1 = Q / C1;
      return N(`${AN(C1)} μF and ${aN(C2)} μF capacitor are connected in series across ${aN(V)} V supply. What is the pd across the ${f(C1)} μF capacitor?`, V1, 'V',
        [`C_total = ${s3(Ct)} μF; charge on each Q = ${s3(Ct)} × ${f(V)} = ${s3(Q)} μC`, `V₁ = Q / C₁ = ${s3(Q)} / ${f(C1)}`, `= ${ans(V1, 'V')}`], 'In series each capacitor holds the same charge; the smaller capacitor takes the larger pd.');
    } }
  ]);

  /* ---------- Magnetic fields ---------- */
  G('al-bfields', [
    { d: 1, make(R) {
      const B = R.int(10, 500), I = R.step(0.5, 10, 0.5), L = R.int(2, 50), F = B / 1000 * I * L / 100;
      return N(`A wire carrying ${f(I)} A has ${f(L)} cm of its length at right angles to a uniform magnetic field of ${f(B)} mT. What force acts on it?`, F, 'N',
        ['F = BIL', `= ${f(B / 1000)} × ${f(I)} × ${f(L / 100)}`, `= ${ans(F, 'N')}`], 'Only the length inside the field counts; mT and cm must be converted.');
    } },
    { d: 2, make(R) {
      const B = R.step(0.05, 1, 0.05), I = R.step(0.5, 10, 0.5), L = R.int(5, 50), th = R.pick([20, 30, 40, 45, 50, 60, 70]), F = B * I * L / 100 * sin(th);
      return N(`A straight wire ${f(L)} cm long carries ${f(I)} A at ${f(th)}° to a uniform ${f(B)} T magnetic field. What is the force on the wire?`, F, 'N',
        ['F = BIL sin θ', `= ${f(B)} × ${f(I)} × ${f(L / 100)} × sin ${f(th)}°`, `= ${ans(F, 'N')}`], 'Only the component of the current perpendicular to B feels a force.');
    } },
    { d: 2, make(R) {
      const [nm, q] = R.pick([['An electron', e], ['A proton', e], ['An alpha particle', 2 * e]]), v = R.step(1, 9, 0.5) * Math.pow(10, R.int(5, 6)), B = R.step(0.01, 0.5, 0.01), F = B * q * v;
      return N(`${nm} moves at ${f(v)} m/s at right angles to a magnetic field of ${f(B)} T. What is the size of the magnetic force on it?`, F, 'N',
        ['F = BQv', `= ${f(B)} × ${f(q)} × ${f(v)}`, `= ${ans(F, 'N')}`], 'The force is perpendicular to the velocity, so it changes direction, not speed.');
    } },
    { d: 2, make(R) {
      const el = R.r() < 0.5, [m, q, nm] = el ? [me, e, 'An electron'] : [mp, e, 'A proton'], v = el ? R.step(1, 9, 0.5) * 1e6 : R.step(1, 9, 0.5) * 1e5, B = el ? R.int(1, 20) / 1000 : R.step(0.05, 0.5, 0.05), r = m * v / (B * q) * 100;
      return N(`${nm} moves at ${f(v)} m/s at right angles to a uniform magnetic field of ${el ? f(B * 1000) + ' mT' : f(B) + ' T'}. What is the radius of its circular path, in cm?`, r, 'cm',
        ['BQv = mv²/r, so r = mv / (BQ)', `= ${f(m)} × ${f(v)} / (${f(B)} × 1.60 × 10⁻¹⁹)`, `= ${s3(r / 100)} m = ${ans(r, 'cm')}`], 'The magnetic force provides the centripetal force.');
    } },
    { d: 3, make(R) {
      const semi = R.r() < 0.5, B = R.step(0.1, 1, 0.05), I = semi ? R.int(5, 50) / 1000 : R.int(1, 10), n = semi ? R.pick([1, 2, 5]) * 1e23 : 8.5e28, t = semi ? R.step(0.2, 1, 0.1) : R.step(0.05, 0.2, 0.05), V = B * I / (n * t / 1000 * e), Vu = semi ? V * 1000 : V * 1e6;
      return N(`A ${semi ? 'semiconductor slice' : 'copper strip'} ${f(t)} mm thick carries a current of ${semi ? f(I * 1000) + ' mA' : f(I) + ' A'} at right angles to ${aN(B)} T magnetic field. It has ${f(n)} charge carriers per m³. What is the Hall voltage, in ${semi ? 'mV' : 'μV'}?`, Vu, semi ? 'mV' : 'μV',
        ['V_H = BI / (ntq)', `= ${f(B)} × ${f(I)} / (${f(n)} × ${f(t / 1000)} × 1.60 × 10⁻¹⁹)`, `= ${s3(V)} V = ${ans(Vu, semi ? 'mV' : 'μV')}`], 'Fewer charge carriers (semiconductors) give a much larger Hall voltage.');
    } },
    { d: 3, make(R) {
      const v = R.step(1, 9, 0.5) * 1e6, B = R.int(1, 20) / 1000, d = R.step(0.5, 3, 0.5), V = v * B * d / 100;
      return N(`Electrons travelling at ${f(v)} m/s pass undeflected between two parallel plates ${f(d)} cm apart, where there is a uniform magnetic field of ${f(B * 1000)} mT at right angles to both the beam and the electric field. What pd is there between the plates?`, V, 'V',
        ['Undeflected: eE = Bev, so E = Bv', `E = ${f(B)} × ${f(v)} = ${s3(B * v)} V/m`, `V = Ed = ${s3(B * v)} × ${f(d / 100)} = ${ans(V, 'V')}`], 'The selected speed v = E/B does not depend on the charge or mass.');
    } },
    { d: 3, make(R) {
      const [nm, m, q] = R.pick([['a proton', mp, e], ['an alpha particle (mass 6.64 × 10⁻²⁷ kg)', 6.64e-27, 2 * e], ['a deuteron (mass 3.34 × 10⁻²⁷ kg)', 3.34e-27, e]]), B = R.step(0.5, 2, 0.1), fr = B * q / (2 * PI * m) / 1e6;
      return N(`In a uniform magnetic field of ${f(B)} T, ${nm} moves in a circle. How many complete circles does it make per second, in MHz?`, fr, 'MHz',
        ['r = mv/(BQ), so the time for one circle T = 2πr/v = 2πm/(BQ)', `f = BQ / (2πm) = ${f(B)} × ${f(q)} / (2π × ${f(m)})`, `= ${ans(fr, 'MHz')}`], 'The period of circular motion does not depend on the speed.');
    } },
    { d: 3, make(R) {
      const el = R.r() < 0.5, [m, nm] = el ? [me, 'An electron'] : [mp, 'A proton'], V = el ? R.int(1, 20) * 100 : R.int(1, 20) * 1000, B = el ? R.int(2, 20) / 1000 : R.step(0.1, 1, 0.1), v = Math.sqrt(2 * e * V / m), r = m * v / (B * e) * 100;
      return N(`${nm}, initially at rest, is accelerated through ${f(V)} V and then enters a uniform magnetic field of ${el ? f(B * 1000) + ' mT' : f(B) + ' T'} at right angles to the field. What is the radius of its path, in cm?`, r, 'cm',
        [`eV = ½mv², so v = ${s3(v)} m/s`, `r = mv / (Be) = ${f(m)} × ${s3(v)} / (${f(B)} × 1.60 × 10⁻¹⁹)`, `= ${ans(r, 'cm')}`], 'Find the speed from the accelerating pd first.');
    } },
    facts(1, [
      { q: 'A charged particle moves at right angles to a uniform magnetic field. Its speed', a: 'stays constant, because the force is always perpendicular to its velocity', x: ['increases, because the force does work on it', 'decreases, because the force opposes the motion', 'increases then decreases each circle'] },
      { q: 'A current-carrying wire lies parallel to a magnetic field. The force on it is', a: 'zero', x: ['BIL', 'BIL/2', 'greatest'] },
      { q: 'The tesla is defined using', a: 'the force per unit current per unit length on a wire at right angles to the field', x: ['the force per unit charge on a stationary charge', 'the flux per unit length', 'the energy per unit current'] },
      { q: 'Two parallel wires carry currents in the same direction. They', a: 'attract each other', x: ['repel each other', 'exert no force on each other', 'twist at right angles'] },
      { q: 'The Hall voltage across a slice is larger in a semiconductor than in a metal mainly because the semiconductor has', a: 'far fewer charge carriers per unit volume', x: ['far more charge carriers per unit volume', 'a larger thickness', 'carriers with a larger charge'] },
      { q: 'A charged particle enters a uniform magnetic field at right angles. If its speed is doubled, the radius of its path', a: 'doubles', x: ['halves', 'stays the same', 'is multiplied by four'] }
    ], 'Magnetic forces act at right angles to motion: F = BQv and F = BIL.')
  ]);

  /* ---------- Electromagnetic induction ---------- */
  G('al-induction', [
    { d: 1, make(R) {
      const B = R.step(0.05, 0.8, 0.05), A = R.int(4, 100), Phi = B * A * 1e-4 * 1000;
      return N(`A uniform magnetic field of ${f(B)} T passes at right angles through a loop of area ${f(A)} cm². What is the magnetic flux through the loop, in mWb?`, Phi, 'mWb',
        ['Φ = BA', `= ${f(B)} × ${f(A * 1e-4)}`, `= ${s3(Phi / 1000)} Wb = ${ans(Phi, 'mWb')}`], '1 cm² = 10⁻⁴ m².');
    } },
    { d: 1, make(R) {
      const Nn = R.int(1, 20) * 50, B = R.step(0.01, 0.2, 0.01), A = R.int(2, 30), L = Nn * B * A * 1e-4;
      return N(`A coil of ${f(Nn)} turns, each of area ${f(A)} cm², sits with its plane at right angles to ${aN(B)} T field. What is the magnetic flux linkage?`, L, 'Wb',
        ['flux linkage = NΦ = NBA', `= ${f(Nn)} × ${f(B)} × ${f(A * 1e-4)}`, `= ${ans(L, 'Wb')}`], 'Flux linkage multiplies the flux through one turn by the number of turns.');
    } },
    { d: 2, make(R) {
      const Nn = R.int(1, 20) * 50, A = R.int(2, 40), B1 = R.step(0, 0.3, 0.05), B2 = +(B1 + R.step(0.05, 0.5, 0.05)).toFixed(2), t = R.step(0.02, 0.5, 0.02), up = R.r() < 0.5;
      const [Ba, Bb] = up ? [B1, B2] : [B2, B1], E = Nn * (B2 - B1) * A * 1e-4 / t, big = E >= 1, n = big ? E : E * 1000, un = big ? 'V' : 'mV';
      return N(`The magnetic field through ${aN(Nn)}-turn coil of area ${f(A)} cm² changes uniformly from ${f(Ba)} T to ${f(Bb)} T in ${f(t)} s. The field is at right angles to the coil. What is the size of the induced e.m.f.${big ? '' : ', in mV'}?`, n, un,
        ['ε = N ΔΦ / Δt = N A ΔB / Δt', `= ${f(Nn)} × ${f(A * 1e-4)} × ${f(+(B2 - B1).toFixed(2))} / ${f(t)}`, `= ${ans(n, un)}`], 'The e.m.f. depends on the rate of change of flux linkage.');
    } },
    { d: 2, make(R) {
      const plane = R.r() < 0.5;
      if (plane) { const L = R.int(30, 70), v = R.int(180, 260), B = R.step(2, 6, 0.5) * 1e-5, E = B * L * v * 1000; return N(`An aircraft with wingspan ${f(L)} m flies horizontally at ${f(v)} m/s where the vertical component of the Earth's magnetic field is ${f(B)} T. What e.m.f., in mV, is induced between its wing tips?`, E, 'mV', ['ε = BLv (the wings cut the vertical field)', `= ${f(B)} × ${f(L)} × ${f(v)}`, `= ${ans(E, 'mV')}`], 'Only the field component the conductor cuts through counts.'); }
      const B = R.step(0.1, 1, 0.1), L = R.int(5, 50), v = R.step(0.5, 5, 0.5), E = B * L / 100 * v * 1000;
      return N(`A metal rod ${f(L)} cm long moves at ${f(v)} m/s at right angles to ${aN(B)} T magnetic field, cutting through it. What e.m.f. is induced across its ends, in mV?`, E, 'mV',
        ['ε = rate of flux cut = BLv', `= ${f(B)} × ${f(L / 100)} × ${f(v)}`, `= ${ans(E, 'mV')}`], 'In one second the rod sweeps an area Lv, so flux cut per second is BLv.');
    } },
    { d: 3, make(R) {
      const Nn = R.int(1, 10) * 100, A = R.int(5, 50), B = R.step(0.05, 0.5, 0.05), t = R.step(0.05, 0.5, 0.05), E = Nn * B * A * 1e-4 / t;
      return N(`A coil of ${f(Nn)} turns and area ${f(A)} cm² starts with its plane at right angles to ${aN(B)} T field. It is turned through 90° in ${f(t)} s, so that its plane is parallel to the field. What is the average e.m.f. induced?`, E, 'V',
        [`flux linkage changes from NBA = ${s3(Nn * B * A * 1e-4)} Wb to 0`, `average ε = ${s3(Nn * B * A * 1e-4)} / ${f(t)}`, `= ${ans(E, 'V')}`], 'With the plane parallel to the field, no flux passes through the coil.');
    } },
    { d: 3, make(R) {
      const Nn = R.int(1, 10) * 50, A = R.int(5, 40), B = R.step(0.05, 0.5, 0.05), t = R.step(0.1, 1, 0.1), Rr = R.int(2, 50), E = Nn * B * A * 1e-4 / t, I = E / Rr * 1000;
      return N(`${AN(Nn)}-turn coil of area ${f(A)} cm² and total circuit resistance ${f(Rr)} Ω is pulled out of ${aN(B)} T field (at right angles to the coil) in ${f(t)} s. What average current is induced, in mA?`, I, 'mA',
        [`ε = NBA / t = ${f(Nn)} × ${f(B)} × ${f(A * 1e-4)} / ${f(t)} = ${s3(E)} V`, `I = ε / R = ${s3(E)} / ${f(Rr)}`, `= ${ans(I, 'mA')}`], 'Find the e.m.f. from Faraday\'s law, then use I = ε/R.');
    } },
    { d: 2, make(R) {
      const Nn = R.int(1, 10) * 100, A = R.int(5, 50), B = R.step(0.02, 0.4, 0.02), th = R.pick([20, 30, 40, 45, 50, 60, 70]), L = Nn * B * A * 1e-4 * cos(th);
      return N(`A coil of ${f(Nn)} turns and area ${f(A)} cm² is in a uniform ${f(B)} T field. The normal to the coil makes ${f(th)}° with the field. What is the flux linkage?`, L, 'Wb',
        ['NΦ = NBA cos θ (θ between field and normal)', `= ${f(Nn)} × ${f(B)} × ${f(A * 1e-4)} × cos ${f(th)}°`, `= ${ans(L, 'Wb')}`], 'Use the component of the field along the normal to the coil.');
    } },
    facts(1, [
      { q: 'Lenz\'s law states that the direction of an induced e.m.f. is such that', a: 'it tends to oppose the change that produces it', x: ['it adds to the change that produces it', 'it is always clockwise', 'it is parallel to the magnetic field'] },
      { q: 'Faraday\'s law states that the induced e.m.f. is proportional to', a: 'the rate of change of magnetic flux linkage', x: ['the magnetic flux linkage', 'the magnetic flux density only', 'the resistance of the coil'] },
      { q: 'A magnet is pushed into a coil connected to a meter. Which change would NOT increase the induced e.m.f.?', a: 'using a coil of thicker wire with the same number of turns', x: ['pushing the magnet in faster', 'using a stronger magnet', 'using a coil with more turns'] },
      { q: 'A magnet is dropped through a copper tube. It falls more slowly than through a plastic tube because', a: 'induced currents in the copper produce a field that opposes its motion', x: ['copper is magnetic and attracts the magnet', 'air resistance is greater in copper tubes', 'the copper tube has more friction'] },
      { q: 'The unit of magnetic flux, the weber, is equal to', a: 'T m²', x: ['T m⁻²', 'T m', 'T A m'] },
      { q: 'Lenz\'s law is a consequence of the conservation of', a: 'energy', x: ['charge', 'momentum', 'mass'] }
    ], 'Faraday: e.m.f. = rate of change of flux linkage; Lenz: it opposes the change.')
  ]);

  /* ---------- Alternating currents ---------- */
  G('al-ac', [
    { d: 1, make(R) {
      const toR = R.r() < 0.5, V0 = R.int(5, 400), Vr = R.pick([6, 12, 110, 120, 230, 240]);
      return toR ? N(`An alternating pd has peak value ${f(V0)} V. What is its root-mean-square value?`, V0 / Math.SQRT2, 'V', ['V_rms = V₀ / √2', `= ${f(V0)} / √2`, `= ${ans(V0 / Math.SQRT2, 'V')}`], 'For a sinusoidal supply, rms = peak ÷ √2.')
        : N(`A sinusoidal mains supply has an r.m.s. voltage of ${f(Vr)} V. What is its peak voltage?`, Vr * Math.SQRT2, 'V', ['V₀ = √2 × V_rms', `= √2 × ${f(Vr)}`, `= ${ans(Vr * Math.SQRT2, 'V')}`], 'Mains voltage is quoted as an r.m.s. value; the peak is larger.');
    } },
    { d: 1, make(R) {
      const I0 = R.step(0.1, 10, 0.1), Ir = I0 / Math.SQRT2;
      return N(`A sinusoidal alternating current has a peak value of ${f(I0)} A. What is its r.m.s. value?`, Ir, 'A', ['I_rms = I₀ / √2', `= ${f(I0)} / √2`, `= ${ans(Ir, 'A')}`], 'The r.m.s. current gives the same heating as that steady current.');
    } },
    { d: 2, make(R) {
      const V0 = R.int(5, 350), Rr = R.int(5, 500), P = V0 * V0 / (2 * Rr);
      return N(`A sinusoidal pd of peak value ${f(V0)} V is applied across ${aN(Rr)} Ω resistor. What is the mean power dissipated?`, P, 'W',
        ['mean P = V_rms² / R = V₀² / (2R)', `= ${f(V0)}² / (2 × ${f(Rr)})`, `= ${ans(P, 'W')}`], 'Mean power is half the peak power.');
    } },
    { d: 2, make(R) {
      const w = R.pick([R.int(50, 1000), 314, 377, 100 * PI]), V0 = R.int(5, 340), askT = R.r() < 0.5, fr = w / (2 * PI), wt = Math.abs(w - 100 * PI) < 1e-9 ? '100π' : f(w);
      return N(`An alternating pd is given by V = ${f(V0)} sin(${wt}t), with V in volts and t in seconds. What is its ${askT ? 'period, in ms' : 'frequency'}?`, askT ? 1000 / fr : fr, askT ? 'ms' : 'Hz',
        ['ω = 2πf', `f = ${wt} / 2π = ${s3(fr)} Hz`].concat(askT ? [`T = 1/f = ${ans(1000 / fr, 'ms')}`] : []), 'The number in front of t is ω = 2πf, not f.');
    } },
    { d: 3, make(R) {
      const P = R.int(5, 3000), Rr = R.int(5, 200), I0 = Math.sqrt(2 * P / Rr);
      return N(`An alternating current dissipates a mean power of ${f(P)} W in ${aN(Rr)} Ω resistor. What is the peak current?`, I0, 'A',
        [`P = I_rms²R, so I_rms = √(${f(P)} / ${f(Rr)}) = ${s3(Math.sqrt(P / Rr))} A`, 'I₀ = √2 × I_rms', `= ${ans(I0, 'A')}`], 'Mean power uses the r.m.s. current; then convert to the peak.');
    } },
    { d: 3, make(R) {
      const V0 = R.int(5, 340), fr = R.pick([50, 60, 100, 200]), t = R.int(1, 9) / 1000 * (50 / fr), V = V0 * Math.sin(2 * PI * fr * t);
      return N(`${AN(fr)} Hz supply gives V = V₀ sin(2πft) with V₀ = ${f(V0)} V. What is the pd at t = ${f(t * 1000)} ms?`, V, 'V',
        [`2πft = 2π × ${f(fr)} × ${f(t)} = ${s3(2 * PI * fr * t)} rad`, `V = ${f(V0)} sin(${s3(2 * PI * fr * t)})`, `= ${ans(V, 'V')}`], 'Use radians on the calculator.');
    } },
    { d: 3, make(R) {
      const V0 = R.int(10, 340), fr = R.pick([50, 60]), Vx = Math.round(V0 * R.step(0.2, 0.9, 0.1)), t = Math.asin(Vx / V0) / (2 * PI * fr) * 1000;
      return N(`${AN(fr)} Hz alternating pd V = V₀ sin(2πft) has V₀ = ${f(V0)} V. How long after t = 0 does V first reach ${f(Vx)} V, in ms?`, t, 'ms',
        [`sin(2πft) = ${f(Vx)} / ${f(V0)} = ${s3(Vx / V0)}`, `2πft = ${s3(Math.asin(Vx / V0))} rad`, `t = ${s3(Math.asin(Vx / V0))} / (2π × ${f(fr)}) = ${ans(t, 'ms')}`], 'Take the inverse sine in radians, then divide by ω.');
    } },
    facts(1, [
      { q: 'Half-wave rectification of an alternating pd can be done with', a: 'a single diode', x: ['four diodes in a bridge', 'a capacitor alone', 'a resistor and a capacitor'] },
      { q: 'Full-wave rectification is usually done with', a: 'four diodes arranged in a bridge', x: ['a single diode', 'two capacitors in series', 'a single resistor'] },
      { q: 'A capacitor is connected across the output of a rectifier in order to', a: 'smooth the output by reducing the ripple', x: ['increase the peak output pd', 'convert d.c. back to a.c.', 'double the output frequency'] },
      { q: 'Which change reduces the ripple of a smoothed rectified output?', a: 'using a larger smoothing capacitor', x: ['using a smaller smoothing capacitor', 'using a smaller load resistor', 'removing one diode from the bridge'] },
      { q: 'The r.m.s. value of an alternating current is', a: 'the steady direct current that dissipates the same mean power in a resistor', x: ['the average value of the current over one cycle', 'the peak value of the current', 'half the peak-to-peak value'] },
      { q: 'For a sinusoidal alternating current, the mean power in a resistor is', a: 'half the peak power', x: ['equal to the peak power', 'zero, because the current averages to zero', 'one quarter of the peak power'] }
    ], 'Rectification uses diodes; a capacitor smooths; r.m.s. values give the same heating as d.c.')
  ]);

  /* ---------- Photons & wave-particle duality ---------- */
  G('al-photons', [
    { d: 1, make(R) {
      const fr = R.step(1, 9.9, 0.1) * Math.pow(10, R.int(14, 18)), E = h * fr;
      return N(`What is the energy of a photon of frequency ${f(fr)} Hz?`, E, 'J', ['E = hf', `= 6.63 × 10⁻³⁴ × ${f(fr)}`, `= ${ans(E, 'J')}`], 'Photon energy is proportional to frequency.');
    } },
    { d: 1, make(R) {
      const [nm, lam] = R.pick([['red', R.int(620, 700)], ['green', R.int(500, 560)], ['blue', R.int(450, 490)], ['ultraviolet', R.int(100, 380)], ['violet', R.int(400, 440)]]), E = h * c / (lam * 1e-9) / e;
      return N(`What is the energy, in eV, of a photon of ${nm} light of wavelength ${f(lam)} nm?`, E, 'eV',
        ['E = hc / λ', `= 6.63 × 10⁻³⁴ × 3.00 × 10⁸ / ${f(lam * 1e-9)} = ${s3(E * e)} J`, `÷ 1.60 × 10⁻¹⁹ = ${ans(E, 'eV')}`], 'Shorter wavelength means more energetic photons; 1 eV = 1.60 × 10⁻¹⁹ J.');
    } },
    { d: 2, make(R) {
      const lam = R.pick([R.int(400, 700), R.int(10, 300), R.step(0.1, 5, 0.1)]), p = h / (lam * 1e-9);
      return N(`What is the momentum of a photon of wavelength ${f(lam)} nm?`, p, 'kg m/s', ['p = h / λ', `= 6.63 × 10⁻³⁴ / ${f(lam * 1e-9)}`, `= ${ans(p, 'kg m/s')}`], 'Photons have no mass but do carry momentum, p = h/λ = E/c.');
    } },
    { d: 2, make(R) {
      const v = R.step(1, 9.9, 0.1) * 1e6, lam = h / (me * v) * 1e9;
      return N(`What is the de Broglie wavelength, in nm, of an electron moving at ${f(v)} m/s?`, lam, 'nm', ['λ = h / p = h / (mv)', `= 6.63 × 10⁻³⁴ / (9.11 × 10⁻³¹ × ${f(v)})`, `= ${s3(lam * 1e-9)} m = ${ans(lam, 'nm')}`], 'A faster electron has a shorter de Broglie wavelength.');
    } },
    { d: 3, make(R) {
      const V = R.int(1, 100) * 100, p = Math.sqrt(2 * me * e * V), lam = h / p * 1e12;
      return N(`An electron is accelerated from rest through ${f(V)} V. What is its de Broglie wavelength, in pm?`, lam, 'pm',
        [`kinetic energy = eV = ${s3(e * V)} J`, `p = √(2mE) = √(2 × 9.11 × 10⁻³¹ × ${s3(e * V)}) = ${s3(p)} kg m/s`, `λ = h / p = ${ans(lam, 'pm')}`], 'Comparable to atomic spacings, which is why electrons diffract through crystals.');
    } },
    { d: 2, make(R) {
      const P = R.pick([1, 2, 5, 10, 50]), lam = R.pick([405, 532, 633, 650, 780]), Nn = P / 1000 * lam * 1e-9 / (h * c);
      return N(`${AN(P)} mW laser emits light of wavelength ${f(lam)} nm. How many photons does it emit per second?`, Nn, 's⁻¹',
        [`energy of one photon = hc/λ = ${s3(h * c / (lam * 1e-9))} J`, `N = P / E = ${f(P / 1000)} / ${s3(h * c / (lam * 1e-9))}`, `= ${ans(Nn, 's⁻¹')}`], 'Power ÷ energy per photon gives photons per second.');
    } },
    { d: 1, make(R) {
      const toJ = R.r() < 0.5, x = R.step(0.5, 20, 0.5), J = R.step(1, 9.9, 0.1) * 1e-19;
      return toJ ? N(`Convert ${f(x)} eV to joules.`, x * e, 'J', ['1 eV = 1.60 × 10⁻¹⁹ J', `${f(x)} × 1.60 × 10⁻¹⁹`, `= ${ans(x * e, 'J')}`], 'An electronvolt is the energy gained by an electron moved through 1 V.')
        : N(`A photon has energy ${f(J)} J. What is this in electronvolts?`, J / e, 'eV', ['divide by 1.60 × 10⁻¹⁹ J/eV', `${f(J)} / 1.60 × 10⁻¹⁹`, `= ${ans(J / e, 'eV')}`], 'Divide joules by e to get eV.');
    } },
    { d: 3, make(R) {
      const K = R.int(1, 50), p = Math.sqrt(2 * mp * K * 1000 * e), lam = h / p * 1e12;
      return N(`A proton has kinetic energy ${f(K)} keV. What is its de Broglie wavelength, in pm?`, lam, 'pm',
        [`E = ${f(K)} × 10³ × 1.60 × 10⁻¹⁹ = ${s3(K * 1000 * e)} J`, `p = √(2mE) = ${s3(p)} kg m/s`, `λ = h/p = ${ans(lam, 'pm')}`], 'Convert keV to joules before using p = √(2mE).');
    } }
  ]);

  /* ---------- Photoelectric effect ---------- */
  const METAL = [['caesium', 2.1], ['sodium', 2.3], ['potassium', 2.3], ['calcium', 2.9], ['magnesium', 3.7], ['zinc', 4.3], ['aluminium', 4.1]];
  const lamFor = (R, phi) => R.int(120, Math.floor(h * c / ((phi + 0.3) * e) * 1e9));
  G('al-photoelectric', [
    { d: 1, make(R) {
      const [nm, phi] = R.pick(METAL), f0 = phi * e / h;
      return N(`The work function of ${nm} is ${f(phi)} eV. What is its threshold frequency?`, f0, 'Hz', [`φ = ${f(phi)} × 1.60 × 10⁻¹⁹ = ${s3(phi * e)} J`, `f₀ = φ / h = ${s3(phi * e)} / 6.63 × 10⁻³⁴`, `= ${ans(f0, 'Hz')}`], 'Below the threshold frequency no electrons are emitted, however bright the light.');
    } },
    { d: 2, make(R) {
      const [nm, phi] = R.pick(METAL), lam = lamFor(R, phi), E = h * c / (lam * 1e-9) / e, K = E - phi;
      return N(`Light of wavelength ${f(lam)} nm falls on ${nm} (work function ${f(phi)} eV). What is the maximum kinetic energy of the emitted electrons, in eV?`, K, 'eV',
        [`photon energy = hc/λ = ${s3(E * e)} J = ${s3(E)} eV`, 'KEmax = hf − φ', `= ${s3(E)} − ${f(phi)} = ${ans(K, 'eV')}`], 'Only the most loosely held electrons leave with the maximum kinetic energy.');
    } },
    { d: 2, make(R) {
      const [nm, phi] = R.pick(METAL), lam = lamFor(R, phi), E = h * c / (lam * 1e-9) / e, Vs = E - phi;
      return N(`Light of wavelength ${f(lam)} nm shines on a ${nm} surface (work function ${f(phi)} eV). What is the stopping potential?`, Vs, 'V',
        [`hf = ${s3(E)} eV`, `eVs = hf − φ = ${s3(E)} − ${f(phi)} eV`, `Vs = ${ans(Vs, 'V')}`], 'The stopping potential in volts equals KEmax in electronvolts.');
    } },
    { d: 2, make(R) {
      const [nm, phi] = R.pick(METAL), l0 = h * c / (phi * e) * 1e9;
      return N(`What is the longest wavelength of light, in nm, that can release electrons from ${nm} (work function ${f(phi)} eV)?`, l0, 'nm', [`φ = ${s3(phi * e)} J`, 'λ₀ = hc / φ', `= ${s3(l0 * 1e-9)} m = ${ans(l0, 'nm')}`], 'Threshold frequency means a maximum (threshold) wavelength.');
    } },
    { d: 3, make(R) {
      const [nm, phi] = R.pick(METAL), lam = lamFor(R, phi), K = (h * c / (lam * 1e-9) - phi * e), v = Math.sqrt(2 * K / me) / 1000;
      return N(`Light of wavelength ${f(lam)} nm falls on ${nm}, whose work function is ${f(phi)} eV. What is the maximum speed of the emitted electrons, in km/s?`, v, 'km/s',
        [`hf = ${s3(h * c / (lam * 1e-9))} J; φ = ${s3(phi * e)} J`, `KEmax = ${s3(K)} J`, `v = √(2KE/m) = ${s3(v * 1000)} m/s = ${ans(v, 'km/s')}`], 'Work in joules when finding a speed.');
    } },
    { d: 3, make(R) {
      const [, phi0] = R.pick(METAL), lam = lamFor(R, phi0), Vs = p3(h * c / (lam * 1e-9) / e - phi0), phi = h * c / (lam * 1e-9) / e - Vs;
      return N(`When light of wavelength ${f(lam)} nm falls on a metal, the stopping potential is ${f(Vs)} V. What is the work function of the metal, in eV?`, phi, 'eV',
        [`hf = hc/λ = ${s3(h * c / (lam * 1e-9) / e)} eV`, 'φ = hf − eVs', `= ${ans(phi, 'eV')}`], 'eVs is the maximum kinetic energy of the photoelectrons.');
    } },
    { d: 3, make(R) {
      const [, phi] = R.pick(METAL), f1 = p3((phi + R.step(0.3, 1.5, 0.1)) * e / h), f2 = p3(f1 + R.step(2, 5, 0.1) * 1e14), V1 = p3(h * f1 / e - phi), V2 = p3(h * f2 / e - phi);
      const hh = e * (V2 - V1) / (f2 - f1);
      return N(`For one metal surface, the stopping potential is ${f(V1)} V for light of frequency ${f(f1)} Hz and ${f(V2)} V for ${f(f2)} Hz. Find a value for the Planck constant from these results.`, hh, 'J s',
        ['eVs = hf − φ, so the gradient of Vs against f is h/e', `h = e(V₂ − V₁) / (f₂ − f₁) = 1.60 × 10⁻¹⁹ × ${s3(V2 - V1)} / ${f(f2 - f1)}`, `= ${ans(hh, 'J s')}`], 'Subtracting the two equations removes the work function.');
    } },
    facts(1, [
      { q: 'In the photoelectric effect, increasing the intensity of the light (same frequency, above threshold)', a: 'increases the number of electrons emitted per second but not their maximum kinetic energy', x: ['increases the maximum kinetic energy of the electrons', 'increases both the number and the maximum kinetic energy', 'has no effect at all'] },
      { q: 'Light below the threshold frequency shines on a metal. If its intensity is greatly increased,', a: 'still no electrons are emitted', x: ['electrons are emitted after a time delay', 'electrons are emitted with low kinetic energy', 'electrons are emitted, but fewer of them'] },
      { q: 'Why do photoelectrons have a range of kinetic energies up to a maximum?', a: 'Electrons deeper in the metal lose energy before escaping', x: ['The photons have a range of energies', 'The work function varies from second to second', 'Some photons hit two electrons'] },
      { q: 'Which observation supports the particle (photon) model of light?', a: 'Emission is instant, even with very dim light', x: ['Light can be diffracted by a narrow slit', 'Light shows interference fringes', 'Light can be polarised'] },
      { q: 'The work function of a metal is', a: 'the minimum energy needed to remove an electron from its surface', x: ['the energy of each incident photon', 'the maximum kinetic energy of the electrons', 'the energy to remove all the electrons'] },
      { q: 'Electron diffraction by a thin crystal provides evidence that', a: 'electrons have wave properties', x: ['light is made of particles', 'electrons have no mass', 'the crystal emits electrons'] }
    ], 'One photon gives its energy hf to one electron: hf = φ + KEmax.')
  ]);

  /* ---------- Energy levels & line spectra ---------- */
  G('al-spectra', [
    { d: 1, make(R) {
      const E1 = -R.step(5, 14, 0.01), E2 = +(E1 + R.step(1, 4.5, 0.01)).toFixed(2), fr = (E2 - E1) * e / h;
      return N(`An electron in an atom falls from an energy level of ${f(E2)} eV to one of ${f(E1)} eV. What is the frequency of the photon emitted?`, fr, 'Hz',
        [`ΔE = ${f(E2)} − (${f(E1)}) = ${s3(E2 - E1)} eV = ${s3((E2 - E1) * e)} J`, 'f = ΔE / h', `= ${ans(fr, 'Hz')}`], 'The photon energy equals the difference between the two levels.');
    } },
    { d: 2, make(R) {
      const E1 = -R.step(3, 10, 0.01), E2 = +(E1 + R.step(1.5, 3.5, 0.01)).toFixed(2), lam = h * c / ((E2 - E1) * e) * 1e9;
      return N(`An atom has energy levels at ${f(E1)} eV and ${f(E2)} eV. What is the wavelength, in nm, of the photon emitted when an electron moves between them?`, lam, 'nm',
        [`ΔE = ${s3(E2 - E1)} eV = ${s3((E2 - E1) * e)} J`, 'λ = hc / ΔE', `= ${ans(lam, 'nm')}`], 'Convert eV to J before using λ = hc/ΔE.');
    } },
    { d: 2, make(R) {
      const n = R.int(3, 7);
      return N(`An atom has ${n} energy levels. Electrons in the highest level can fall to any lower level, in one or several steps. How many different spectral lines can be emitted?`, n * (n - 1) / 2, '',
        ['each pair of levels gives one line', `number = n(n − 1)/2 = ${n} × ${n - 1} / 2`, `= ${n * (n - 1) / 2}`], 'Count every pair of levels, not just jumps to the ground state.');
    } },
    { d: 2, make(R) {
      const lo = R.int(1, 3), hi = R.int(lo + 1, lo + 4), E = 13.6 * (1 / (lo * lo) - 1 / (hi * hi)), lam = h * c / (E * e) * 1e9;
      return N(`The energy levels of hydrogen are Eₙ = −13.6 eV / n². What is the wavelength, in nm, of the photon emitted when the electron falls from n = ${hi} to n = ${lo}?`, lam, 'nm',
        [`E${hi} = ${s3(-13.6 / (hi * hi))} eV, E${lo} = ${s3(-13.6 / (lo * lo))} eV`, `ΔE = ${s3(E)} eV = ${s3(E * e)} J`, `λ = hc/ΔE = ${ans(lam, 'nm')}`], 'Transitions to n = 2 give visible (Balmer) lines; to n = 1 give ultraviolet.');
    } },
    { d: 3, make(R) {
      const n = R.int(1, 4), E = 13.6 / (n * n), askL = R.r() < 0.5, fr = E * e / h, lam = h * c / (E * e) * 1e9;
      return N(`The energy levels of hydrogen are Eₙ = −13.6 eV / n². What is the ${askL ? 'longest wavelength, in nm,' : 'minimum frequency'} of a photon that can ionise a hydrogen atom whose electron is in the n = ${n} level?`, askL ? lam : fr, askL ? 'nm' : 'Hz',
        [`energy needed = 0 − (−13.6/${n * n}) = ${s3(E)} eV = ${s3(E * e)} J`, askL ? 'λ = hc / E' : 'f = E / h', `= ${askL ? ans(lam, 'nm') : ans(fr, 'Hz')}`], 'Ionisation takes the electron to the zero-energy level (infinity).');
    } },
    { d: 3, make(R) {
      let L; do { L = [-R.step(10, 14, 0.1), -R.step(4, 7, 0.1), -R.step(2, 3.5, 0.1), -R.step(0.4, 1.5, 0.1)].map(x => +x.toFixed(1)); } while (!(() => { const d = []; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) d.push(L[j] - L[i]); d.sort((a, b) => a - b); return d.every((x, i) => i === 0 || x - d[i - 1] > 0.25); })());
      const pairs = []; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) pairs.push([j, i]);
      const pr = R.pick(pairs), dE = L[pr[0]] - L[pr[1]], lam = h * c / (dE * e) * 1e9, lab = p => `${f(L[p[0]])} eV → ${f(L[p[1]])} eV`;
      return C(R, `An atom has energy levels at ${L.map(f).join(' eV, ')} eV. Which transition emits a photon of wavelength ${s3(lam)} nm?`, lab(pr), R.shuffle(pairs.filter(p => p !== pr)).slice(0, 3).map(lab),
        'Find the photon energy hc/λ in eV, then find the pair of levels that differ by exactly that.');
    } },
    facts(1, [
      { q: 'A line emission spectrum shows that', a: 'electrons in atoms can only have certain discrete energies', x: ['atoms emit light of all wavelengths', 'electrons can have any energy in an atom', 'photons have a continuous range of energies'] },
      { q: 'An absorption spectrum is seen as', a: 'dark lines on a continuous spectrum', x: ['bright lines on a dark background', 'a continuous spectrum with no lines', 'bright lines on a continuous spectrum'] },
      { q: 'A photon is absorbed by an atom only if', a: 'its energy exactly equals the difference between two energy levels', x: ['its energy is greater than the ground-state energy', 'its wavelength is shorter than the atom', 'it has more energy than any level'] },
      { q: 'Energy levels in an atom are given negative values because', a: 'zero energy is defined for an electron that has just escaped the atom', x: ['electrons have negative charge', 'the electrons are moving backwards', 'energy is lost when electrons are excited'] },
      { q: 'The lines of an absorption spectrum appear dark because', a: 'the re-emitted photons go off in all directions', x: ['the absorbed photons are destroyed', 'the gas is colder than the source', 'the electrons stay excited forever'] }
    ], 'Photon energy = difference between two levels: hf = E₁ − E₂.')
  ]);

  /* ---------- Binding energy ---------- */
  const MPu = 1.007276, MNu = 1.008665, MEu = 0.000549;
  const NUC = [['helium-4', 4, 2, 4.002603], ['lithium-7', 7, 3, 7.016004], ['carbon-12', 12, 6, 12.000000], ['nitrogen-14', 14, 7, 14.003074], ['oxygen-16', 16, 8, 15.994915], ['neon-20', 20, 10, 19.992440], ['iron-56', 56, 26, 55.934937], ['uranium-235', 235, 92, 235.043930]];
  const nucMass = x => +(x[3] - x[2] * MEu).toFixed(6);
  const DATA_N = 'Mass of a proton = 1.007276 u, mass of a neutron = 1.008665 u, 1 u is equivalent to 931.5 MeV.';
  G('al-nuclear', [
    { d: 1, make(R) {
      const [m, un, mk] = R.pick([[R.int(1, 50), 'g', 1e-3], [R.int(1, 500), 'mg', 1e-6], [R.int(1, 900), 'μg', 1e-9]]), E = m * mk * c * c;
      return N(`What energy is equivalent to a mass of ${f(m)} ${un}?`, E, 'J', ['E = mc²', `= ${f(m * mk)} × (3.00 × 10⁸)²`, `= ${ans(E, 'J')}`], 'Even a tiny mass is equivalent to an enormous energy.');
    } },
    { d: 2, make(R) {
      const x = R.pick(NUC), M = nucMass(x), Z = x[2], Nn = x[1] - Z, dm = Z * MPu + Nn * MNu - M;
      return N(`A ${x[0]} nucleus (${Z} protons, ${Nn} neutrons) has a mass of ${M.toFixed(6)} u. Mass of a proton = 1.007276 u, mass of a neutron = 1.008665 u. What is its mass defect, in u?`, dm, 'u',
        [`mass of separate nucleons = ${Z} × 1.007276 + ${Nn} × 1.008665 = ${(Z * MPu + Nn * MNu).toFixed(6)} u`, `Δm = ${(Z * MPu + Nn * MNu).toFixed(6)} − ${M.toFixed(6)}`, `= ${ans(dm, 'u')}`], 'The nucleus has less mass than its separate nucleons.');
    } },
    { d: 2, make(R) {
      const dm = R.step(0.01, 2, 0.001), E = dm * 931.5, J = R.r() < 0.5;
      return J ? N(`A nucleus has a mass defect of ${f(dm)} u. What is its binding energy, in MeV? (1 u is equivalent to 931.5 MeV.)`, E, 'MeV', ['binding energy = Δm × 931.5 MeV/u', `= ${f(dm)} × 931.5`, `= ${ans(E, 'MeV')}`], 'Binding energy is the energy equivalent of the mass defect.')
        : N(`A nucleus has a mass defect of ${f(dm)} u. What is its binding energy, in J? (1 u = 1.66 × 10⁻²⁷ kg.)`, dm * amu * c * c, 'J', [`Δm = ${f(dm)} × 1.66 × 10⁻²⁷ = ${s3(dm * amu)} kg`, 'E = Δmc²', `= ${ans(dm * amu * c * c, 'J')}`], 'Convert u to kg before using E = mc².');
    } },
    { d: 3, make(R) {
      const x = R.pick(NUC), M = nucMass(x), Z = x[2], Nn = x[1] - Z, dm = Z * MPu + Nn * MNu - M, B = dm * 931.5 / x[1];
      return N(`A ${x[0]} nucleus has a mass of ${M.toFixed(6)} u. ${DATA_N} What is its binding energy per nucleon, in MeV?`, B, 'MeV',
        [`Δm = ${Z} × 1.007276 + ${Nn} × 1.008665 − ${M.toFixed(6)} = ${dm.toFixed(6)} u`, `binding energy = ${dm.toFixed(6)} × 931.5 = ${s3(dm * 931.5)} MeV`, `per nucleon = ÷ ${x[1]} = ${ans(B, 'MeV')}`], 'Divide by the nucleon number, not the proton number.');
    } },
    { d: 3, make(R) {
      const [rx, mb, ma] = R.pick([
        ['the fusion ²H + ³H → ⁴He + n (masses 2.014102 u, 3.016049 u, 4.002603 u, 1.008665 u)', [2.014102, 3.016049], [4.002603, 1.008665]],
        ['the fusion ²H + ²H → ³He + n (masses 2.014102 u each, ³He 3.016029 u, n 1.008665 u)', [2.014102, 2.014102], [3.016029, 1.008665]],
        ['the alpha decay ²¹⁰Po → ²⁰⁶Pb + ⁴He (masses 209.982874 u, 205.974465 u, 4.002603 u)', [209.982874], [205.974465, 4.002603]],
        ['the alpha decay ²²⁶Ra → ²²²Rn + ⁴He (masses 226.025410 u, 222.017578 u, 4.002603 u)', [226.025410], [222.017578, 4.002603]],
        ['the alpha decay ²⁴¹Am → ²³⁷Np + ⁴He (masses 241.056829 u, 237.048174 u, 4.002603 u)', [241.056829], [237.048174, 4.002603]],
        ['the alpha decay ²³⁸U → ²³⁴Th + ⁴He (masses 238.050788 u, 234.043601 u, 4.002603 u)', [238.050788], [234.043601, 4.002603]]]);
      const dm = mb.reduce((a, x) => a + x, 0) - ma.reduce((a, x) => a + x, 0), inJ = R.r() < 0.3, E = inJ ? dm * amu * c * c : dm * 931.5;
      return N(`How much energy is released in ${rx}? Give your answer in ${inJ ? 'J (1 u = 1.66 × 10⁻²⁷ kg)' : 'MeV (1 u ≡ 931.5 MeV)'}.`, E, inJ ? 'J' : 'MeV',
        [`mass before − mass after = ${mb.map(x => x.toFixed(6)).join(' + ')} − (${ma.map(x => x.toFixed(6)).join(' + ')})`, `= ${dm.toFixed(6)} u`, inJ ? `E = ${dm.toFixed(6)} × 1.66 × 10⁻²⁷ × (3.00 × 10⁸)² = ${ans(E, 'J')}` : `E = ${dm.toFixed(6)} × 931.5 = ${ans(E, 'MeV')}`], 'Energy is released because the products have less total mass.');
    } },
    { d: 3, make(R) {
      const P = R.int(5, 30) * 100, Ef = 200, eff = R.pick([1, 0.3, 0.35, 0.4]), Pt = P / eff, n = Pt * 1e6 / (Ef * 1e6 * e), m = n * 86400 * 235 * amu * 1000;
      return N(`A nuclear reactor produces ${eff === 1 ? 'a thermal power' : 'an electrical output'} of ${f(P)} MW${eff === 1 ? '' : ` at ${f(eff * 100)}% efficiency`}. Each uranium-235 fission releases 200 MeV. What mass of uranium-235 (mass of one nucleus 235 u, 1 u = 1.66 × 10⁻²⁷ kg) undergoes fission each day, in g?`, m, 'g',
        [`thermal power = ${s3(Pt)} MW; energy per fission = 200 × 10⁶ × 1.60 × 10⁻¹⁹ = 3.20 × 10⁻¹¹ J`, `fissions per second = ${s3(Pt * 1e6)} / 3.20 × 10⁻¹¹ = ${s3(n)}`, `mass per day = ${s3(n)} × 86400 × 235 × 1.66 × 10⁻²⁷ kg = ${ans(m, 'g')}`], 'Count fissions per second from the power, then multiply by the mass of each nucleus.');
    } },
    facts(1, [
      { q: 'Which nucleus has about the highest binding energy per nucleon?', a: 'iron-56', x: ['uranium-235', 'helium-4', 'hydrogen-2'] },
      { q: 'Fusion of light nuclei releases energy because', a: 'the binding energy per nucleon of the product is greater', x: ['the product has more mass than the reactants', 'the binding energy per nucleon of the product is smaller', 'protons are converted into energy'] },
      { q: 'The mass defect of a nucleus is', a: 'the total mass of its separate nucleons minus the mass of the nucleus', x: ['the mass of the nucleus minus the mass of its nucleons', 'the mass lost when it emits an alpha particle', 'the mass of its electrons'] },
      { q: 'The binding energy of a nucleus is', a: 'the energy needed to separate it completely into individual nucleons', x: ['the energy released when it decays', 'the energy that holds the electrons in the atom', 'the kinetic energy of its nucleons'] },
      { q: 'Fission of uranium-235 releases energy because', a: 'the fragments have a higher binding energy per nucleon', x: ['the fragments have a lower binding energy per nucleon', 'the neutron brings in extra energy', 'the fragments have more total mass'] }
    ], 'Energy is released whenever binding energy per nucleon increases.')
  ]);

  /* ---------- Radioactive decay ---------- */
  const YR = 3.16e7;
  const ISOD = [['iodine-131', 8.02, 'days', 86400, 131], ['radon-222', 3.82, 'days', 86400, 222], ['phosphorus-32', 14.3, 'days', 86400, 32], ['technetium-99m', 6.01, 'hours', 3600, 99], ['fluorine-18', 110, 'minutes', 60, 18], ['cobalt-60', 5.27, 'years', YR, 60], ['strontium-90', 28.8, 'years', YR, 90], ['caesium-137', 30.2, 'years', YR, 137]];
  const yrNote = u => u === 'years' ? ' (1 year = 3.16 × 10⁷ s)' : '';
  G('al-decay', [
    { d: 1, make(R) {
      const [nm, th, un, k] = R.pick(ISOD), lam = Math.LN2 / (th * k);
      return N(`${nm[0].toUpperCase() + nm.slice(1)} has a half-life of ${f(th)} ${un}${yrNote(un)}. What is its decay constant, in s⁻¹?`, lam, 's⁻¹',
        [`t½ = ${f(th)} × ${f(k)} = ${s3(th * k)} s`, 'λ = ln 2 / t½', `= ${ans(lam, 's⁻¹')}`], 'Convert the half-life to seconds to get λ in s⁻¹.');
    } },
    { d: 1, make(R) {
      const Nn = R.step(1, 9.9, 0.1) * Math.pow(10, R.int(12, 20)), lam = R.step(1, 9.9, 0.1) * Math.pow(10, -R.int(5, 10)), A = lam * Nn;
      return N(`A sample contains ${f(Nn)} undecayed nuclei with decay constant ${f(lam)} s⁻¹. What is its activity?`, A, 'Bq', ['A = λN', `= ${f(lam)} × ${f(Nn)}`, `= ${ans(A, 'Bq')}`], 'Activity is the number of decays per second: 1 Bq = 1 s⁻¹.');
    } },
    { d: 2, make(R) {
      const [nm, th, un] = R.pick(ISOD), t = +(th * R.step(0.3, 4, 0.1)).toPrecision(3), fr = Math.exp(-Math.LN2 / th * t) * 100;
      return N(`${nm[0].toUpperCase() + nm.slice(1)} has a half-life of ${f(th)} ${un}. What percentage of the original nuclei remain undecayed after ${f(t)} ${un}?`, fr, '%',
        [`λ = ln 2 / ${f(th)} = ${s3(Math.LN2 / th)} per ${un.replace(/s$/, '')}`, `N/N₀ = e^(−λt) = e^(−${s3(Math.LN2 / th * t)})`, `= ${ans(fr, '%')}`], 'Keep λ and t in the same time unit.');
    } },
    { d: 2, make(R) {
      const A0 = R.int(10, 900) * 10, n = R.int(1, 6), [nm, th, un] = R.pick(ISOD), A = A0 / Math.pow(2, n);
      return N(`A sample of ${nm} (half-life ${f(th)} ${un}) has an activity of ${f(A0)} Bq. What will its activity be after ${f(n * th)} ${un}?`, A, 'Bq',
        [`${f(n * th)} ${un} = ${n} half-li${n === 1 ? 'fe' : 'ves'}`, `A = ${f(A0)} / 2^${n}`, `= ${ans(A, 'Bq')}`], 'Each half-life halves the activity.');
    } },
    { d: 2, make(R) {
      const [nm, th, un, k] = R.pick(ISOD), A = R.step(1, 9.9, 0.1) * Math.pow(10, R.int(3, 8)), Nn = A * th * k / Math.LN2;
      return N(`A source of ${nm} (half-life ${f(th)} ${un}) has an activity of ${f(A)} Bq. How many undecayed nuclei does it contain?${yrNote(un)}`, Nn, '',
        [`λ = ln 2 / (${f(th)} × ${f(k)} s) = ${s3(Math.LN2 / (th * k))} s⁻¹`, 'N = A / λ', `= ${s3(Nn)}`], 'λ must be in s⁻¹ because activity is per second.');
    } },
    { d: 3, make(R) {
      const [nm, th, un] = R.pick(ISOD), A0 = R.int(10, 900) * 10, fr = R.step(0.05, 0.8, 0.05), A = +(A0 * fr).toPrecision(3), t = th / Math.LN2 * Math.log(A0 / A);
      return N(`A sample of ${nm} (half-life ${f(th)} ${un}) has an initial activity of ${f(A0)} Bq. How long, in ${un}, until its activity is ${f(A)} Bq?`, t, un,
        [`λ = ln 2 / ${f(th)} = ${s3(Math.LN2 / th)} per ${un.replace(/s$/, '')}`, `t = ln(A₀/A) / λ = ln(${f(A0)}/${f(A)}) / ${s3(Math.LN2 / th)}`, `= ${ans(t, un)}`], 'Take natural logs: t = ln(A₀/A)/λ.');
    } },
    { d: 3, make(R) {
      const [nm, th, un, k, M] = R.pick(ISOD), A = p3(R.step(0.1, 50, 0.1) * 1e-6 / M * NA * Math.LN2 / (th * k)), Nn = A * th * k / Math.LN2, m = Nn * M / NA * 1e6;
      return N(`A sample of ${nm} (half-life ${f(th)} ${un}, molar mass ${M} g/mol) has an activity of ${f(A)} Bq. What mass of ${nm} is present, in μg?${yrNote(un)}`, m, 'μg',
        [`λ = ln 2 / ${s3(th * k)} s = ${s3(Math.LN2 / (th * k))} s⁻¹; N = A/λ = ${s3(Nn)}`, `mass = N/N_A × M = ${s3(Nn)} / 6.02 × 10²³ × ${M} g`, `= ${s3(m * 1e-6)} g = ${ans(m, 'μg')}`], 'Number of nuclei ÷ Avogadro constant gives moles.');
    } },
    { d: 3, make(R) {
      const th = R.step(2, 60, 0.5), un = R.pick(['minutes', 'hours', 'days']), A0 = R.int(20, 900) * 10, t = R.step(1, 50, 1), A = +(A0 * Math.pow(0.5, t / th)).toPrecision(3), T = t * Math.LN2 / Math.log(A0 / A);
      return N(`The activity of a radioactive sample falls from ${f(A0)} Bq to ${f(A)} Bq in ${f(t)} ${un}. What is its half-life, in ${un}?`, T, un,
        [`A/A₀ = e^(−λt): λ = ln(${f(A0)}/${f(A)}) / ${f(t)} = ${s3(Math.log(A0 / A) / t)} per ${un.replace(/s$/, '')}`, 't½ = ln 2 / λ', `= ${ans(T, un)}`], 'Half-life does not depend on how much of the sample is left.');
    } }
  ]);

  /* ---------- Medical physics ---------- */
  const TIS = [['fat', 925, 1450], ['muscle', 1075, 1590], ['bone', 1900, 4080], ['soft tissue', 1060, 1540], ['blood', 1060, 1570], ['water', 1000, 1500]];
  const ZM = [['air', 430], ['soft tissue', 1.63e6], ['fat', 1.38e6], ['muscle', 1.70e6], ['bone', 7.80e6], ['gel', 1.50e6], ['blood', 1.59e6]];
  G('al-medical', [
    { d: 1, make(R) {
      const [nm, rho, cs] = R.pick(TIS), Z = rho * cs;
      return N(`${nm[0].toUpperCase() + nm.slice(1)} has density ${f(rho)} kg m⁻³, and ultrasound travels through it at ${f(cs)} m/s. What is its specific acoustic impedance?`, Z, 'kg m⁻² s⁻¹',
        ['Z = ρc', `= ${f(rho)} × ${f(cs)}`, `= ${ans(Z, 'kg m⁻² s⁻¹')}`], 'Acoustic impedance = density × speed of sound in the medium.');
    } },
    { d: 2, make(R) {
      let a, b; do { a = R.pick(ZM); b = R.pick(ZM); } while (a === b);
      const al = Math.pow((b[1] - a[1]) / (b[1] + a[1]), 2) * 100;
      return N(`Ultrasound passes from ${a[0]} (Z = ${f(a[1])} kg m⁻² s⁻¹) into ${b[0]} (Z = ${f(b[1])} kg m⁻² s⁻¹). What percentage of the incident intensity is reflected at the boundary?`, al, '%',
        ['α = (Z₂ − Z₁)² / (Z₂ + Z₁)²', `= (${f(b[1])} − ${f(a[1])})² / (${f(b[1])} + ${f(a[1])})²`, `= ${s3(al / 100)} = ${ans(al, '%')}`], 'A large difference in impedance reflects most of the ultrasound; this is why gel is used.');
    } },
    { d: 2, make(R) {
      const [nm, mu, xm] = R.pick([['soft tissue', R.step(0.15, 0.4, 0.01), 10], ['bone', R.step(0.5, 3, 0.1), 3], ['muscle', R.step(0.18, 0.4, 0.01), 10]]), x = R.step(0.5, xm, 0.5), T = Math.exp(-mu * x) * 100;
      return N(`An X-ray beam passes through ${f(x)} cm of ${nm} with linear attenuation coefficient ${f(mu)} cm⁻¹. What percentage of its intensity is transmitted?`, T, '%',
        ['I = I₀e^(−μx)', `I/I₀ = e^(−${f(mu)} × ${f(x)})`, `= ${ans(T, '%')}`], 'μ and x must use the same length unit.');
    } },
    { d: 3, make(R) {
      const mu = R.step(0.1, 6, 0.1), x = Math.LN2 / mu * 10;
      return N(`A material has a linear attenuation coefficient of ${f(mu)} cm⁻¹ for an X-ray beam. What is its half-value thickness, in mm?`, x, 'mm',
        ['½ = e^(−μx½), so x½ = ln 2 / μ', `= 0.693 / ${f(mu)} = ${s3(x / 10)} cm`, `= ${ans(x, 'mm')}`], 'The half-value thickness halves the intensity, whatever its starting value.');
    } },
    { d: 3, make(R) {
      const mu = R.step(0.5, 6, 0.1), fr = R.pick([10, 5, 2, 1, 0.1]), x = Math.log(100 / fr) / mu * 10;
      return N(`A shield has a linear attenuation coefficient of ${f(mu)} cm⁻¹. What thickness, in mm, reduces the X-ray intensity to ${f(fr)}% of its incident value?`, x, 'mm',
        [`I/I₀ = ${f(fr / 100)} = e^(−μx)`, `x = ln(${f(100 / fr)}) / ${f(mu)} = ${s3(x / 10)} cm`, `= ${ans(x, 'mm')}`], 'Take natural logs to find the thickness.');
    } },
    { d: 2, make(R) {
      const E = me * c * c, ask = R.int(0, 4), v = [[E, 'J', 'the energy of each photon, in J', 'E = mₑc²'], [E / e / 1e6, 'MeV', 'the energy of each photon, in MeV', 'E = mₑc² then ÷ (1.60 × 10⁻¹³ J/MeV)'], [h * c / E * 1e12, 'pm', 'the wavelength of each photon, in pm', 'λ = hc / E'], [E / h, 'Hz', 'the frequency of each photon', 'f = E / h'], [E / c, 'kg m/s', 'the momentum of each photon', 'p = E / c']][ask];
      return N(`In a PET scanner a positron annihilates with an electron, both essentially at rest, producing two gamma photons. What is ${v[2]}?`, v[0], v[1],
        [`each photon carries the rest energy of one particle: mₑc² = 9.11 × 10⁻³¹ × (3.00 × 10⁸)² = ${s3(E)} J`, v[3], `= ${ans(v[0], v[1])}`], 'Two photons go off in opposite directions so that momentum is conserved.');
    } },
    { d: 3, make(R) {
      const K = R.int(1, 50) * 10, E = me * c * c + K * 1000 * e / 2, inMeV = R.r() < 0.5;
      return N(`In a PET scanner a positron and an electron with a combined kinetic energy of ${f(K)} keV annihilate, producing two gamma photons of equal energy. What is the energy of each photon${inMeV ? ', in MeV' : ', in J'}?`, inMeV ? E / e / 1e6 : E, inMeV ? 'MeV' : 'J',
        [`total energy = 2mₑc² + KE = 2 × ${s3(me * c * c)} + ${s3(K * 1000 * e)} J`, `each photon = half = ${s3(E)} J`, inMeV ? `= ${ans(E / e / 1e6, 'MeV')}` : `= ${ans(E, 'J')}`], 'Rest energy and kinetic energy are both shared equally between the two photons.');
    } },
    { d: 2, make(R) {
      const t = R.int(10, 250), d = 1540 * t * 1e-6 / 2 * 100;
      return N(`An ultrasound pulse travels through soft tissue at 1540 m/s. Its echo from a boundary returns ${f(t)} μs after it is sent. How deep is the boundary, in cm?`, d, 'cm',
        ['the pulse goes there and back: d = ct / 2', `= 1540 × ${f(t * 1e-6)} / 2`, `= ${s3(d / 100)} m = ${ans(d, 'cm')}`], 'Halve the total time: the echo travels to the boundary and back.');
    } },
    facts(1, [
      { q: 'A coupling gel is used between an ultrasound transducer and the skin because', a: 'without it almost all the ultrasound would be reflected at the air–skin boundary', x: ['it absorbs the ultrasound that is not needed', 'it makes the transducer vibrate faster', 'it cools the transducer'] },
      { q: 'Ultrasound is produced and detected in a transducer by', a: 'the piezoelectric effect in a crystal', x: ['the photoelectric effect in a metal', 'thermionic emission from a filament', 'electromagnetic induction in a coil'] },
      { q: 'A CT scan differs from a simple X-ray image because it', a: 'combines many images taken from different angles to build up a 3D image', x: ['uses ultrasound instead of X-rays', 'uses a radioactive tracer in the body', 'uses a single X-ray from one direction'] },
      { q: 'In PET scanning, the tracer contains a nuclide that decays by', a: 'β⁺ emission', x: ['β⁻ emission', 'α emission', 'electron capture only'] },
      { q: 'Bone shows up clearly on an X-ray image because', a: 'it has a much larger attenuation coefficient than soft tissue', x: ['it reflects X-rays back to the source', 'it emits X-rays of its own', 'it has a lower density than soft tissue'] },
      { q: 'In PET scanning, why are the two gamma photons emitted in opposite directions?', a: 'so that momentum is conserved', x: ['so that charge is conserved', 'because the positron has no momentum before it decays', 'so that the photons have different energies'] }
    ], 'Ultrasound needs matched impedances; X-ray contrast comes from different attenuation.')
  ]);

  /* ---------- Stars ---------- */
  const RSUN = 6.96e8, LY = 9.46e15;
  G('al-astro', [
    { d: 1, make(R) {
      const T = R.int(25, 300) * 100, lam = 2.9e-3 / T * 1e9;
      return N(`A star has a surface temperature of ${f(T)} K. At what wavelength, in nm, is its emission most intense? (Wien's law: λmax T = 2.9 × 10⁻³ m K)`, lam, 'nm', ['λmax = 2.9 × 10⁻³ / T', `= 2.9 × 10⁻³ / ${f(T)}`, `= ${s3(lam * 1e-9)} m = ${ans(lam, 'nm')}`], 'Hotter stars peak at shorter wavelengths (bluer).');
    } },
    { d: 1, make(R) {
      const lam = R.int(100, 1000), T = 2.9e-3 / (lam * 1e-9);
      return N(`The spectrum of a star peaks at ${f(lam)} nm. What is its surface temperature? (λmax T = 2.9 × 10⁻³ m K)`, T, 'K', ['T = 2.9 × 10⁻³ / λmax', `= 2.9 × 10⁻³ / ${f(lam * 1e-9)}`, `= ${ans(T, 'K')}`], 'Convert nm to m first.');
    } },
    { d: 2, make(R) {
      const k = R.pick([0.1, 0.2, 0.5, 1, 1.5, 2, 5, 10, 20, 50]), r = k * RSUN, T = R.int(30, 250) * 100, L = 4 * PI * r * r * sig * Math.pow(T, 4);
      return N(`A star has radius ${f(r)} m and surface temperature ${f(T)} K. What is its luminosity?`, L, 'W', ['L = 4πr²σT⁴', `= 4π × (${f(r)})² × 5.67 × 10⁻⁸ × ${f(T)}⁴`, `= ${ans(L, 'W')}`], 'Temperature is raised to the fourth power, radius only squared.');
    } },
    { d: 2, make(R) {
      const L = R.step(1, 9.9, 0.1) * Math.pow(10, R.int(25, 30)), dly = R.int(4, 500), d = dly * LY, F = L / (4 * PI * d * d);
      return N(`A star of luminosity ${f(L)} W is ${f(dly)} light-years away (1 ly = 9.46 × 10¹⁵ m). What radiant flux intensity is received at Earth?`, F, 'W m⁻²',
        [`d = ${f(dly)} × 9.46 × 10¹⁵ = ${s3(d)} m`, 'F = L / (4πd²)', `= ${ans(F, 'W m⁻²')}`], 'Energy spreads over a sphere of radius d.');
    } },
    { d: 3, make(R) {
      const L = R.step(1, 9.9, 0.1) * Math.pow(10, R.int(28, 31)), d0 = R.int(100, 50000) * LY, F = p3(L / (4 * PI * d0 * d0)), d = Math.sqrt(L / (4 * PI * F)) / LY;
      return N(`A Cepheid variable (a standard candle) has a known luminosity of ${f(L)} W. Its radiant flux intensity at Earth is ${f(F)} W m⁻². How far away is it, in light-years? (1 ly = 9.46 × 10¹⁵ m)`, d, 'ly',
        ['F = L / (4πd²), so d = √(L / (4πF))', `= √(${f(L)} / (4π × ${f(F)})) = ${s3(d * LY)} m`, `= ${ans(d, 'ly')}`], 'A standard candle has known luminosity, so measured flux gives its distance.');
    } },
    { d: 3, make(R) {
      const k = R.pick([0.2, 0.5, 1, 2, 5, 10, 30, 100]), T = R.int(30, 250) * 100, L = p3(4 * PI * Math.pow(k * RSUN, 2) * sig * Math.pow(T, 4)), r = Math.sqrt(L / (4 * PI * sig * Math.pow(T, 4)));
      return N(`A star has luminosity ${f(L)} W and surface temperature ${f(T)} K. What is its radius?`, r, 'm', ['L = 4πr²σT⁴, so r = √(L / (4πσT⁴))', `= √(${f(L)} / (4π × 5.67 × 10⁻⁸ × ${f(T)}⁴))`, `= ${ans(r, 'm')}`], 'Rearrange the Stefan–Boltzmann law for r.');
    } },
    { d: 3, make(R) {
      const kr = R.pick([0.01, 0.1, 0.5, 2, 5, 10, 50, 100]), kt = R.pick([0.5, 0.6, 0.8, 1.5, 2, 3, 4]), rat = kr * kr * Math.pow(kt, 4);
      return N(`Star A has ${f(kr)} times the radius of star B and ${f(kt)} times its surface temperature. What is the ratio (luminosity of A) / (luminosity of B)?`, rat, '',
        ['L ∝ r²T⁴', `L_A / L_B = ${f(kr)}² × ${f(kt)}⁴`, `= ${s3(rat)}`], 'A small change in temperature makes a big change in luminosity (fourth power).');
    } },
    facts(1, [
      { q: 'A standard candle is', a: 'an astronomical object of known luminosity', x: ['a star of known radius', 'a star of known surface temperature', 'any star that is very bright'] },
      { q: 'Which is used as a standard candle?', a: 'a type Ia supernova', x: ['a red giant of unknown size', 'the Moon', 'a planet'] },
      { q: 'Luminosity of a star is', a: 'the total power it emits as radiation', x: ['the power per unit area received at Earth', 'its surface temperature', 'its apparent brightness in the sky'] },
      { q: 'Star X is hotter than star Y but has the same luminosity. Star X', a: 'is smaller than star Y', x: ['is larger than star Y', 'is the same size as star Y', 'must be closer to Earth'] },
      { q: 'Two stars of equal luminosity are at distances d and 2d from Earth. The flux from the more distant one is', a: 'one quarter of the other', x: ['half the other', 'the same as the other', 'twice the other'] },
      { q: 'Wien\'s displacement law shows that a hotter star', a: 'has its peak emission at a shorter wavelength', x: ['has its peak emission at a longer wavelength', 'emits all wavelengths equally', 'is always larger'] }
    ], 'L = 4πr²σT⁴, F = L/4πd², and λmax ∝ 1/T.')
  ]);

  /* ---------- Cosmology ---------- */
  const MPC = 3.09e22;
  G('al-cosmology', [
    { d: 1, make(R) {
      const H0 = R.pick([68, 70, 72]), d = R.int(5, 1000), v = H0 * d;
      return N(`Taking the Hubble constant as ${f(H0)} km s⁻¹ Mpc⁻¹, at what speed is a galaxy ${f(d)} Mpc away receding, in km/s?`, v, 'km/s', ['v = H₀d', `= ${f(H0)} × ${f(d)}`, `= ${ans(v, 'km/s')}`], 'Recession speed is proportional to distance.');
    } },
    { d: 1, make(R) {
      const [ln, l0] = R.pick([['hydrogen-alpha', 656.3], ['hydrogen-beta', 486.1], ['calcium K', 393.4], ['sodium D', 589.0]]), v0 = R.int(1, 50) * 1000, dl = p3(l0 * v0 / 3e5), v = dl / l0 * c / 1000;
      return N(`The ${ln} line, ${f(l0)} nm in the laboratory, is observed ${f(dl)} nm longer in the spectrum of a galaxy. What is the galaxy's recession speed, in km/s?`, v, 'km/s', ['Δλ / λ ≈ v / c', `v = (${f(dl)} / ${f(l0)}) × 3.00 × 10⁸ m/s`, `= ${s3(v * 1000)} m/s = ${ans(v, 'km/s')}`], 'Redshift z = Δλ/λ; for v ≪ c, v = zc.');
    } },
    { d: 2, make(R) {
      const [ln, l0] = R.pick([['hydrogen-alpha', 656.3], ['hydrogen-beta', 486.1], ['calcium K', 393.4]]), v = R.int(1, 60) * 1000, lo = l0 * (1 + v * 1000 / c);
      return N(`A galaxy is receding at ${f(v)} km/s. At what wavelength, in nm, will the ${ln} line (${f(l0)} nm in the laboratory) be observed?`, lo, 'nm',
        [`Δλ = λ × v/c = ${f(l0)} × ${f(v * 1000)} / 3.00 × 10⁸ = ${s3(l0 * v * 1000 / c)} nm`, 'observed λ = λ + Δλ', `= ${ans(lo, 'nm', 4)}`], 'Receding means a longer (redshifted) wavelength.');
    } },
    { d: 2, make(R) {
      const H0 = R.pick([68, 70, 72]), z = R.step(0.002, 0.1, 0.001), d = z * 3e5 / H0;
      return N(`A galaxy has a redshift Δλ/λ of ${f(z)}. Taking H₀ = ${f(H0)} km s⁻¹ Mpc⁻¹, how far away is it, in Mpc?`, d, 'Mpc', [`v = zc = ${f(z)} × 3.00 × 10⁵ km/s = ${s3(z * 3e5)} km/s`, 'd = v / H₀', `= ${ans(d, 'Mpc')}`], 'Use c in km/s to match H₀\'s units.');
    } },
    { d: 3, make(R) {
      const H0 = R.int(60, 80), Hs = H0 * 1000 / MPC, age = 1 / Hs / YR;
      return N(`Taking H₀ = ${f(H0)} km s⁻¹ Mpc⁻¹, estimate the age of the universe as 1/H₀, in years. (1 Mpc = 3.09 × 10²² m, 1 year = 3.16 × 10⁷ s)`, age, 'years',
        [`H₀ = ${f(H0 * 1000)} m/s ÷ 3.09 × 10²² m = ${s3(Hs)} s⁻¹`, `1/H₀ = ${s3(1 / Hs)} s`, `÷ 3.16 × 10⁷ = ${ans(age, 'years')}`], 'Convert H₀ to s⁻¹ first: km to m and Mpc to m.');
    } },
    { d: 3, make(R) {
      const H0 = R.int(60, 80), Hs = H0 * 1000 / MPC;
      return N(`Express a Hubble constant of ${f(H0)} km s⁻¹ Mpc⁻¹ in s⁻¹. (1 Mpc = 3.09 × 10²² m)`, Hs, 's⁻¹', [`${f(H0)} km/s = ${f(H0 * 1000)} m/s`, `H₀ = ${f(H0 * 1000)} / 3.09 × 10²²`, `= ${ans(Hs, 's⁻¹')}`], 'km s⁻¹ Mpc⁻¹ is a speed ÷ a distance, which is s⁻¹.');
    } },
    { d: 2, make(R) {
      const H0 = R.pick([68, 70, 72]), d = R.int(10, 400), l0 = 656.3, dl = l0 * H0 * d / 3e5;
      return N(`A galaxy is ${f(d)} Mpc away. Taking H₀ = ${f(H0)} km s⁻¹ Mpc⁻¹, by how much, in nm, is the 656.3 nm hydrogen line shifted in its spectrum?`, dl, 'nm', [`v = H₀d = ${f(H0 * d)} km/s`, 'Δλ = λv/c', `= 656.3 × ${f(H0 * d)} / 3.00 × 10⁵ = ${ans(dl, 'nm')}`], 'Combine Hubble\'s law with the redshift equation.');
    } },
    facts(1, [
      { q: 'Light from almost all distant galaxies is redshifted. This shows that', a: 'the galaxies are moving away from us', x: ['the galaxies are moving towards us', 'the galaxies are very hot', 'light slows down over large distances'] },
      { q: 'Hubble\'s law states that the recession speed of a galaxy is', a: 'proportional to its distance from us', x: ['inversely proportional to its distance', 'the same for all galaxies', 'proportional to its luminosity'] },
      { q: 'Hubble\'s law is evidence that', a: 'the universe is expanding', x: ['the universe is shrinking', 'the Earth is at the centre of the universe', 'galaxies are all the same size'] },
      { q: 'The Big Bang theory says that the universe', a: 'began from a very hot, dense state and has been expanding ever since', x: ['has always been the same size', 'began as a cold, empty space', 'is collapsing towards a single point'] },
      { q: 'An estimate for the age of the universe is', a: '1 / H₀', x: ['H₀', 'H₀²', 'c / H₀'] },
      { q: 'The more distant a galaxy, the', a: 'greater its redshift', x: ['smaller its redshift', 'greater its blueshift', 'smaller its recession speed'] }
    ], 'Redshift ∝ distance: the universe is expanding.')
  ]);
})();
