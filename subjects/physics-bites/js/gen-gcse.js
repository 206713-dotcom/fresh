/* Physics Bites: IGCSE question generators (Cambridge 0625 style, original). */
(function () {
  const G = PB.gen;
  const f = PB.fnum;
  // x to n significant figures as text; rounds big numbers too (1470 → 1500 at 2 s.f.)
  const S = (x, n = 3) => PB.sf(+(+x).toPrecision(n), n);
  const g = 9.8, c0 = 3.0e8;
  const N = (q, n, u, steps, w) => ({ q, n, u, steps, w });
  const deg = x => x * Math.PI / 180, rad = x => x * 180 / Math.PI;
  // a choice question: right answer, a pool of wrong ones (three distinct ones are taken)
  function C(R, q, right, wrong, w, keep) {
    const seen = new Set([right]), ws = [];
    for (const x of (keep ? wrong : R.shuffle(wrong))) if (!seen.has(x)) { seen.add(x); ws.push(x); if (ws.length === 3) break; }
    if (ws.length < 3) return null;
    const m = R.mc(right, ws); return { q, o: m.o, k: m.k, w };
  }
  // a choice question with numbers: values printed to 3 s.f. with the unit; wrong values are usual mistakes, in order of preference
  function CN(R, q, right, wrong, u, w) {
    const fm = x => S(x) + (u ? (u === '°' ? '°' : ' ' + u) : '');
    const ws = wrong.filter(x => isFinite(x) && x !== 0).concat([right * 2, right / 2, right * 10, right / 10]).map(fm);
    return C(R, q, fm(right), ws, w, true);
  }
  // pick one fact: [question, right, [wrong, ...], why]
  const F = (R, list) => { const it = R.pick(list); return C(R, it[0], it[1], it[2], it[3]); };
  // pick one fact whose wrong options are the right answers of the others: [question, right, why]
  const P = (R, list) => { const it = R.pick(list); return C(R, it[0], it[1], list.filter(x => x[1] !== it[1]).map(x => x[1]), it[2]); };
  const loop = (make, ok) => { for (let i = 0; i < 50; i++) { const v = make(); if (ok(v)) return v; } return null; };
  // 'a' or 'an' before a number or word, as it is read aloud (an 8 N force, an 11 Ω resistor, an uncharged ball)
  const an = (x, cap) => { const t = String(x), w = /^[aeiou]/i.test(t) || /^8|^1[18](\d{3})?(?![\d])/.test(t) ? 'an' : 'a'; return (cap ? w[0].toUpperCase() + w.slice(1) : w) + ' ' + t; };

  /* ---------------- Measurement, scalars and vectors ---------------- */
  G('gcse-measurement', [
    { d: 1, make(R) {
      const k = R.pick([10, 20, 25, 50]), T = R.step(0.8, 2.4, 0.01), t = +(k * T).toFixed(1);
      return N(`A student times ${k} complete swings of a pendulum and gets ${f(t)} s. What is the period of one swing?`, t / k, 's',
        ['period = total time ÷ number of swings', `T = ${f(t)} ÷ ${k}`, `T = ${S(t / k)} s`],
        'Timing many swings and dividing shrinks the effect of your reaction time.');
    } },
    { d: 1, make(R) {
      const v1 = R.int(20, 60), v2 = v1 + R.int(5, 35);
      return N(`A measuring cylinder holds water up to the ${v1} cm³ mark. A stone is lowered in and the level rises to ${v2} cm³. What is the volume of the stone?`, v2 - v1, 'cm³',
        ['volume of stone = rise in water level', `V = ${v2} − ${v1}`, `V = ${v2 - v1} cm³`],
        'An irregular solid pushes aside its own volume of water.');
    } },
    { d: 2, make(R) {
      const k = R.pick([50, 100, 200, 250, 500]), t = R.step(0.08, 0.12, 0.005), cm = +(k * t / 10).toFixed(2);
      return N(`A pile of ${k} identical sheets of paper is ${f(cm)} cm thick. What is the thickness of one sheet, in mm?`, cm * 10 / k, 'mm',
        [`${f(cm)} cm = ${f(cm * 10)} mm`, `one sheet = ${f(cm * 10)} ÷ ${k}`, `= ${S(cm * 10 / k)} mm`],
        'Measure many and divide to find something too small to measure on its own.');
    } },
    { d: 1, make(R) {
      const vec = ['force', 'weight', 'velocity', 'acceleration', 'momentum', 'displacement', 'electric field strength', 'gravitational field strength'];
      const sca = ['mass', 'speed', 'distance', 'energy', 'time', 'temperature', 'power', 'density', 'work done', 'volume'];
      const isVec = R.r() < 0.5, A = isVec ? vec : sca, B = isVec ? sca : vec;
      const [x, y] = R.shuffle(A);
      return C(R, `${x[0].toUpperCase() + x.slice(1)} is a ${isVec ? 'vector' : 'scalar'} quantity. Which of these is also a ${isVec ? 'vector' : 'scalar'}?`, y, B,
        'A vector has a direction as well as a size; a scalar has a size only.');
    } },
    { d: 1, make(R) {
      const same = R.r() < 0.4, a = R.int(4, 40), b = loop(() => R.int(2, 30), v => v !== a), n = same ? a + b : Math.abs(a - b);
      return N(`Two forces of ${a} N and ${b} N act on a box along the same line, in ${same ? 'the same direction' : 'opposite directions'}. What is the size of the resultant force?`, n, 'N',
        [same ? 'same direction: add the forces' : 'opposite directions: subtract the smaller from the larger', `${same ? a + ' + ' + b : Math.max(a, b) + ' − ' + Math.min(a, b)} = ${n} N`],
        'Forces along one line add when they point the same way and subtract when they oppose.');
    } },
    { d: 2, make(R) {
      const a = R.int(3, 15), b = R.int(3, 15), r = Math.hypot(a, b);
      return N(`Two forces of ${a} N and ${b} N act on an object at right angles to each other. What is the size of the resultant force?`, r, 'N',
        ['R = √(F₁² + F₂²)', `R = √(${a * a} + ${b * b}) = √${a * a + b * b}`, `R = ${S(r)} N`],
        'Forces at right angles combine by Pythagoras, not by simply adding.');
    } },
    { d: 3, make(R) {
      const vb = R.step(2, 6, 0.5), vc = R.step(0.5, 3, 0.5), th = rad(Math.atan(vc / vb));
      return N(`A boat points straight across a river and moves at ${f(vb)} m/s through the water. The river flows at ${f(vc)} m/s. What angle does the boat's resultant velocity make with the direction it points?`, th, '°',
        ['the two velocities are at right angles', `tan θ = ${f(vc)} ÷ ${f(vb)} = ${S(vc / vb)}`, `θ = ${S(th)}°`],
        'Draw the two velocities nose to tail at right angles; the resultant is the hypotenuse.');
    } },
    { d: 3, make(R) {
      const a = R.int(5, 20), b = R.int(5, 20), r = Math.hypot(a, b), th = rad(Math.atan(b / a));
      return N(`A walker goes ${a} km due east and then ${b} km due north. How far is she from her starting point (her displacement), in km?`, r, 'km',
        ['displacement = √(east² + north²)', `= √(${a * a} + ${b * b})`, `= ${S(r)} km, at ${S(th)}° north of east`],
        `Distance walked is ${a + b} km, but displacement is the straight line from start to finish.`);
    } }
  ]);

  /* ---------------- Speed, acceleration and graphs ---------------- */
  G('gcse-suvat', [
    { d: 1, make(R) {
      const d = R.pick([100, 200, 400, 800, 1500, 3000]), v = d <= 200 ? R.step(7, 10, 0.1) : R.step(4, 7, 0.1), t = +(d / v).toFixed(1);
      return N(`An athlete runs ${d} m in ${f(t)} s. What is her average speed?`, d / t, 'm/s',
        ['average speed = total distance ÷ total time', `v = ${d} ÷ ${f(t)}`, `v = ${S(d / t)} m/s`], 'Average speed is total distance divided by total time.');
    } },
    { d: 1, make(R) {
      const u = R.pick([0, 0, R.int(2, 10)]), v = u + R.int(5, 25), t = R.int(2, 12), a = (v - u) / t;
      return N(`A car speeds up from ${u ? u + ' m/s' : 'rest'} to ${v} m/s in ${t} s. What is its acceleration?`, a, 'm/s²',
        ['a = change in velocity ÷ time', `a = (${v} − ${u}) ÷ ${t}`, `a = ${S(a)} m/s²`], 'Acceleration is the change in velocity per second.');
    } },
    { d: 2, make(R) {
      const v = R.int(6, 30), t = R.int(4, 20), s = 0.5 * v * t;
      return N(`A car accelerates uniformly from rest to ${v} m/s in ${t} s. How far does it travel in this time?`, s, 'm',
        ['distance = area under the speed–time graph (a triangle)', `s = ½ × ${t} × ${v}`, `s = ${S(s)} m`],
        'Do not multiply the final speed by the time: the average speed is only half of it.');
    } },
    { d: 2, make(R) {
      const u = R.int(10, 30), a = R.step(2, 8, 0.5), t = u / a, s = u * u / (2 * a);
      return N(`A car moving at ${u} m/s brakes with a steady deceleration of ${f(a)} m/s². How far does it travel before it stops?`, s, 'm',
        [`time to stop = ${u} ÷ ${f(a)} = ${S(t)} s`, `distance = area of triangle = ½ × ${u} × ${S(t)}`, `s = ${S(s)} m`],
        'The speed–time graph is a triangle: its area is the braking distance.');
    } },
    { d: 2, make(R) {
      const v1 = R.int(3, 8), t1 = R.int(2, 10) * 10, v2 = loop(() => R.int(4, 12), v => v !== v1), t2 = loop(() => R.int(2, 10) * 10, v => v !== t1);
      const s = v1 * t1 + v2 * t2, v = s / (t1 + t2);
      return N(`A cyclist rides at ${v1} m/s for ${t1} s and then at ${v2} m/s for ${t2} s. What is her average speed for the whole ride?`, v, 'm/s',
        [`distance = ${v1} × ${t1} + ${v2} × ${t2} = ${s} m`, `time = ${t1 + t2} s`, `average speed = ${s} ÷ ${t1 + t2} = ${S(v)} m/s`],
        'Do not average the two speeds: divide the total distance by the total time.');
    } },
    { d: 2, make(R) {
      const t = R.int(4, 40), d = Math.max(2, Math.round(R.int(15, 70) * t * 60 / 1000)), v = d * 1000 / (t * 60);
      return N(`A train travels ${d} km in ${t} minutes. What is its average speed in m/s?`, v, 'm/s',
        [`${d} km = ${d * 1000} m and ${t} min = ${t * 60} s`, `v = ${d * 1000} ÷ ${t * 60}`, `v = ${S(v)} m/s`], 'Change km to m and minutes to s before dividing.');
    } },
    { d: 3, make(R) {
      const h = R.int(5, 80), t = Math.sqrt(2 * h / g);
      return N(`A stone is dropped from rest from a height of ${h} m. Ignoring air resistance, how long does it take to reach the ground? (g = 9.8 m/s²)`, t, 's',
        ['s = ½gt², so t = √(2s ÷ g)', `t = √(2 × ${h} ÷ 9.8)`, `t = ${S(t)} s`], 'Without air resistance every object falls with the same acceleration, g.');
    } },
    { d: 3, make(R) {
      const v = R.int(5, 25), t1 = R.int(3, 12), t2 = R.int(5, 30), t3 = R.int(2, 10), s = 0.5 * v * t1 + v * t2 + 0.5 * v * t3;
      return N(`A tram accelerates uniformly from rest to ${v} m/s in ${t1} s, travels at ${v} m/s for ${t2} s, then slows uniformly to rest in ${t3} s. What is the total distance travelled?`, s, 'm',
        [`speeding up: ½ × ${t1} × ${v} = ${S(0.5 * v * t1)} m`, `steady: ${v} × ${t2} = ${v * t2} m`, `slowing: ½ × ${t3} × ${v} = ${S(0.5 * v * t3)} m`, `total = ${f(s)} m`],
        'Split the area under the speed–time graph into triangles and a rectangle.');
    } },
    { d: 2, make(R) {
      return F(R, [
        ['On a distance–time graph, what does the gradient give?', 'the speed', ['the acceleration', 'the distance travelled', 'the time taken', 'the resultant force'], 'Gradient = change in distance ÷ change in time = speed.'],
        ['On a speed–time graph, what does the gradient give?', 'the acceleration', ['the speed', 'the distance travelled', 'the momentum', 'the time taken'], 'Gradient = change in speed ÷ time = acceleration.'],
        ['On a speed–time graph, what does the area under the line give?', 'the distance travelled', ['the acceleration', 'the average speed', 'the resultant force', 'the time taken'], 'Area = speed × time = distance.'],
        ['A distance–time graph is a horizontal straight line. What is the object doing?', 'it is at rest', ['moving at a constant speed', 'accelerating', 'decelerating'], 'The distance is not changing, so the speed is zero.'],
        ['A speed–time graph is a horizontal line above the time axis. What is the object doing?', 'moving at a constant speed', ['it is at rest', 'accelerating uniformly', 'decelerating uniformly'], 'The speed is not changing, so the acceleration is zero.'],
        ['A distance–time graph is a straight line sloping upwards. What is the object doing?', 'moving at a constant speed', ['it is at rest', 'accelerating', 'decelerating'], 'A constant gradient means a constant speed.'],
        ['A distance–time graph curves upwards, getting steeper. What is the object doing?', 'accelerating', ['moving at a constant speed', 'decelerating', 'it is at rest'], 'A steeper gradient means a greater speed.'],
        ['A speed–time graph is a straight line sloping down to the time axis. What is the object doing?', 'decelerating at a steady rate', ['moving backwards', 'it is at rest', 'accelerating at a steady rate'], 'Speed falls by the same amount each second.'],
        ['The speed–time graph of a falling skydiver curves and becomes horizontal. What does the flat part show?', 'she has reached terminal velocity', ['she has stopped', 'her acceleration is 9.8 m/s²', 'her weight is now zero'], 'Air resistance has grown to equal her weight, so the resultant force is zero.']
      ]);
    } }
  ]);

  /* ---------------- Mass, weight and density ---------------- */
  const MATS = [['aluminium', 2.7], ['iron', 7.9], ['copper', 8.9], ['lead', 11.3], ['glass', 2.5], ['oak', 0.75], ['cork', 0.24], ['ice', 0.92], ['brass', 8.5], ['concrete', 2.4]];
  G('gcse-mass-weight', [
    { d: 1, make(R) {
      const o = R.pick([['a bag of flour', 0.5, 2, 0.5], ['a suitcase', 8, 25, 0.5], ['a student', 40, 75, 1], ['a bicycle', 9, 16, 0.5], ['a small car', 800, 1400, 50], ['a melon', 0.8, 3, 0.1]]);
      const m = R.step(o[1], o[2], o[3]), W = m * g;
      return N(`What is the weight on Earth of ${o[0]} of mass ${f(m)} kg? (g = 9.8 N/kg)`, W, 'N',
        ['W = mg', `W = ${f(m)} × 9.8`, `W = ${S(W)} N`], 'Weight is a force in newtons; mass in kilograms is the amount of matter.');
    } },
    { d: 1, make(R) {
      const W = R.int(5, 900), m = W / g;
      return N(`An object weighs ${W} N on Earth. What is its mass? (g = 9.8 N/kg)`, m, 'kg',
        ['m = W ÷ g', `m = ${W} ÷ 9.8`, `m = ${S(m)} kg`], 'Divide weight by g to get mass.');
    } },
    { d: 1, make(R) {
      const mt = R.pick(MATS), V = R.int(10, 200), m = +(mt[1] * V).toFixed(1);
      return N(`A block has a mass of ${f(m)} g and a volume of ${V} cm³. What is its density in g/cm³?`, m / V, 'g/cm³',
        ['ρ = m ÷ V', `ρ = ${f(m)} ÷ ${V}`, `ρ = ${S(m / V)} g/cm³`], 'Density is mass per unit volume.');
    } },
    { d: 2, make(R) {
      const mt = R.pick(MATS), a = R.int(2, 10), b = R.int(2, 10), h = R.int(2, 10), V = a * b * h, m = +(mt[1] * V / 1000).toPrecision(3);
      return N(`A rectangular block measures ${a} cm × ${b} cm × ${h} cm and has a mass of ${f(m)} kg. What is its density in kg/m³?`, m / (V * 1e-6), 'kg/m³',
        [`V = ${a} × ${b} × ${h} = ${V} cm³ = ${f(V * 1e-6)} m³`, `ρ = ${f(m)} ÷ ${f(V * 1e-6)}`, `ρ = ${S(m / (V * 1e-6))} kg/m³`],
        '1 cm³ = 10⁻⁶ m³: change the volume to m³ before dividing.');
    } },
    { d: 2, make(R) {
      const mt = R.pick(MATS.filter(x => x[1] > 1)), v1 = R.int(30, 60), dv = R.int(5, 30), m = +(mt[1] * dv).toFixed(1), v2 = v1 + dv;
      return N(`A stone of mass ${f(m)} g is lowered into a measuring cylinder. The water level rises from ${v1} cm³ to ${v2} cm³. What is the density of the stone in g/cm³?`, m / dv, 'g/cm³',
        [`V = ${v2} − ${v1} = ${dv} cm³`, `ρ = ${f(m)} ÷ ${dv}`, `ρ = ${S(m / dv)} g/cm³`], 'Use the rise in level, not the final reading, as the volume.');
    } },
    { d: 2, make(R) {
      const b = R.pick([['the Moon', 1.6], ['Mars', 3.7], ['Jupiter', 25], ['Venus', 8.9], ['Mercury', 3.7]]), m = R.int(50, 400), W = m * b[1];
      return N(`A robot rover has a mass of ${m} kg. What is its weight on ${b[0]}, where g = ${b[1]} N/kg?`, W, 'N',
        ['W = mg', `W = ${m} × ${b[1]}`, `W = ${S(W)} N`], 'Mass is the same everywhere; weight depends on the gravitational field strength.');
    } },
    { d: 3, make(R) {
      const b = R.pick([['the Moon', 1.6], ['Mars', 3.7], ['Jupiter', 25]]), WE = R.int(50, 900), m = WE / g, W = m * b[1];
      return N(`An astronaut's kit weighs ${WE} N on Earth (g = 9.8 N/kg). What does it weigh on ${b[0]}, where g = ${b[1]} N/kg?`, W, 'N',
        [`m = ${WE} ÷ 9.8 = ${S(m)} kg`, `W = ${S(m)} × ${b[1]}`, `W = ${S(W)} N`], 'Find the mass first: it does not change from planet to planet.');
    } },
    { d: 2, make(R) {
      const lq = R.pick([['water', 1.0], ['sea water', 1.03], ['cooking oil', 0.92], ['ethanol', 0.79], ['glycerol', 1.26]]);
      const r = loop(() => R.step(0.3, 2.5, 0.05), x => Math.abs(x - lq[1]) / lq[1] > 0.12);
      const V = R.int(20, 200), m = +(r * V).toFixed(1), fl = m / V < lq[1];
      const o = ["It floats: its density is less than the liquid's.", "It sinks: its density is greater than the liquid's.", "It floats: its density is greater than the liquid's.", "It sinks: its density is less than the liquid's."];
      return C(R, `A solid object has a mass of ${f(m)} g and a volume of ${V} cm³. It is placed in ${lq[0]} (density ${lq[1]} g/cm³). What happens?`, fl ? o[0] : o[1], fl ? o.slice(1) : [o[0], o[2], o[3]],
        `Its density is ${f(m)} ÷ ${V} = ${S(m / V)} g/cm³; an object floats if it is less dense than the liquid.`);
    } }
  ]);

  /* ---------------- Forces, Hooke's law and F = ma ---------------- */
  G('gcse-forces', [
    { d: 1, make(R) {
      const o = R.pick([['a car', 800, 1600, 50, 0.5, 4], ['a trolley', 0.5, 3, 0.1, 0.5, 5], ['a cyclist and bike', 70, 100, 1, 0.5, 2], ['a lorry', 8000, 20000, 1000, 0.2, 1.5]]);
      const m = R.step(o[1], o[2], o[3]), a = R.step(o[4], o[5], 0.1), F = m * a;
      return N(`What resultant force gives ${o[0]} of mass ${f(m)} kg an acceleration of ${f(a)} m/s²?`, F, 'N',
        ['F = ma', `F = ${f(m)} × ${f(a)}`, `F = ${S(F)} N`], 'Resultant force = mass × acceleration.');
    } },
    { d: 1, make(R) {
      const m = R.step(0.5, 5, 0.5), F = R.step(1, 20, 0.5), a = F / m;
      return N(`A resultant force of ${f(F)} N acts on a trolley of mass ${f(m)} kg. What is its acceleration?`, a, 'm/s²',
        ['a = F ÷ m', `a = ${f(F)} ÷ ${f(m)}`, `a = ${S(a)} m/s²`], 'A bigger mass needs a bigger force for the same acceleration.');
    } },
    { d: 1, make(R) {
      const F1 = R.int(1, 8), x1 = R.step(1, 6, 0.5), F2 = loop(() => R.int(1, 10), v => v !== F1), x2 = x1 * F2 / F1;
      return N(`A spring obeys Hooke's law. A load of ${F1} N stretches it by ${f(x1)} cm. What extension will a load of ${F2} N give, in cm?`, x2, 'cm',
        ['extension ∝ load', `x = ${f(x1)} × ${F2} ÷ ${F1}`, `x = ${S(x2)} cm`], 'Within the limit of proportionality, doubling the load doubles the extension.');
    } },
    { d: 2, make(R) {
      const F = R.step(1, 12, 0.5), x = R.step(1, 10, 0.5), k = F / (x / 100);
      return N(`A force of ${f(F)} N stretches a spring by ${f(x)} cm. What is the spring constant in N/m?`, k, 'N/m',
        [`x = ${f(x)} cm = ${f(x / 100)} m`, `k = F ÷ x = ${f(F)} ÷ ${f(x / 100)}`, `k = ${S(k)} N/m`], 'Change cm to m first, or the answer is 100 times too small.');
    } },
    { d: 2, make(R) {
      const m = R.int(16, 32) * 50, T = R.int(20, 50) * 100, D = R.int(4, 15) * 100, a = (T - D) / m;
      return N(`A car of mass ${m} kg has a driving force of ${T} N, and friction and air resistance total ${D} N. What is its acceleration?`, a, 'm/s²',
        [`resultant force = ${T} − ${D} = ${T - D} N`, `a = ${T - D} ÷ ${m}`, `a = ${S(a)} m/s²`], 'Use the resultant force, not the driving force alone.');
    } },
    { d: 3, make(R) {
      const m = R.step(0.2, 2, 0.1), T = +(m * g * R.step(1.5, 4, 0.1)).toFixed(1), W = m * g, a = (T - W) / m;
      return N(`A model rocket of mass ${f(m)} kg is launched straight up with a thrust of ${f(T)} N. Ignoring air resistance, what is its acceleration? (g = 9.8 N/kg)`, a, 'm/s²',
        [`weight = ${f(m)} × 9.8 = ${S(W)} N`, `resultant = ${f(T)} − ${S(W)} = ${S(T - W)} N`, `a = ${S(T - W)} ÷ ${f(m)} = ${S(a)} m/s²`], 'The weight acts against the thrust: subtract it first.');
    } },
    { d: 3, make(R) {
      const L0 = R.int(8, 20), W1 = R.int(2, 6), x1 = R.step(1, 6, 0.5), W2 = loop(() => R.int(1, 9), v => v !== W1), L = L0 + x1 * W2 / W1;
      return N(`A spring is ${L0} cm long with no load. With ${an(W1)} N load it is ${f(L0 + x1)} cm long. How long is it with ${an(W2)} N load, in cm? (It obeys Hooke's law.)`, L, 'cm',
        [`extension for ${W1} N = ${f(L0 + x1)} − ${L0} = ${f(x1)} cm`, `extension for ${W2} N = ${f(x1)} × ${W2} ÷ ${W1} = ${S(x1 * W2 / W1)} cm`, `length = ${L0} + ${S(x1 * W2 / W1)} = ${S(L)} cm`],
        'Hooke\'s law is about the extension, not the total length.');
    } },
    { d: 3, make(R) {
      const m = R.int(16, 30) * 50, u = R.int(10, 30), s = R.int(20, 80), a = u * u / (2 * s), F = m * a;
      return N(`A car of mass ${m} kg travelling at ${u} m/s brakes steadily and stops in ${s} m. What is the braking force?`, F, 'N',
        [`v² = u² + 2as gives a = ${u}² ÷ (2 × ${s}) = ${S(a)} m/s²`, `F = ma = ${m} × ${S(a)}`, `F = ${S(F)} N`], 'Find the deceleration first, then use F = ma.');
    } },
    { d: 1, make(R) {
      return F(R, [
        ['A skydiver falls at terminal velocity. What is the resultant force on her?', 'zero', ['equal to her weight', 'equal to the air resistance, upwards', 'equal to her weight, downwards'], 'At terminal velocity air resistance balances weight.'],
        ['A car moves along a straight road at a constant speed. Which is true?', 'the driving force equals the resistive forces', ['the driving force is greater than the resistive forces', 'there are no forces on the car', 'the resistive forces are greater than the driving force'], 'Constant velocity means zero resultant force.'],
        ['In which direction does friction act on a box sliding to the right across a floor?', 'to the left', ['to the right', 'upwards', 'downwards'], 'Friction opposes the motion.'],
        ['What happens to the air resistance on a falling ball as its speed increases?', 'it increases', ['it decreases', 'it stays the same', 'it becomes zero'], 'Air resistance grows with speed.'],
        ['A resultant force acts on a moving object in the direction of motion. What happens?', 'it speeds up', ['it slows down', 'it moves at a constant speed', 'it stops'], 'A resultant force changes the velocity in its own direction.'],
        ['A ball on a string is whirled in a horizontal circle at a steady speed. Which way does the resultant force on it point?', 'towards the centre of the circle', ['along the direction of motion', 'away from the centre', 'there is no resultant force'], 'A force at right angles to the motion makes the object move in a circle.'],
        ['What is the limit of proportionality on a load–extension graph?', 'the point where the graph stops being a straight line', ['the point where the spring breaks', 'the largest load the spring can hold', 'the point where the extension is zero'], 'Beyond it, extension is no longer proportional to load.'],
        ['A parachutist opens her parachute while falling fast. What happens at first?', 'she slows down, as air resistance is now greater than weight', ['she speeds up', 'she stops at once', 'her weight decreases'], 'The resultant force is upwards, so she decelerates.']
      ]);
    } }
  ]);

  /* ---------------- Moments ---------------- */
  G('gcse-moments', [
    { d: 1, make(R) {
      const F = R.int(5, 200), d = R.int(10, 90), M = F * d / 100;
      return N(`A force of ${F} N is applied at right angles to a spanner, ${d} cm from the nut. What is the moment about the nut, in N m?`, M, 'N m',
        ['moment = force × perpendicular distance', `= ${F} × ${f(d / 100)} m`, `= ${S(M)} N m`], 'Change cm to m to get the moment in N m.');
    } },
    { d: 2, make(R) {
      const v = loop(() => { const W1 = R.int(30, 60) * 10, d1 = R.step(0.8, 2.5, 0.1), W2 = R.int(25, 65) * 10; return [W1, d1, W2, W1 * d1 / W2]; }, v => v[0] !== v[2] && v[3] <= 3);
      const [W1, d1, W2, d2] = v;
      return N(`A child of weight ${W1} N sits ${f(d1)} m from the pivot of a see-saw. How far from the pivot, on the other side, must a child of weight ${W2} N sit to balance it?`, d2, 'm',
        ['clockwise moment = anticlockwise moment', `${W2} × d = ${W1} × ${f(d1)}`, `d = ${S(d2)} m`], 'The lighter child must sit further from the pivot.');
    } },
    { d: 2, make(R) {
      const F1 = R.int(2, 30), d1 = R.int(10, 45), d2 = loop(() => R.int(10, 45), v => v !== d1), F2 = F1 * d1 / d2;
      return N(`A uniform beam is pivoted at its centre. ${an(F1, 1)} N weight hangs ${d1} cm to the left of the pivot. What weight, hung ${d2} cm to the right of the pivot, balances it?`, F2, 'N',
        ['principle of moments', `W × ${d2} = ${F1} × ${d1}`, `W = ${S(F2)} N`], 'The beam\'s own weight acts at the pivot, so it has no moment here.');
    } },
    { d: 3, make(R) {
      const Pv = R.int(20, 40), L = R.step(0.5, 3, 0.1), x = R.int(0, Pv - 8), W = L * (Pv - x) / (50 - Pv);
      return N(`A uniform metre rule balances on a pivot at the ${Pv} cm mark when ${an(f(L))} N weight hangs at the ${x} cm mark. What is the weight of the rule?`, W, 'N',
        [`the rule's weight acts at 50 cm, ${50 - Pv} cm from the pivot`, `W × ${50 - Pv} = ${f(L)} × ${Pv - x}`, `W = ${S(W)} N`], 'The weight of a uniform rule acts at its centre, the 50 cm mark.');
    } },
    { d: 3, make(R) {
      const Lp = R.int(3, 6), Wp = R.int(10, 40) * 10, Pp = R.int(40, 80) * 10, a = R.step(0.5, Lp - 0.5, 0.5), Fr = (Wp * Lp / 2 + Pp * a) / Lp;
      return N(`A uniform plank ${Lp} m long and of weight ${Wp} N rests on supports at its two ends. A person of weight ${Pp} N stands ${f(a)} m from the left end. What upward force does the right-hand support give?`, Fr, 'N',
        ['take moments about the left support', `F × ${Lp} = ${Wp} × ${f(Lp / 2)} + ${Pp} × ${f(a)}`, `F = ${S(Fr)} N`], 'Taking moments about one support removes that support\'s unknown force.');
    } },
    { d: 1, make(R) {
      return F(R, [
        ['What two conditions must hold for an object to be in equilibrium?', 'no resultant force and no resultant moment', ['no resultant force only', 'no resultant moment only', 'all the forces are equal in size'], 'It must neither accelerate nor start to turn.'],
        ['Where is the centre of gravity of a uniform metre rule?', 'at the 50 cm mark', ['at the 0 cm mark', 'at the pivot, wherever it is', 'at the 100 cm mark'], 'For a uniform object it is at the geometric centre.'],
        ['How can a table lamp be made more stable?', 'lower its centre of gravity and widen its base', ['raise its centre of gravity', 'make its base narrower', 'make it taller'], 'It then has to tilt further before its weight acts outside the base.'],
        ['A flat card hangs freely from a pin. Where is its centre of gravity?', 'directly below the pin', ['directly above the pin', 'at the pin', 'at the lowest corner of the card'], 'It swings until its weight has no moment about the pin.'],
        ['What does the principle of moments say?', 'in equilibrium, total clockwise moment = total anticlockwise moment', ['clockwise moments are always bigger', 'the forces on each side must be equal', 'the distances on each side must be equal'], 'This is the rule used in every balance problem.'],
        ['Why is a nut easier to undo with a long spanner?', 'the same force gives a bigger moment', ['the force is bigger', 'there is less friction', 'the nut is lighter'], 'Moment = force × perpendicular distance.'],
        ['When does a tilted object topple over?', 'when its weight acts outside its base', ['when its weight acts through its base', 'as soon as it is tilted', 'when its base is wide'], 'The weight then has a moment that turns it further.'],
        ['What is the unit of a moment?', 'N m', ['N/m', 'N', 'kg m/s'], 'Moment = force (N) × distance (m).']
      ]);
    } }
  ]);

  /* ---------------- Newton's laws and momentum ---------------- */
  G('gcse-newton', [
    { d: 1, make(R) {
      const o = R.pick([['a tennis ball', 0.058, 0.058, 1, 20, 50], ['a car', 900, 1500, 50, 10, 30], ['a sprinter', 55, 80, 1, 6, 10], ['a lorry', 8000, 20000, 1000, 10, 25], ['a football', 0.43, 0.43, 1, 10, 30]]);
      const m = R.step(o[1], o[2], o[3]), v = R.int(o[4], o[5]), p = m * v;
      return N(`What is the momentum of ${o[0]} of mass ${f(m)} kg moving at ${v} m/s?`, p, 'kg m/s',
        ['p = mv', `p = ${f(m)} × ${v}`, `p = ${S(p)} kg m/s`], 'Momentum = mass × velocity.');
    } },
    { d: 1, make(R) {
      const F = R.int(50, 900), t = R.step(0.01, 0.2, 0.01), J = F * t;
      return N(`A bat pushes on a ball with an average force of ${F} N for ${f(t)} s. What impulse does it give the ball?`, J, 'N s',
        ['impulse = F × Δt', `= ${F} × ${f(t)}`, `= ${S(J)} N s`], 'Impulse equals the change in momentum.');
    } },
    { d: 2, make(R) {
      const m = R.step(0.05, 0.5, 0.01), v = R.int(10, 35), t = R.int(5, 20), F = m * v / (t / 1000);
      return N(`A ball of mass ${f(m)} kg is kicked from rest to ${v} m/s. The foot is in contact for ${t} ms. What is the average force on the ball?`, F, 'N',
        [`Δp = ${f(m)} × ${v} = ${S(m * v)} kg m/s`, `F = Δp ÷ Δt = ${S(m * v)} ÷ ${f(t / 1000)}`, `F = ${S(F)} N`], 'Change ms to s: force = change in momentum ÷ time.');
    } },
    { d: 2, make(R) {
      const m1 = R.step(0.5, 2, 0.1), m2 = R.step(0.5, 2, 0.1), u = R.step(0.5, 4, 0.1), v = m1 * u / (m1 + m2);
      return N(`A trolley of mass ${f(m1)} kg moving at ${f(u)} m/s hits a stationary trolley of mass ${f(m2)} kg. They stick together. What is their speed just after the collision?`, v, 'm/s',
        [`momentum before = ${f(m1)} × ${f(u)} = ${S(m1 * u)} kg m/s`, `momentum after = (${f(m1)} + ${f(m2)}) × v`, `v = ${S(m1 * u)} ÷ ${f(m1 + m2)} = ${S(v)} m/s`], 'Total momentum is conserved in a collision.');
    } },
    { d: 3, make(R) {
      const k = R.int(0, 2); let M, m, v, txt;
      if (k === 0) { M = R.int(40, 80); m = R.step(1, 5, 0.5); v = R.int(5, 15); txt = `A skater of mass ${M} kg standing still on ice throws ${an(f(m))} kg ball forwards at ${v} m/s. With what speed does she move backwards?`; }
      else if (k === 1) { M = R.int(10, 40) * 50; m = R.int(5, 20); v = R.int(10, 30) * 10; txt = `A cannon of mass ${M} kg at rest fires ${an(m)} kg shell at ${v} m/s. With what speed does the cannon recoil?`; }
      else { M = R.int(55, 90); m = R.int(35, 55); v = R.step(0.5, 3, 0.1); txt = `Two skaters stand still on ice and push each other apart. The ${m} kg skater moves off at ${f(v)} m/s. How fast does the ${M} kg skater move?`; }
      const V = m * v / M;
      return N(txt, V, 'm/s',
        ['total momentum before = 0', `${f(M)} × V = ${f(m)} × ${f(v)}`, `V = ${S(V)} m/s`], 'Starting from rest, the two momenta after are equal and opposite.');
    } },
    { d: 3, make(R) {
      const m = R.step(0.05, 0.6, 0.01), u = R.int(5, 25), v = R.int(3, u), t = R.int(5, 40) / 1000, F = m * (u + v) / t;
      return N(`A ball of mass ${f(m)} kg hits a wall at ${u} m/s and bounces straight back at ${v} m/s. It touches the wall for ${f(t * 1000)} ms. What is the average force of the wall on the ball?`, F, 'N',
        [`Δp = ${f(m)} × (${u} + ${v}) = ${S(m * (u + v))} kg m/s (the velocity reverses)`, `F = ${S(m * (u + v))} ÷ ${f(t)}`, `F = ${S(F)} N`], 'Velocity changes direction, so the change is u + v, not u − v.');
    } },
    { d: 3, make(R) {
      const vv = loop(() => { const m1 = R.step(0.5, 3, 0.5), u1 = R.step(1, 5, 0.5), m2 = R.step(0.5, 3, 0.5), u2 = R.step(0.5, 4, 0.5); return [m1, u1, m2, u2]; }, a => a[0] * a[1] - a[2] * a[3] > 0.2);
      const [m1, u1, m2, u2] = vv, v = (m1 * u1 - m2 * u2) / (m1 + m2);
      return N(`${an(f(m1), 1)} kg trolley moving right at ${f(u1)} m/s collides head-on with ${an(f(m2))} kg trolley moving left at ${f(u2)} m/s. They stick together. What is their velocity afterwards (to the right)?`, v, 'm/s',
        [`take right as positive: total momentum = ${f(m1)} × ${f(u1)} − ${f(m2)} × ${f(u2)} = ${S(m1 * u1 - m2 * u2)} kg m/s`, `v = ${S(m1 * u1 - m2 * u2)} ÷ ${f(m1 + m2)}`, `v = ${S(v)} m/s to the right`], 'Momentum is a vector: momentum to the left counts as negative.');
    } },
    { d: 1, make(R) {
      return F(R, [
        ['A book rests on a table. The Earth pulls down on the book. What is the partner force (Newton\'s third law)?', 'the book pulling up on the Earth', ['the table pushing up on the book', 'the book pushing down on the table', 'friction on the book'], 'Third-law pairs act on two different objects and are the same type of force.'],
        ['There is no resultant force on an object. Which is true?', 'it stays at rest or moves at a constant velocity', ['it must be at rest', 'it slows down gradually', 'it speeds up slowly'], 'Newton\'s first law.'],
        ['A swimmer pushes water backwards. Why does she move forwards?', 'the water pushes her forwards with an equal force', ['the water is lighter than her', 'her weight pushes her forwards', 'the push on the water is bigger'], 'Newton\'s third law: forces come in equal and opposite pairs.'],
        ['What is the unit of momentum?', 'kg m/s', ['N/s', 'kg m/s²', 'J s'], 'Momentum = mass × velocity.'],
        ['In a collision with no outside forces, what stays the same?', 'the total momentum', ['the speed of each object', 'the momentum of each object', 'the velocity of each object'], 'Momentum is conserved for the system as a whole.'],
        ['Why do cars have crumple zones?', 'the collision lasts longer, so the force is smaller', ['they reduce the change in momentum to zero', 'they make the collision shorter', 'they make the car heavier'], 'Force = change in momentum ÷ time.'],
        ['What is impulse equal to?', 'force × time, which is the change in momentum', ['force × distance', 'mass × acceleration', 'force ÷ time'], 'Impulse = FΔt = Δ(mv).']
      ]);
    } }
  ]);

  /* ---------------- Kinetic and potential energy ---------------- */
  G('gcse-energy', [
    { d: 1, make(R) {
      const o = R.pick([['a car', 800, 1500, 50, 10, 30], ['a runner', 50, 80, 1, 4, 9], ['a cyclist and bike', 70, 95, 1, 5, 12], ['a bowling ball', 5, 7, 1, 3, 9]]);
      const m = R.step(o[1], o[2], o[3]), v = R.int(o[4], o[5]), E = 0.5 * m * v * v;
      return N(`What is the kinetic energy of ${o[0]} of mass ${f(m)} kg moving at ${v} m/s?`, E, 'J',
        ['Ek = ½mv²', `Ek = ½ × ${f(m)} × ${v}²`, `Ek = ${S(E)} J`], 'Square the speed before multiplying.');
    } },
    { d: 1, make(R) {
      const o = R.pick([['a climber', 50, 90, 1, 5, 60], ['a box', 2, 20, 1, 1, 3], ['a lift and passengers', 600, 1200, 50, 3, 40], ['a bag of shopping', 2, 8, 0.5, 1, 2]]);
      const m = R.step(o[1], o[2], o[3]), h = R.int(o[4], o[5]), E = m * g * h;
      return N(`How much gravitational potential energy does ${o[0]} of mass ${f(m)} kg gain when raised ${h} m? (g = 9.8 N/kg)`, E, 'J',
        ['ΔEp = mgΔh', `ΔEp = ${f(m)} × 9.8 × ${h}`, `ΔEp = ${S(E)} J`], 'Gain in GPE = weight × height raised.');
    } },
    { d: 2, make(R) {
      const o = R.pick([['tennis ball', 58], ['cricket ball', 160], ['golf ball', 46], ['hockey puck', 170], ['football', 430]]);
      const v = R.int(8, 40), E = 0.5 * o[1] / 1000 * v * v;
      return N(`${an(o[0], 1)} of mass ${o[1]} g moves at ${v} m/s. What is its kinetic energy?`, E, 'J',
        [`m = ${o[1]} g = ${f(o[1] / 1000)} kg`, `Ek = ½ × ${f(o[1] / 1000)} × ${v}²`, `Ek = ${S(E)} J`], 'Mass must be in kg for an answer in joules.');
    } },
    { d: 2, make(R) {
      const h = R.step(1, 20, 0.5), v = Math.sqrt(2 * g * h);
      return N(`A ball is dropped from a height of ${f(h)} m. Ignoring air resistance, how fast is it moving just before it hits the ground? (g = 9.8 m/s²)`, v, 'm/s',
        ['GPE lost = KE gained: mgh = ½mv²', `v = √(2 × 9.8 × ${f(h)})`, `v = ${S(v)} m/s`], 'The mass cancels: it is not needed.');
    } },
    { d: 2, make(R) {
      const v = R.int(4, 25), h = v * v / (2 * g);
      return N(`A ball is thrown straight up at ${v} m/s. Ignoring air resistance, how high does it rise? (g = 9.8 m/s²)`, h, 'm',
        ['KE at the start = GPE at the top: ½mv² = mgh', `h = ${v}² ÷ (2 × 9.8)`, `h = ${S(h)} m`], 'All the kinetic energy becomes gravitational potential energy at the top.');
    } },
    { d: 3, make(R) {
      const u = R.int(2, 10), h = R.int(10, 60), v = Math.sqrt(u * u + 2 * g * h);
      return N(`A roller coaster car moves at ${u} m/s at the top of a drop ${h} m high. Ignoring friction, how fast is it moving at the bottom? (g = 9.8 m/s²)`, v, 'm/s',
        ['KE at bottom = KE at top + GPE lost', `½v² = ½ × ${u}² + 9.8 × ${h}`, `v = √(${u * u} + ${S(2 * g * h)}) = ${S(v)} m/s`], 'Add the starting KE: do not use the drop alone.');
    } },
    { d: 3, make(R) {
      const m = R.int(20, 80), h = R.int(5, 30), v = +(Math.sqrt(2 * g * h) * R.step(0.5, 0.85, 0.05)).toFixed(1), Ep = m * g * h, Ek = 0.5 * m * v * v;
      return N(`A sledge and rider of total mass ${m} kg start from rest and slide down a slope ${h} m high. At the bottom they move at ${f(v)} m/s. How much energy was transferred to thermal energy by friction? (g = 9.8 N/kg)`, Ep - Ek, 'J',
        [`GPE lost = ${m} × 9.8 × ${h} = ${S(Ep, 4)} J`, `KE gained = ½ × ${m} × ${f(v)}² = ${S(Ek, 4)} J`, `wasted = ${S(Ep, 4)} − ${S(Ek, 4)} = ${S(Ep - Ek)} J`], 'Energy is conserved: what is not kinetic energy went to the surroundings.');
    } },
    { d: 2, make(R) {
      const k = R.pick([2, 3, 4]), what = R.pick(['speed', 'mass', 'height']), word = { 2: 'doubled', 3: 'tripled', 4: 'made four times as big' }[k];
      const ke = what !== 'height', right = what === 'speed' ? k * k : k;
      const ws = what === 'speed' ? [k, 2 * k, k * k * k, k + 1] : [k * k, 2 * k, k + 1, 1];
      return C(R, `The ${what} of a ${ke ? 'moving trolley' : 'raised box'} is ${word} and nothing else changes. By what factor does its ${ke ? 'kinetic' : 'gravitational potential'} energy change?`, '× ' + right, ws.map(x => '× ' + x),
        what === 'speed' ? 'Ek = ½mv²: the speed is squared.' : (ke ? 'Ek = ½mv² is proportional to the mass.' : 'GPE = mgh is proportional to the height.'), true);
    } },
    { d: 1, make(R) {
      return P(R, [
        ['A ball falls from a shelf. Which energy transfer happens as it falls?', 'gravitational potential → kinetic', 'It loses height and gains speed.'],
        ['A stretched catapult fires a stone. Which energy transfer happens?', 'elastic potential → kinetic', 'The stretched rubber stores elastic energy.'],
        ['A moving car brakes to a stop. Where does its kinetic energy go?', 'kinetic → thermal in the brakes and surroundings', 'Friction in the brakes heats them.'],
        ['A ball thrown upwards slows down as it rises. Which energy transfer happens?', 'kinetic → gravitational potential', 'It loses speed and gains height.'],
        ['A battery-powered toy car speeds up. What is the main energy transfer?', 'chemical → kinetic', 'The battery\'s chemical store drives the motor.'],
        ['A gas burner heats a pan of water. Which energy transfer happens?', 'chemical → thermal', 'Burning fuel releases energy from its chemical store.'],
        ['A falling weight drives a small generator that lights a lamp. What is the overall energy transfer?', 'gravitational potential → light (and thermal)', 'Energy goes through the generator as electrical work.']
      ]);
    } }
  ]);

  /* ---------------- Work, power and efficiency ---------------- */
  G('gcse-work-power', [
    { d: 1, make(R) {
      const F = R.int(10, 500), d = R.step(0.5, 30, 0.5), W = F * d;
      return N(`A force of ${F} N pushes a box ${f(d)} m across a floor, in the direction of the force. How much work is done?`, W, 'J',
        ['W = Fd', `W = ${F} × ${f(d)}`, `W = ${S(W)} J`], 'Work done = force × distance moved in the direction of the force.');
    } },
    { d: 1, make(R) {
      const E = R.int(2, 90) * 100, t = R.int(5, 120), P = E / t;
      return N(`A motor transfers ${E} J of energy in ${t} s. What is its power?`, P, 'W',
        ['P = E ÷ t', `P = ${E} ÷ ${t}`, `P = ${S(P)} W`], 'Power is the rate of energy transfer: 1 W = 1 J/s.');
    } },
    { d: 2, make(R) {
      const o = R.pick([['a filament lamp', 'light', 4, 10], ['an LED lamp', 'light', 30, 50], ['an electric motor', 'kinetic', 55, 90], ['a car engine', 'kinetic', 20, 35], ['a kettle', 'thermal energy in the water', 80, 95], ['a power station', 'electrical', 30, 45]]);
      const Ein = R.int(2, 50) * 100, eff = R.int(o[2], o[3]), Eout = Ein * eff / 100;
      return N(`${o[0][0].toUpperCase() + o[0].slice(1)} is supplied with ${Ein} J and gives out ${f(Eout)} J as useful ${o[1]}${o[1].includes('energy') ? '' : ' energy'}. What is its efficiency, as a percentage?`, eff, '%',
        ['efficiency = useful energy out ÷ total energy in × 100%', `= ${f(Eout)} ÷ ${Ein} × 100%`, `= ${S(eff)} %`], 'Efficiency can never be more than 100%.');
    } },
    { d: 2, make(R) {
      const m = R.int(5, 100) * 10, h = R.int(2, 30), t = R.int(5, 60), P = m * g * h / t;
      return N(`A crane lifts ${an(m)} kg load through ${h} m at a steady speed in ${t} s. What useful power does it develop? (g = 9.8 N/kg)`, P, 'W',
        [`work done = mgh = ${m} × 9.8 × ${h} = ${f(m * g * h)} J`, `P = ${f(m * g * h)} ÷ ${t}`, `P = ${S(P)} W`], 'Power = work done ÷ time.');
    } },
    { d: 3, make(R) {
      const m = R.int(2, 40) * 5, h = R.int(2, 15), t = R.int(4, 30), eff = R.int(40, 90), Pin = +(m * g * h / t / (eff / 100)).toPrecision(2), e = m * g * h / (Pin * t) * 100;
      return N(`An electric motor with an input power of ${f(Pin)} W lifts ${an(m)} kg load through ${h} m in ${t} s. What is its efficiency, as a percentage? (g = 9.8 N/kg)`, e, '%',
        [`useful energy = ${m} × 9.8 × ${h} = ${S(m * g * h)} J`, `energy in = ${f(Pin)} × ${t} = ${S(Pin * t)} J`, `efficiency = ${S(m * g * h)} ÷ ${S(Pin * t)} × 100% = ${S(e)} %`], 'Compare energies (or powers) over the same time.');
    } },
    { d: 2, make(R) {
      const Ein = R.int(5, 90) * 100, eff = R.int(15, 90), wst = Ein * (1 - eff / 100);
      return N(`A device is ${eff}% efficient. It is supplied with ${Ein} J. How much energy is wasted?`, wst, 'J',
        [`useful = ${eff}% of ${Ein} = ${f(Ein * eff / 100)} J`, `wasted = ${Ein} − ${f(Ein * eff / 100)}`, `wasted = ${S(wst)} J`], 'The question asks for the wasted energy, not the useful energy.');
    } },
    { d: 3, make(R) {
      const m = R.int(45, 85), h = R.step(3, 12, 0.5), P = R.int(20, 80) * 10, t = m * g * h / P;
      return N(`A student of mass ${m} kg runs up stairs that rise ${f(h)} m. Her useful power is ${P} W. How long does it take her? (g = 9.8 N/kg)`, t, 's',
        [`energy = mgh = ${m} × 9.8 × ${f(h)} = ${S(m * g * h)} J`, `t = E ÷ P = ${S(m * g * h)} ÷ ${P}`, `t = ${S(t)} s`], 'Only the vertical height counts, not the length of the stairs.');
    } },
    { d: 1, make(R) {
      return F(R, [
        ['What is 1 watt?', '1 joule per second', ['1 joule per metre', '1 newton per second', '1 newton metre'], 'Power is the rate of energy transfer.'],
        ['What does work done measure?', 'the energy transferred by a force', ['the force needed to move an object', 'the speed of an object', 'the power of a machine'], 'Work done = energy transferred.'],
        ['A machine is 30% efficient. What happens to most of the energy supplied?', 'it is wasted, mostly as thermal energy in the surroundings', ['it is destroyed', 'it is stored in the machine for later', 'it becomes useful output'], 'Energy is conserved but dissipated.'],
        ['Why can no machine be more than 100% efficient?', 'energy cannot be created', ['machines always lose mass', 'power is always wasted as sound only', 'work done is always zero'], 'Useful output can never be more than the input.'],
        ['Two cranes lift the same load to the same height. Crane A takes less time. Which is true?', 'A has the greater power', ['A does more work', 'B has the greater power', 'they have the same power'], 'Same work in less time means more power.'],
        ['A box is carried horizontally across a room at a steady speed. How much work does the upward lifting force do on it?', 'none, as it moves at right angles to the force', ['mg × distance', 'it depends on the speed', 'the weight × time'], 'Work needs movement in the direction of the force.']
      ]);
    } }
  ]);

  /* ---------------- Energy resources ---------------- */
  G('gcse-resources', [
    { d: 1, make(R) {
      return P(R, [
        ['Which resource uses water stored behind a dam to turn turbines?', 'hydroelectric', 'The water\'s gravitational potential energy is used.'],
        ['Which resource uses the rise and fall of the sea twice a day?', 'tidal', 'Tides are caused mainly by the Moon\'s gravity.'],
        ['Which resource uses hot rocks underground to heat water into steam?', 'geothermal', 'The rocks are heated by radioactive decay inside the Earth.'],
        ['Which resource splits uranium nuclei to heat water?', 'nuclear fission', 'Fission releases energy from the nuclear store.'],
        ['Which resource burns coal, oil or gas to heat water?', 'fossil fuels', 'Burning releases energy from the chemical store.'],
        ['Which resource turns light directly into electricity with no moving parts?', 'solar cells', 'Solar cells transfer light energy straight to electrical.'],
        ['Which resource turns a turbine with moving air?', 'wind', 'Wind is moving air, caused by the Sun heating the Earth unevenly.'],
        ['Which resource burns plant material or gas from waste?', 'biofuels', 'Plants store the Sun\'s energy as chemical energy.']
      ]);
    } },
    { d: 2, make(R) {
      return F(R, [
        ['Which is a disadvantage of wind turbines?', 'they produce nothing when there is no wind', ['they release carbon dioxide', 'they make radioactive waste', 'their fuel will run out'], 'Wind is renewable but not reliable.'],
        ['Which is a disadvantage of nuclear power stations?', 'they produce radioactive waste', ['they release a lot of carbon dioxide', 'they only work in sunshine', 'they need a large dam'], 'The waste must be stored safely for a very long time.'],
        ['Which is a disadvantage of burning fossil fuels?', 'they release carbon dioxide, adding to global warming', ['they produce radioactive waste', 'they only work when windy', 'they cannot meet sudden demand'], 'Fossil fuels are also non-renewable.'],
        ['Which is a disadvantage of solar cells?', 'they give little or no output at night or in cloud', ['they release carbon dioxide when working', 'they make radioactive waste', 'their fuel runs out'], 'Solar energy is renewable but varies with time of day.'],
        ['Which is a disadvantage of hydroelectric power?', 'building the dam floods valleys and destroys habitats', ['it releases carbon dioxide when running', 'it cannot be turned on quickly', 'it produces radioactive waste'], 'It is reliable and quick to start, but has a big impact on the land.'],
        ['Which is an advantage of hydroelectric power?', 'it can start up very quickly to meet sudden demand', ['it can be built anywhere', 'it has no effect on the environment', 'it works without water'], 'Water can be released through the turbines within minutes.'],
        ['Which is an advantage of nuclear power?', 'a small mass of fuel gives a huge amount of energy, with no carbon dioxide', ['its waste is harmless', 'it is renewable', 'it is cheap to close down'], 'Fission releases far more energy per kg than burning.'],
        ['Which is a disadvantage of tidal power?', 'there are few suitable sites, and it can harm estuary habitats', ['it is unpredictable', 'it releases carbon dioxide', 'its fuel will run out'], 'Tides are predictable, but barrages change estuaries.']
      ]);
    } },
    { d: 2, make(R) {
      return F(R, [
        ['Where does the energy in coal originally come from?', 'the Sun', ['the Moon\'s gravity', 'radioactive decay inside the Earth', 'the nuclei of uranium atoms'], 'Ancient plants stored the Sun\'s energy.'],
        ['Where does the energy in the wind originally come from?', 'the Sun', ['the Moon\'s gravity', 'radioactive decay inside the Earth', 'the Earth\'s spin alone'], 'The Sun heats the Earth unevenly, making air move.'],
        ['Where does the energy of the tides originally come from?', 'the gravity of the Moon (and Sun)', ['the Sun\'s heating of the oceans', 'radioactive decay inside the Earth', 'the wind'], 'Tidal energy is one of the few not from sunlight.'],
        ['Where does geothermal energy originally come from?', 'radioactive decay inside the Earth', ['the Sun', 'the Moon\'s gravity', 'burning fossil fuels'], 'Decaying nuclei heat the rocks deep underground.'],
        ['Where does the energy in hydroelectric power originally come from?', 'the Sun, which evaporates water that falls as rain', ['the Moon\'s gravity', 'radioactive decay inside the Earth', 'the nuclei of uranium atoms'], 'The Sun lifts water by evaporation.'],
        ['Where does the energy in biofuels originally come from?', 'the Sun', ['the Moon\'s gravity', 'radioactive decay inside the Earth', 'the nuclei of uranium atoms'], 'Plants store sunlight by photosynthesis.'],
        ['Where does the energy in ocean waves originally come from?', 'the Sun, through the wind', ['the Moon\'s gravity', 'radioactive decay inside the Earth', 'the Earth\'s magnetic field'], 'Waves are made by wind, which is driven by the Sun.']
      ]);
    } },
    { d: 1, make(R) {
      const ren = ['wind', 'solar', 'tidal', 'hydroelectric', 'geothermal', 'wave', 'biofuel'], non = ['coal', 'oil', 'natural gas', 'nuclear (uranium)'];
      const isR = R.r() < 0.5, [x, y] = R.shuffle(isR ? ren : non);
      return C(R, `${x[0].toUpperCase() + x.slice(1)} is a ${isR ? 'renewable' : 'non-renewable'} energy resource. Which of these is also ${isR ? 'renewable' : 'non-renewable'}?`, y, isR ? non : ren,
        'A renewable resource is replaced naturally as fast as it is used; non-renewable ones will run out.');
    } },
    { d: 3, make(R) {
      const A = R.step(1, 20, 0.5), I = R.int(5, 10) * 100, e = R.int(15, 22), P = A * I * e / 100;
      return N(`Solar panels of total area ${f(A)} m² receive ${I} W of sunlight on each square metre. They are ${e}% efficient. What electrical power do they produce?`, P, 'W',
        [`power in = ${f(A)} × ${I} = ${S(A * I)} W`, `power out = ${e}% of ${S(A * I)}`, `= ${S(P)} W`], 'Multiply by the area first, then take the efficiency.');
    } },
    { d: 3, make(R) {
      const Pout = R.int(2, 20) * 100, e = R.int(30, 45), Pin = Pout / (e / 100);
      return N(`A power station gives out ${Pout} MW of electrical power and is ${e}% efficient. At what rate is energy released from its fuel, in MW?`, Pin, 'MW',
        ['efficiency = output ÷ input', `input = ${Pout} ÷ ${f(e / 100)}`, `input = ${S(Pin)} MW`], 'The input is bigger than the output: divide by the efficiency.');
    } }
  ]);

  /* ---------------- Pressure ---------------- */
  G('gcse-pressure', [
    { d: 1, make(R) {
      const F = R.int(10, 900), A = R.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.25, 0.5, 1.5, 2]), p = F / A;
      return N(`A force of ${F} N acts on an area of ${f(A)} m². What is the pressure?`, p, 'Pa',
        ['p = F ÷ A', `p = ${F} ÷ ${f(A)}`, `p = ${S(p)} Pa`], '1 Pa = 1 N/m².');
    } },
    { d: 2, make(R) {
      const m = R.int(40, 90), A = R.int(250, 600), p = m * g / (A * 1e-4);
      return N(`A person of mass ${m} kg stands on both feet, which touch the floor over a total area of ${A} cm². What pressure do they exert on the floor? (g = 9.8 N/kg)`, p, 'Pa',
        [`F = mg = ${m} × 9.8 = ${S(m * g)} N`, `A = ${A} cm² = ${f(A * 1e-4)} m²`, `p = ${S(m * g)} ÷ ${f(A * 1e-4)} = ${S(p)} Pa`], 'Use weight (in N), not mass, and change cm² to m² (÷ 10 000).');
    } },
    { d: 2, make(R) {
      const h = R.step(0.5, 50, 0.5), p = 1000 * g * h;
      return N(`What is the pressure due to the water at a depth of ${f(h)} m in a lake, in kPa? (density of water = 1000 kg/m³, g = 9.8 N/kg)`, p / 1000, 'kPa',
        ['Δp = ρgΔh', `Δp = 1000 × 9.8 × ${f(h)} = ${S(p)} Pa`, `= ${S(p / 1000)} kPa`], 'Liquid pressure grows with depth and density.');
    } },
    { d: 2, make(R) {
      const l = R.pick([['water', 1000], ['sea water', 1030], ['oil', 900], ['mercury', 13600]]), p = R.int(5, 300), h = p * 1000 / (l[1] * g);
      return N(`The pressure due to ${l[0]} (density ${l[1]} kg/m³) at a point is ${p} kPa. How deep is the point? (g = 9.8 N/kg)`, h, 'm',
        ['h = Δp ÷ (ρg)', `h = ${p * 1000} ÷ (${l[1]} × 9.8)`, `h = ${S(h)} m`], 'Change kPa to Pa first.');
    } },
    { d: 3, make(R) {
      const h1 = R.int(2, 20), h2 = h1 + R.int(5, 40), dp = 1030 * g * (h2 - h1);
      return N(`A diver swims down from ${h1} m to ${h2} m below the surface of the sea. By how much does the pressure on her increase, in kPa? (density of sea water = 1030 kg/m³, g = 9.8 N/kg)`, dp / 1000, 'kPa',
        [`Δh = ${h2} − ${h1} = ${h2 - h1} m`, `Δp = 1030 × 9.8 × ${h2 - h1} = ${S(dp)} Pa`, `= ${S(dp / 1000)} kPa`], 'Only the change in depth matters for the change in pressure.');
    } },
    { d: 3, make(R) {
      const h = R.int(10, 200), A = R.step(0.02, 0.5, 0.01), p = 1030 * g * h, F = p * A;
      return N(`A submarine window of area ${f(A)} m² is ${h} m below the surface of the sea. What force does the water exert on it, in kN? (density of sea water = 1030 kg/m³, g = 9.8 N/kg)`, F / 1000, 'kN',
        [`p = 1030 × 9.8 × ${h} = ${S(p)} Pa`, `F = pA = ${S(p)} × ${f(A)}`, `F = ${S(F)} N = ${S(F / 1000)} kN`], 'Find the pressure first, then force = pressure × area.');
    } },
    { d: 3, make(R) {
      const [a, b, c] = loop(() => [R.int(5, 30), R.int(5, 30), R.int(5, 30)].sort((x, y) => x - y), v => v[0] < v[2]), m = R.step(0.5, 20, 0.5), A = a * b * 1e-4, p = m * g / A;
      return N(`A block of mass ${f(m)} kg measures ${c} cm × ${b} cm × ${a} cm. What is the greatest pressure it can exert when resting on a table? (g = 9.8 N/kg)`, p, 'Pa',
        [`greatest pressure on the smallest face: ${a} cm × ${b} cm = ${f(A)} m²`, `F = ${f(m)} × 9.8 = ${S(m * g)} N`, `p = ${S(m * g)} ÷ ${f(A)} = ${S(p)} Pa`], 'The same weight on a smaller area gives a bigger pressure.');
    } },
    { d: 1, make(R) {
      return F(R, [
        ['Why does a sharp knife cut better than a blunt one?', 'the same force acts on a smaller area, giving a bigger pressure', ['the force is bigger', 'the area is bigger', 'the pressure is smaller'], 'p = F ÷ A.'],
        ['Why do snowshoes stop you sinking into snow?', 'they spread your weight over a larger area, lowering the pressure', ['they reduce your weight', 'they increase the pressure', 'they reduce your mass'], 'Bigger area, smaller pressure.'],
        ['Why is a dam built thicker at the bottom than at the top?', 'the water pressure is greater at greater depth', ['the water is colder at the bottom', 'the water is less dense at the bottom', 'the pressure is the same at all depths'], 'Pressure in a liquid increases with depth.'],
        ['In which direction does the pressure in a liquid act at a point?', 'equally in all directions', ['downwards only', 'upwards only', 'sideways only'], 'Liquid pressure pushes on every surface it touches.'],
        ['Two tanks hold water to the same depth, one wide and one narrow. How do the pressures at the bottom compare?', 'they are the same', ['the wide tank has more pressure', 'the narrow tank has more pressure', 'it depends on the mass of water only'], 'Pressure depends on depth and density, not on the shape.'],
        ['Why are drawing pins pointed?', 'a small area gives a large pressure for a small force', ['the point makes the force bigger', 'a large area gives a large pressure', 'the point reduces friction'], 'p = F ÷ A.'],
        ['Why do tractors have wide tyres?', 'to spread the weight and reduce the pressure on soft ground', ['to increase the pressure on the ground', 'to make the tractor lighter', 'to increase the speed'], 'Larger area means smaller pressure.']
      ]);
    } }
  ]);

  /* ---------------- Particles and gas pressure ---------------- */
  G('gcse-particles', [
    { d: 2, make(R) {
      const p1 = R.int(80, 300), V1 = R.int(10, 80) * 10, p2 = loop(() => R.int(60, 400), v => v !== p1), V2 = p1 * V1 / p2;
      return N(`A gas has a volume of ${V1} cm³ at a pressure of ${p1} kPa. The pressure changes to ${p2} kPa at constant temperature. What is the new volume?`, V2, 'cm³',
        ['pV = constant: p₁V₁ = p₂V₂', `V₂ = ${p1} × ${V1} ÷ ${p2}`, `V₂ = ${S(V2)} cm³`], 'Higher pressure, smaller volume (at constant temperature).');
    } },
    { d: 2, make(R) {
      const p1 = R.int(80, 200), V1 = R.int(10, 60) * 10, V2 = loop(() => R.int(5, 80) * 10, v => v !== V1), p2 = p1 * V1 / V2;
      return N(`Air in a syringe has a volume of ${V1} cm³ at ${p1} kPa. The plunger is moved until the volume is ${V2} cm³, with the temperature unchanged. What is the new pressure?`, p2, 'kPa',
        ['p₁V₁ = p₂V₂', `p₂ = ${p1} × ${V1} ÷ ${V2}`, `p₂ = ${S(p2)} kPa`], 'Squeezing a gas makes particles hit the walls more often.');
    } },
    { d: 3, make(R) {
      const p1 = R.int(90, 150), x = R.pick([10, 20, 25, 40, 50, 60, 75]), p2 = p1 / (1 - x / 100);
      return N(`A gas at ${p1} kPa is compressed at constant temperature until its volume is ${x}% smaller. What is its new pressure?`, p2, 'kPa',
        [`V₂ = ${f(1 - x / 100)} V₁`, `p₂ = ${p1} × V₁ ÷ (${f(1 - x / 100)} V₁)`, `p₂ = ${S(p2)} kPa`], `${x}% smaller means ${100 - x}% of the original volume is left.`);
    } },
    { d: 1, make(R) {
      const toK = R.r() < 0.5, t = toK ? R.int(-200, 400) : loop(() => R.int(20, 600), v => v !== 273);
      return toK ? N(`What is ${t < 0 ? '−' + (-t) : t} °C on the kelvin scale?`, t + 273, 'K', ['T (K) = θ (°C) + 273', `T = ${t < 0 ? '−' + (-t) : t} + 273 = ${t + 273} K`], 'Absolute zero, 0 K, is −273 °C.')
        : N(`What is ${t} K in degrees Celsius?`, t - 273, '°C', ['θ (°C) = T (K) − 273', `θ = ${t} − 273 = ${t < 273 ? '−' + (273 - t) : t - 273} °C`], 'Absolute zero, 0 K, is −273 °C.');
    } },
    { d: 1, make(R) {
      return F(R, [
        ['How are the particles arranged in a solid?', 'close together in a regular pattern, vibrating about fixed positions', ['close together but moving past each other', 'far apart and moving randomly', 'far apart in a regular pattern'], 'Strong forces hold them in place.'],
        ['How do particles move in a liquid?', 'close together, sliding past each other randomly', ['vibrating about fixed positions', 'far apart at high speed', 'not moving at all'], 'This is why liquids flow and take the shape of their container.'],
        ['How do particles move in a gas?', 'far apart, moving quickly and randomly', ['close together in a fixed pattern', 'close together, sliding past each other', 'not moving at all'], 'Weak forces between them let them spread out.'],
        ['What happens to the particles of a gas when it is heated?', 'their average kinetic energy increases', ['they get bigger', 'they stop moving', 'their number increases'], 'Temperature measures the average kinetic energy of the particles.'],
        ['What is absolute zero?', 'the temperature at which particles have the least possible kinetic energy', ['0 °C', 'the freezing point of water', 'the temperature at which gases expand most'], 'It is −273 °C, or 0 K.'],
        ['Why can a gas be compressed but a solid cannot easily be?', 'gas particles are far apart with space between them', ['gas particles are smaller', 'gas particles are softer', 'solids have no particles'], 'There is room to push gas particles closer.']
      ]);
    } },
    { d: 2, make(R) {
      return F(R, [
        ['How does a gas exert pressure on the walls of its container?', 'particles collide with the walls, and each collision exerts a force', ['particles stick to the walls', 'particles repel the walls from a distance', 'the walls attract the particles'], 'Pressure is the total force of collisions per unit area.'],
        ['A sealed gas is heated at constant volume. Why does its pressure rise?', 'particles move faster and hit the walls harder and more often', ['particles get bigger', 'more particles are made', 'particles move more slowly'], 'Faster particles change momentum more at each collision.'],
        ['A gas is squashed into a smaller volume at constant temperature. Why does its pressure rise?', 'particles hit each part of the walls more often', ['particles move faster', 'particles get bigger', 'particles hit the walls less often'], 'Same speed, but less space, so more frequent collisions.'],
        ['What happens to the pressure of a gas in a fixed volume when it is cooled?', 'it decreases, as particles move more slowly', ['it increases', 'it stays the same', 'it drops to zero at 0 °C'], 'Slower particles hit the walls less often and less hard.'],
        ['Smoke particles seen under a microscope jiggle randomly. What causes this?', 'collisions with fast-moving, invisible air molecules', ['convection currents', 'the smoke particles being alive', 'light hitting the smoke'], 'This is Brownian motion: evidence for moving particles.']
      ]);
    } },
    { d: 3, make(R) {
      return F(R, [
        ['Why does evaporation cool a liquid?', 'the most energetic particles escape, lowering the average kinetic energy left', ['the least energetic particles escape', 'the particles get smaller', 'heat flows in from the surroundings'], 'Temperature depends on the average kinetic energy of what remains.'],
        ['Which change makes a puddle evaporate faster?', 'a wind blowing over it', ['a lower temperature', 'a smaller surface area', 'still, humid air'], 'Moving air carries escaped particles away.'],
        ['How is evaporation different from boiling?', 'evaporation happens only at the surface and at any temperature', ['evaporation happens only at 100 °C', 'evaporation happens throughout the liquid', 'evaporation needs bubbles to form'], 'Boiling happens throughout the liquid at the boiling point.'],
        ['In Brownian motion, why do the large smoke particles move only a little?', 'they are much more massive than the air molecules hitting them', ['air molecules are bigger than smoke', 'smoke particles are not hit at all', 'gravity holds them still'], 'Many small, uneven hits give a small random push.'],
        ['Why do you feel cold after swimming, in a breeze?', 'water evaporating from your skin takes energy from it', ['water on your skin conducts heat in', 'the wind adds energy to your skin', 'water stops your skin radiating'], 'Evaporation cools the surface it leaves.']
      ]);
    } }
  ]);

  /* ---------------- Thermal expansion ---------------- */
  G('gcse-expansion', [
    { d: 1, make(R) {
      return F(R, [
        ['Why are small gaps left between sections of railway track?', 'so the rails can expand on hot days without buckling', ['to let rain drain away', 'to make the train quieter', 'to save metal'], 'Solids expand when heated.'],
        ['Why do overhead power cables sag more in summer?', 'they expand and get longer in the heat', ['they get heavier in summer', 'they contract in the heat', 'the poles shrink'], 'Hot metal expands.'],
        ['How does a liquid-in-glass thermometer work?', 'the liquid expands as it gets hotter and rises up the tube', ['the glass expands and pushes the liquid up', 'the liquid contracts as it gets hotter', 'the liquid evaporates as it heats'], 'Liquids expand more than the glass around them.'],
        ['A metal lid is stuck on a glass jar. Why does running it under hot water help?', 'the metal lid expands more than the glass', ['the glass expands more than the metal', 'the lid contracts', 'hot water makes the lid lighter'], 'Different materials expand by different amounts.'],
        ['Why does a bimetallic strip bend when heated?', 'the two metals expand by different amounts', ['both metals contract', 'one metal melts', 'the metals expand equally'], 'The metal that expands more ends up on the outside of the curve.'],
        ['Why are concrete roads laid in slabs with gaps filled with soft material?', 'so the slabs can expand in hot weather without cracking', ['to make the road quieter', 'to let water in', 'to use less concrete'], 'Expansion gaps stop damage from thermal expansion.']
      ]);
    } },
    { d: 2, make(R) {
      return F(R, [
        ['When a solid is heated, why does it expand?', 'its particles vibrate more and move slightly further apart', ['its particles get bigger', 'more particles are made', 'its particles stop moving'], 'The particles themselves do not grow.'],
        ['Which state of matter expands most for the same temperature rise?', 'gases', ['solids', 'liquids', 'all expand equally'], 'Gas particles are held by the weakest forces.'],
        ['Which state of matter expands least for the same temperature rise?', 'solids', ['gases', 'liquids', 'all expand equally'], 'Particles in a solid are held by the strongest forces.'],
        ['What happens to the density of a liquid as it is heated and expands?', 'it decreases', ['it increases', 'it stays the same', 'it becomes zero'], 'The same mass takes up more volume.'],
        ['A metal ball just fits through a ring. The ball is heated. What happens?', 'it no longer fits, as it has expanded', ['it fits more easily', 'it gets lighter', 'nothing changes'], 'The ball\'s volume increases when heated.']
      ]);
    } },
    { d: 2, make(R) {
      const L0 = R.step(2, 4, 0.1), span = R.step(10, 20, 0.5), L100 = +(L0 + span).toFixed(1), th = R.int(5, 95), L = +(L0 + span * th / 100).toFixed(1), t = 100 * (L - L0) / span;
      return N(`An unmarked thermometer's liquid column is ${f(L0)} cm long at 0 °C and ${f(L100)} cm long at 100 °C. In a beaker of water it is ${f(L)} cm long. What is the water's temperature? (Assume the column grows evenly.)`, t, '°C',
        [`length per 100 °C = ${f(L100)} − ${f(L0)} = ${f(span)} cm`, `rise = ${f(L)} − ${f(L0)} = ${S(L - L0)} cm`, `θ = ${S(L - L0)} ÷ ${f(span)} × 100 = ${S(t)} °C`], 'Measure the rise from the 0 °C length, not from the bottom of the tube.');
    } },
    { d: 3, make(R) {
      const L = R.int(10, 30), dT = R.int(15, 40), x = 0.012 * L * dT;
      return N(`A steel rail gets 0.012 mm longer for every metre of length and every 1 °C rise. How much longer does ${an(L)} m rail get when it warms by ${dT} °C, in mm?`, x, 'mm',
        ['expansion = 0.012 × length (m) × temperature rise', `= 0.012 × ${L} × ${dT}`, `= ${S(x)} mm`], 'Longer rails and bigger temperature rises both mean more expansion.');
    } },
    { d: 3, make(R) {
      return F(R, [
        ['A thermostat uses a bimetallic strip of brass and invar. Brass expands more. On heating, which way does the strip bend?', 'with brass on the outside of the curve', ['with brass on the inside of the curve', 'it stays straight', 'it bends one way then the other'], 'The longer metal is on the outside of the curve.'],
        ['A gas is heated in a balloon that can stretch. What happens to the volume and density of the gas?', 'volume increases, density decreases', ['volume increases, density increases', 'volume decreases, density decreases', 'both stay the same'], 'Same mass, bigger volume.'],
        ['Why does hot air rise above a radiator?', 'it expands, so it becomes less dense than the cooler air around it', ['hot air particles are lighter', 'hot air has more mass', 'cool air is pushed down by the radiator'], 'Expansion lowers density, which sets up convection.'],
        ['A steel bridge has one end resting on rollers. Why?', 'so the bridge can expand and contract with temperature', ['to let the bridge move in the wind', 'to save steel', 'to make the bridge level'], 'Without room to expand, the bridge would buckle.'],
        ['A glass bottle full of water is put in a freezer and cracks. Why?', 'water expands as it freezes into ice', ['water contracts as it cools', 'the glass expands in the cold', 'ice is denser than water'], 'Water is unusual: it expands on freezing.']
      ]);
    } }
  ]);

  /* ---------------- Specific and latent heat ---------------- */
  const SHC = [['water', 4200], ['aluminium', 900], ['copper', 390], ['iron', 450], ['olive oil', 2000], ['concrete', 880]];
  G('gcse-shc', [
    { d: 1, make(R) {
      const mt = R.pick(SHC), m = R.step(0.2, 3, 0.1), dT = R.int(5, 60), E = m * mt[1] * dT;
      return N(`How much energy, in kJ, is needed to raise the temperature of ${f(m)} kg of ${mt[0]} by ${dT} °C? (specific heat capacity of ${mt[0]} = ${mt[1]} J/(kg °C))`, E / 1000, 'kJ',
        ['ΔE = mcΔθ', `ΔE = ${f(m)} × ${mt[1]} × ${dT} = ${S(E)} J`, `= ${S(E / 1000)} kJ`], 'Specific heat capacity is the energy to warm 1 kg by 1 °C.');
    } },
    { d: 2, make(R) {
      const mt = R.pick(SHC), m = R.step(0.5, 2, 0.1), dT = R.int(10, 40), E = m * mt[1] * dT;
      return N(`A heater supplies ${f(E)} J to ${an(f(m))} kg block, and its temperature rises by ${dT} °C. What is the specific heat capacity of the material? (Assume no energy is lost.)`, mt[1], 'J/(kg °C)',
        ['c = ΔE ÷ (mΔθ)', `c = ${f(E)} ÷ (${f(m)} × ${dT})`, `c = ${S(mt[1])} J/(kg °C)`], 'In a real experiment energy is lost, so the measured value comes out too high.');
    } },
    { d: 2, make(R) {
      const m = R.step(0.2, 2, 0.1), th1 = R.int(12, 25), E = +(m * 4200 * R.int(10, 60)).toPrecision(3), dT = E / (m * 4200);
      return N(`${f(E / 1000)} kJ of energy is given to ${f(m)} kg of water at ${th1} °C. What is its final temperature? (c of water = 4200 J/(kg °C), no energy lost)`, th1 + dT, '°C',
        [`Δθ = ΔE ÷ (mc) = ${f(E)} ÷ (${f(m)} × 4200) = ${S(dT)} °C`, `final = ${th1} + ${S(dT)} = ${S(th1 + dT)} °C`], 'Δθ is the rise: add it to the starting temperature.');
    } },
    { d: 1, make(R) {
      const melt = R.r() < 0.5, L = melt ? 3.34e5 : 2.26e6, m = R.int(5, 80) * 10, E = m / 1000 * L;
      return N(`How much energy, in kJ, is needed to ${melt ? 'melt' : 'boil away'} ${m} g of ${melt ? 'ice at 0 °C' : 'water at 100 °C'}? (specific latent heat of ${melt ? 'fusion of ice = 3.34 × 10⁵' : 'vaporisation of water = 2.26 × 10⁶'} J/kg)`, E / 1000, 'kJ',
        ['E = mL', `E = ${f(m / 1000)} × ${f(L)} = ${S(E)} J`, `= ${S(E / 1000)} kJ`], 'There is no temperature rise while the state changes.');
    } },
    { d: 2, make(R) {
      const P = R.int(5, 30) * 100, t = R.int(2, 10) * 60, L = 2.26e6, m = +(P * t / L).toFixed(3), Lm = P * t / m;
      return N(`${an(P, 1)} W kettle is left boiling for ${t / 60} minutes and ${f(m * 1000)} g of water boils away. Estimate the specific latent heat of vaporisation of water, in J/kg.`, Lm, 'J/kg',
        [`E = Pt = ${P} × ${t} = ${S(P * t)} J`, `L = E ÷ m = ${S(P * t)} ÷ ${f(m)}`, `L = ${S(Lm)} J/kg`], 'Energy = power × time in seconds; mass in kg.');
    } },
    { d: 3, make(R) {
      const P = R.int(15, 30) * 100, m = R.step(0.5, 1.7, 0.1), th = R.int(10, 25), t = m * 4200 * (100 - th) / P;
      return N(`${an(P, 1)} W kettle holds ${f(m)} kg of water at ${th} °C. Assuming no energy is lost, how long does it take to reach 100 °C? (c of water = 4200 J/(kg °C))`, t, 's',
        [`E = mcΔθ = ${f(m)} × 4200 × ${100 - th} = ${S(m * 4200 * (100 - th))} J`, `t = E ÷ P = ${S(m * 4200 * (100 - th))} ÷ ${P}`, `t = ${S(t)} s`], 'The temperature rise is 100 − starting temperature.');
    } },
    { d: 3, make(R) {
      const m = R.step(0.1, 1, 0.05), th = R.int(5, 40), E1 = m * 3.34e5, E2 = m * 4200 * th;
      return N(`How much energy, in kJ, is needed to turn ${f(m)} kg of ice at 0 °C into water at ${th} °C? (latent heat of fusion = 3.34 × 10⁵ J/kg; c of water = 4200 J/(kg °C))`, (E1 + E2) / 1000, 'kJ',
        [`melting: ${f(m)} × 3.34 × 10⁵ = ${S(E1, 4)} J`, `warming: ${f(m)} × 4200 × ${th} = ${S(E2, 4)} J`, `total = ${S(E1 + E2, 4)} J = ${S((E1 + E2) / 1000)} kJ`], 'Melting and warming are two separate steps: add them.');
    } },
    { d: 1, make(R) {
      return F(R, [
        ['While ice is melting, its temperature stays at 0 °C. Where does the energy supplied go?', 'into breaking the bonds between particles', ['into raising the temperature', 'it is destroyed', 'into the kinetic energy of the particles'], 'Latent heat changes the state, not the temperature.'],
        ['Why is water used in central heating systems?', 'it has a high specific heat capacity, so it stores a lot of energy', ['it has a low specific heat capacity', 'it boils easily', 'it is a good electrical conductor'], 'Each kg of water carries a lot of energy per degree.'],
        ['What does specific heat capacity mean?', 'the energy needed to raise the temperature of 1 kg by 1 °C', ['the energy needed to melt 1 kg', 'the temperature at which a substance boils', 'the energy needed to raise 1 kg by 100 °C'], 'Its unit is J/(kg °C).'],
        ['What does specific latent heat of vaporisation mean?', 'the energy needed to turn 1 kg of liquid to gas with no change in temperature', ['the energy to warm 1 kg by 1 °C', 'the energy to melt 1 kg of solid', 'the temperature at which a liquid boils'], 'Its unit is J/kg.'],
        ['Two blocks of the same mass get the same energy. Block A warms more. What does that show?', 'A has the lower specific heat capacity', ['A has the higher specific heat capacity', 'A is denser', 'B has the lower specific heat capacity'], 'Lower c means a bigger rise for the same energy.'],
        ['Why does steam at 100 °C cause worse burns than water at 100 °C?', 'steam releases its latent heat when it condenses on the skin', ['steam is hotter', 'steam has a higher specific heat capacity', 'water does not transfer energy'], 'Condensing releases a lot of energy.']
      ]);
    } }
  ]);

  /* ---------------- Conduction, convection and radiation ---------------- */
  G('gcse-heat-transfer', [
    { d: 1, make(R) {
      const it = R.pick([
        ['A metal spoon in hot soup gets hot at the handle.', 'conduction'], ['A pan of water heats all the way through when only its base is heated.', 'convection'],
        ['You feel the warmth of a fire on your face from across the room.', 'radiation'], ['Energy from the Sun reaches the Earth through space.', 'radiation'],
        ['A sea breeze blows from the sea onto the land on a hot day.', 'convection'], ['The base of a saucepan passes energy to the water inside.', 'conduction'],
        ['A heater near the floor warms the whole room.', 'convection'], ['A dark car left in the sun gets very hot.', 'radiation'],
        ['A tiled floor feels colder to bare feet than a carpet.', 'conduction']
      ]);
      return C(R, `${it[0]} Which way is thermal energy mainly transferred?`, it[1], ['conduction', 'convection', 'radiation', 'evaporation'],
        { conduction: 'Conduction passes energy through a material, particle to particle.', convection: 'Convection is the movement of a warmed fluid, which carries energy with it.', radiation: 'Infrared radiation needs no medium: it crosses empty space.' }[it[1]]);
    } },
    { d: 2, make(R) {
      return F(R, [
        ['Why are metals good thermal conductors?', 'they have free electrons that carry energy quickly', ['their atoms are far apart', 'they are always hot', 'they contain trapped air'], 'In metals, free electrons add to the particle vibrations.'],
        ['Why does warm water rise in a tank?', 'it expands, becomes less dense, and is pushed up by cooler, denser water', ['heat rises', 'its particles become lighter', 'it is attracted to the surface'], 'Density differences drive convection.'],
        ['Why can convection not happen in a solid?', 'its particles cannot move from place to place', ['solids cannot be heated', 'solids are always cold', 'solids have no particles'], 'Convection needs a fluid that can flow.'],
        ['Why is a woolly jumper a good insulator?', 'it traps air, which is a poor conductor', ['wool is a metal', 'it reflects all radiation', 'it lets air flow freely'], 'Trapped air cannot set up convection currents.'],
        ['How does energy pass through a non-metal solid?', 'vibrating particles pass energy to their neighbours', ['free electrons carry it', 'the solid flows', 'infrared only'], 'This is slow, so non-metals are poor conductors.'],
        ['Why can infrared radiation travel through a vacuum?', 'it is an electromagnetic wave and needs no particles', ['it is carried by air particles', 'it travels by convection', 'it cannot travel through a vacuum'], 'All EM waves cross empty space.']
      ]);
    } },
    { d: 2, make(R) {
      return F(R, [
        ['Which surface is the best emitter of infrared radiation?', 'dull black', ['shiny silver', 'shiny white', 'polished metal'], 'Dull black surfaces are the best emitters and absorbers.'],
        ['Which surface is the best absorber of infrared radiation?', 'dull black', ['shiny silver', 'shiny white', 'polished metal'], 'Good emitters are also good absorbers.'],
        ['Which surface is the best reflector of infrared radiation?', 'shiny silver', ['dull black', 'matt grey', 'dark green'], 'Shiny surfaces are poor absorbers and emitters.'],
        ['Why are houses in hot countries often painted white?', 'light surfaces reflect more radiation, so they absorb less', ['white surfaces emit more radiation', 'white paint conducts heat away', 'white surfaces absorb more radiation'], 'Less absorption keeps the house cooler.'],
        ['Why are solar water heater panels painted dull black?', 'to absorb as much radiation as possible', ['to reflect radiation', 'to reduce conduction', 'to stop convection'], 'Dull black is the best absorber.'],
        ['Two identical cans of hot water, one dull black and one shiny, cool down. Which cools faster?', 'the dull black can', ['the shiny can', 'both at the same rate', 'neither cools'], 'Dull black emits radiation faster.'],
        ['Which change makes a hot object emit infrared radiation faster?', 'raising its surface temperature', ['making its surface shinier', 'reducing its surface area', 'putting it in a vacuum'], 'Hotter surfaces, larger areas and darker colours all emit more.']
      ]);
    } },
    { d: 3, make(R) {
      return F(R, [
        ['A vacuum flask has a vacuum between two glass walls. What does the vacuum stop?', 'conduction and convection', ['radiation only', 'conduction only', 'all three'], 'No particles means no conduction or convection.'],
        ['Why are the inside walls of a vacuum flask silvered?', 'to reduce energy transfer by radiation', ['to reduce conduction', 'to reduce convection', 'to make it look clean'], 'Shiny surfaces reflect infrared radiation.'],
        ['Why is the freezer box at the top of an old-style fridge?', 'cold, dense air sinks and sets up a convection current through the fridge', ['cold air rises', 'it is easier to reach', 'it stops conduction'], 'Cooling at the top drives convection.'],
        ['Why does double glazing reduce energy loss?', 'the gap holds a gas or vacuum, which conducts poorly', ['glass is a good conductor', 'two panes reflect all infrared', 'it increases convection'], 'Thin gaps also limit convection.'],
        ['Why is the heating element of a kettle at the bottom?', 'heated water rises, setting up convection through all the water', ['hot water sinks', 'it is safer there', 'water conducts heat well'], 'Convection carries energy upwards.'],
        ['On a cold day, a metal bench feels colder than a wooden one at the same temperature. Why?', 'metal conducts energy away from your hand faster', ['metal is colder', 'wood is warmer', 'metal radiates cold'], 'Both are at the same temperature; the difference is the rate of conduction.'],
        ['Why does the Earth stay warm at night under cloud but get cold under a clear sky?', 'cloud absorbs and re-emits infrared radiation back to the ground', ['cloud stops convection', 'cloud conducts heat downwards', 'clear skies add cold'], 'Infrared from the ground escapes through a clear sky.']
      ]);
    } },
    { d: 1, make(R) {
      return F(R, [
        ['Which method of thermal energy transfer can happen in a vacuum?', 'radiation', ['conduction', 'convection', 'evaporation'], 'Only electromagnetic waves cross empty space.'],
        ['Which method of thermal energy transfer needs a fluid that can flow?', 'convection', ['conduction', 'radiation', 'reflection'], 'Convection moves the warmed fluid itself.'],
        ['Which material is the best thermal conductor?', 'copper', ['wood', 'air', 'plastic'], 'Metals conduct best.'],
        ['Which material is the poorest thermal conductor?', 'air', ['copper', 'iron', 'aluminium'], 'Gases have widely spaced particles.'],
        ['What kind of radiation carries most thermal energy from a hot object at room temperature?', 'infrared', ['ultraviolet', 'X-rays', 'microwaves'], 'Warm objects emit mostly infrared.']
      ]);
    } }
  ]);

  /* ---------------- Waves ---------------- */
  G('gcse-waves', [
    { d: 1, make(R) {
      const o = R.pick([['A water wave', 0.5, 5, 0.1, 0.5, 4, 0.1], ['A sound wave in air', 50, 2000, 10, 0, 0, 0], ['A wave on a rope', 1, 10, 0.5, 0.5, 3, 0.1]]);
      const fr = R.step(o[1], o[2], o[3]), lam = o[4] ? R.step(o[4], o[5], o[6]) : +(340 / fr).toPrecision(3), v = fr * lam;
      return N(`${o[0]} has a frequency of ${f(fr)} Hz and a wavelength of ${f(lam)} m. What is its speed?`, v, 'm/s',
        ['v = fλ', `v = ${f(fr)} × ${f(lam)}`, `v = ${S(v)} m/s`], 'Wave speed = frequency × wavelength.');
    } },
    { d: 1, make(R) {
      const v = R.pick([330, 340, 1500, 5000]), fr = R.pick([100, 200, 250, 400, 500, 800, 1000, 2000, 5000]), lam = v / fr;
      const med = { 330: 'air', 340: 'air', 1500: 'water', 5000: 'steel' }[v];
      return N(`Sound travels at ${v} m/s in ${med}. What is the wavelength of ${an(fr)} Hz sound in ${med}?`, lam, 'm',
        ['λ = v ÷ f', `λ = ${v} ÷ ${fr}`, `λ = ${S(lam)} m`], 'Higher frequency, shorter wavelength, at the same speed.');
    } },
    { d: 1, make(R) {
      const toT = R.r() < 0.5;
      if (toT) { const fr = R.pick([2, 4, 5, 8, 10, 20, 25, 40, 50, 100, 200, 250, 500]); return N(`A wave has a frequency of ${fr} Hz. What is its period, in s?`, 1 / fr, 's', ['T = 1 ÷ f', `T = 1 ÷ ${fr}`, `T = ${S(1 / fr)} s`], 'Period is the time for one complete wave.'); }
      const T = R.pick([0.5, 1, 2, 2.5, 4, 5, 8, 10, 20]); return N(`A wave has a period of ${T} ms. What is its frequency, in Hz?`, 1000 / T, 'Hz', [`T = ${T} ms = ${f(T / 1000)} s`, `f = 1 ÷ ${f(T / 1000)}`, `f = ${S(1000 / T)} Hz`], 'Change ms to s first.');
    } },
    { d: 2, make(R) {
      const k = R.int(5, 40), t = R.int(5, 20), lam = R.step(0.5, 4, 0.1), fr = k / t, v = fr * lam;
      return N(`${k} waves pass a buoy in ${t} s. The waves are ${f(lam)} m apart (crest to crest). What is the speed of the waves?`, v, 'm/s',
        [`f = ${k} ÷ ${t} = ${S(fr)} Hz`, `v = fλ = ${S(fr)} × ${f(lam)}`, `v = ${S(v)} m/s`], 'Frequency is the number of waves per second.');
    } },
    { d: 2, make(R) {
      const k = R.int(2, 6), lam = R.step(1, 8, 0.5), D = k * lam, fr = R.int(2, 20), v = fr * lam / 100;
      return N(`In a ripple tank, ${k} complete waves span ${f(D)} cm. The dipper vibrates at ${fr} Hz. What is the wave speed, in m/s?`, v, 'm/s',
        [`λ = ${f(D)} ÷ ${k} = ${S(lam)} cm = ${S(lam / 100)} m`, `v = fλ = ${fr} × ${S(lam / 100)}`, `v = ${S(v)} m/s`], 'Divide the span by the number of waves, and change cm to m.');
    } },
    { d: 3, make(R) {
      const v1 = R.step(0.2, 0.5, 0.01), lam1 = R.step(1.5, 4, 0.1), v2 = +(v1 * R.step(0.4, 0.8, 0.05)).toFixed(2), fr = v1 / (lam1 / 100), lam2 = v2 / fr * 100;
      return N(`Water waves in a ripple tank travel at ${f(v1)} m/s with a wavelength of ${f(lam1)} cm. They pass into shallower water, where they travel at ${f(v2)} m/s. What is their wavelength in the shallow water, in cm?`, lam2, 'cm',
        [`f stays the same: f = ${f(v1)} ÷ ${f(lam1 / 100)} = ${S(fr)} Hz`, `λ = v ÷ f = ${f(v2)} ÷ ${S(fr)} = ${S(lam2 / 100)} m`, `λ = ${S(lam2)} cm`], 'The frequency is set by the source and does not change on refraction.');
    } },
    { d: 1, make(R) {
      return F(R, [
        ['Which of these is a longitudinal wave?', 'sound', ['light', 'radio waves', 'water ripples'], 'In sound the particles vibrate along the direction the wave travels.'],
        ['Which of these is a transverse wave?', 'light', ['sound', 'ultrasound', 'a compression wave on a slinky'], 'All electromagnetic waves are transverse.'],
        ['In a transverse wave, how do the particles move?', 'at right angles to the direction the wave travels', ['along the direction the wave travels', 'they travel with the wave', 'in circles only'], 'Think of a rope flicked up and down.'],
        ['In a longitudinal wave, how do the particles move?', 'back and forth along the direction the wave travels', ['at right angles to the direction of travel', 'they travel with the wave', 'they do not move'], 'Think of a slinky pushed and pulled.'],
        ['What do waves transfer from place to place?', 'energy, without transferring matter', ['matter, without energy', 'both matter and energy', 'only particles'], 'The medium vibrates about fixed points.'],
        ['What is a compression in a sound wave?', 'a region where particles are close together', ['a region where particles are far apart', 'the top of a crest', 'the point of zero displacement'], 'Rarefactions are where they are spread out.']
      ]);
    } },
    { d: 2, make(R) {
      return F(R, [
        ['What is the amplitude of a wave?', 'the maximum displacement from the rest position', ['the distance from crest to trough', 'the distance between crests', 'the number of waves per second'], 'Crest to trough is twice the amplitude.'],
        ['What is the wavelength of a wave?', 'the distance between one crest and the next', ['the height of a crest', 'the number of waves per second', 'the time for one wave'], 'Or any two matching points on neighbouring waves.'],
        ['What is the frequency of a wave?', 'the number of waves passing a point each second', ['the distance between crests', 'the height of the wave', 'the speed of the wave'], 'Measured in hertz (Hz).'],
        ['What is a wavefront?', 'a line joining matching points, such as crests, on a wave', ['the front edge of the medium', 'the first wave made', 'the direction of travel'], 'Wavefronts are one wavelength apart.'],
        ['Water waves pass from deep to shallow water. What happens to them?', 'they slow down and their wavelength gets shorter', ['they speed up', 'their frequency changes', 'their wavelength gets longer'], 'Frequency stays the same, so λ falls with v.'],
        ['When does a wave diffract most through a gap?', 'when the gap is about the same size as the wavelength', ['when the gap is much bigger than the wavelength', 'when the wave is very fast', 'when the amplitude is large'], 'Narrow gaps spread waves out most.']
      ]);
    } },
    { d: 3, make(R) {
      const lam = R.step(1, 3, 0.5), gap = R.pick([lam, lam * 10, lam * 20]), most = gap === lam;
      return C(R, `Water waves of wavelength ${f(lam)} cm pass through a gap ${f(gap)} cm wide. What happens to the waves beyond the gap?`,
        most ? 'they spread out a lot' : 'they spread out only a little at the edges', most ? ['they spread out only a little at the edges', 'they stop completely', 'their wavelength gets much shorter'] : ['they spread out a lot', 'they stop completely', 'their wavelength gets much shorter'],
        'Diffraction is greatest when the gap is close to the wavelength; the wavelength does not change.');
    } }
  ]);

  /* ---------------- Reflection and refraction ---------------- */
  const MED = [['glass', 1.5], ['water', 1.33], ['Perspex', 1.49], ['diamond', 2.42], ['crown glass', 1.52], ['flint glass', 1.62]];
  G('gcse-reflection-refraction', [
    { d: 1, make(R) {
      const th = loop(() => R.int(10, 80), v => v !== 45), r = 90 - th;
      return N(`A ray of light hits a plane mirror. The angle between the ray and the mirror surface is ${th}°. What is the angle of reflection?`, r, '°',
        ['angles are measured from the normal', `angle of incidence = 90° − ${th}° = ${r}°`, `angle of reflection = angle of incidence = ${r}°`], 'Measure angles from the normal, not from the mirror.');
    } },
    { d: 2, make(R) {
      const i = R.int(20, 70), nt = R.step(1.3, 1.7, 0.01), r = Math.round(rad(Math.asin(Math.sin(deg(i)) / nt))), n = Math.sin(deg(i)) / Math.sin(deg(r));
      return N(`A ray of light passes from air into a plastic block. The angle of incidence is ${i}° and the angle of refraction is ${r}°. What is the refractive index of the plastic?`, n, '',
        ['n = sin i ÷ sin r', `n = sin ${i}° ÷ sin ${r}° = ${S(Math.sin(deg(i)), 4)} ÷ ${S(Math.sin(deg(r)), 4)}`, `n = ${S(n)}`], 'Use the sines of the angles, not the angles themselves.');
    } },
    { d: 2, make(R) {
      const m = R.pick(MED), i = R.int(15, 75), r = rad(Math.asin(Math.sin(deg(i)) / m[1]));
      return N(`Light enters ${m[0]} (refractive index ${m[1]}) from air at an angle of incidence of ${i}°. What is the angle of refraction?`, r, '°',
        ['sin r = sin i ÷ n', `sin r = sin ${i}° ÷ ${m[1]} = ${S(Math.sin(deg(i)) / m[1])}`, `r = ${S(r)}°`], 'Light bends towards the normal as it slows down entering the denser medium.');
    } },
    { d: 2, make(R) {
      const m = R.pick(MED), cc = rad(Math.asin(1 / m[1]));
      return N(`What is the critical angle for light passing from ${m[0]} (refractive index ${m[1]}) into air?`, cc, '°',
        ['n = 1 ÷ sin c, so sin c = 1 ÷ n', `sin c = 1 ÷ ${m[1]} = ${S(1 / m[1])}`, `c = ${S(cc)}°`], 'The bigger the refractive index, the smaller the critical angle.');
    } },
    { d: 3, make(R) {
      const cc = R.int(24, 49), n = 1 / Math.sin(deg(cc));
      return N(`The critical angle for light in a transparent plastic is ${cc}°. What is the refractive index of the plastic?`, n, '',
        ['n = 1 ÷ sin c', `n = 1 ÷ sin ${cc}° = 1 ÷ ${S(Math.sin(deg(cc)), 4)}`, `n = ${S(n)}`], 'The critical angle is the angle of incidence that gives a 90° angle of refraction.');
    } },
    { d: 3, make(R) {
      const m = R.pick(MED), v = c0 / m[1];
      return N(`The refractive index of ${m[0]} is ${m[1]}. What is the speed of light in ${m[0]}? (speed of light in a vacuum = 3.0 × 10⁸ m/s)`, v, 'm/s',
        ['n = speed in vacuum ÷ speed in medium', `v = 3.0 × 10⁸ ÷ ${m[1]}`, `v = ${S(v)} m/s`], 'Light is slower in a denser medium, so v is less than 3.0 × 10⁸ m/s.');
    } },
    { d: 2, make(R) {
      const m = R.pick(MED), cc = rad(Math.asin(1 / m[1])), cs = R.pick(['tir', 'tir', 'out', 'out', 'zero']);
      const i = cs === 'zero' ? 0 : cs === 'tir' ? Math.min(85, Math.ceil(cc) + R.int(4, 20)) : Math.max(5, Math.floor(cc) - R.int(4, 15));
      const o = ['it is totally internally reflected', 'it leaves, bending away from the normal', 'it leaves, bending towards the normal', 'it leaves without changing direction'];
      const k = cs === 'tir' ? 0 : cs === 'out' ? 1 : 3;
      return C(R, `A ray of light inside a block of ${m[0]} (refractive index ${m[1]}) hits the ${m[0]}–air surface with an angle of incidence of ${i}°. What happens to the ray?`, o[k], o.filter((x, j) => j !== k),
        `The critical angle is ${S(cc)}°: above it the ray is totally internally reflected; along the normal it does not bend.`);
    } },
    { d: 1, make(R) {
      return F(R, [
        ['Which describes the image in a plane mirror?', 'virtual, upright, the same size, as far behind the mirror as the object is in front', ['real, inverted, the same size', 'virtual, inverted, smaller', 'real, upright, larger'], 'Plane mirror images cannot be put on a screen.'],
        ['What does the law of reflection say?', 'angle of incidence = angle of reflection', ['angle of incidence = angle of refraction', 'the reflected ray is parallel to the mirror', 'angle of reflection = 90°'], 'Both measured from the normal.'],
        ['What is the normal?', 'a line at 90° to the surface where the ray hits it', ['the surface of the mirror', 'the reflected ray', 'a ray parallel to the surface'], 'All angles of incidence, reflection and refraction are measured from it.'],
        ['Why does light bend when it enters glass at an angle?', 'it slows down', ['it speeds up', 'its frequency changes', 'it is reflected'], 'A change of speed at an angle changes the direction.'],
        ['What two conditions are needed for total internal reflection?', 'light going into a less dense medium, at an angle bigger than the critical angle', ['light going into a denser medium, at any angle', 'light at an angle smaller than the critical angle', 'light hitting a mirror at 90°'], 'Both must be true.'],
        ['How do optical fibres carry light along a bent path?', 'by repeated total internal reflection', ['by refraction out of the fibre', 'by diffraction', 'by absorbing and re-emitting light'], 'The light hits the walls above the critical angle.'],
        ['Light passes from glass into air at an angle. Which way does it bend?', 'away from the normal', ['towards the normal', 'it does not bend', 'back into the glass always'], 'It speeds up as it leaves the glass.']
      ]);
    } }
  ]);

  /* ---------------- Thin lenses ---------------- */
  G('gcse-lenses', [
    { d: 1, make(R) {
      const h = R.step(1, 5, 0.5), H = loop(() => R.step(0.5, 12, 0.5), v => v !== h), M = H / h;
      return N(`An object ${f(h)} cm tall forms an image ${f(H)} cm tall through a lens. What is the magnification?`, M, '',
        ['magnification = image height ÷ object height', `= ${f(H)} ÷ ${f(h)}`, `= ${S(M)}`], 'Magnification has no unit; less than 1 means the image is smaller.');
    } },
    { d: 2, make(R) {
      const M = loop(() => R.step(0.2, 4, 0.1), v => v !== 1), h = R.step(1, 6, 0.5), H = M * h;
      return N(`A lens gives a magnification of ${f(M)}. The object is ${f(h)} cm tall. How tall is the image?`, H, 'cm',
        ['image height = magnification × object height', `= ${f(M)} × ${f(h)}`, `= ${S(H)} cm`], 'Multiply by the magnification.');
    } },
    { d: 2, make(R) {
      const fl = R.int(5, 20), cs = R.int(0, 3);
      const u = [2 * fl + R.int(3, 20), 2 * fl, fl + R.int(1, Math.max(1, fl - 1)), R.int(1, fl - 1)][cs];
      const o = ['real, inverted and diminished', 'real, inverted and the same size', 'real, inverted and enlarged', 'virtual, upright and enlarged'];
      return C(R, `An object is placed ${u} cm from a converging lens of focal length ${fl} cm. What is the image like?`, o[cs], o.filter((x, j) => j !== cs),
        'Beyond 2F: diminished; at 2F: same size; between F and 2F: enlarged; inside F: virtual, like a magnifying glass.');
    } },
    { d: 1, make(R) {
      return F(R, [
        ['A ray parallel to the principal axis passes through a converging lens. Where does it go?', 'through the principal focus on the other side', ['straight on without bending', 'back through the focus on the same side', 'parallel to the axis'], 'That is the definition of the principal focus.'],
        ['A ray passes through the centre of a thin lens. What happens to it?', 'it carries on in a straight line', ['it bends towards the axis', 'it bends away from the axis', 'it is reflected'], 'At the centre the lens faces are parallel.'],
        ['What is the focal length of a lens?', 'the distance from the centre of the lens to the principal focus', ['the thickness of the lens', 'the distance from the object to the image', 'the width of the lens'], 'A fatter converging lens has a shorter focal length.'],
        ['What is a real image?', 'one that can be formed on a screen, where rays actually meet', ['one that is always upright', 'one that only appears to come from a point', 'one that is always enlarged'], 'Virtual images cannot be put on a screen.'],
        ['What does a diverging lens do to parallel rays?', 'spreads them out as if from a focus on the same side', ['brings them to a focus', 'keeps them parallel', 'reflects them back'], 'Diverging lenses are thinner in the middle.'],
        ['Which kind of lens is thicker in the middle than at the edges?', 'converging', ['diverging', 'both kinds', 'neither'], 'Converging lenses bring parallel light to a focus.']
      ]);
    } },
    { d: 3, make(R) {
      return F(R, [
        ['A magnifying glass is a converging lens. Where must the object be?', 'closer to the lens than the principal focus', ['beyond 2F', 'exactly at 2F', 'between F and 2F'], 'Inside F the image is virtual, upright and enlarged.'],
        ['A camera makes a small, real image of a distant scene. Where is the object?', 'beyond 2F', ['inside F', 'exactly at F', 'between F and 2F'], 'Beyond 2F the image is real, inverted and diminished.'],
        ['A projector makes a large, real image on a screen. Where is the slide?', 'between F and 2F', ['beyond 2F', 'inside F', 'exactly at 2F'], 'Between F and 2F the image is real, inverted and enlarged.'],
        ['Which lens corrects short sight?', 'a diverging lens', ['a converging lens', 'a plane mirror', 'a prism'], 'It spreads light so it focuses further back, on the retina.'],
        ['Which lens corrects long sight?', 'a converging lens', ['a diverging lens', 'a plane mirror', 'a prism'], 'It adds converging power so light focuses on the retina.'],
        ['A short-sighted eye focuses light from distant objects where?', 'in front of the retina', ['behind the retina', 'on the retina', 'on the lens'], 'A diverging lens moves the focus back onto the retina.'],
        ['An object is moved from 3F towards 2F of a converging lens. What happens to the image?', 'it moves further from the lens and gets bigger', ['it moves closer and gets smaller', 'it becomes virtual', 'it stays the same'], 'Closer objects give more distant, larger real images.']
      ]);
    } },
    { d: 3, make(R) {
      const o = R.pick([['a tree', 4, 15], ['a building', 10, 60], ['a person', 1.5, 1.9]]), Hm = R.step(o[1], o[2], 0.1), hcm = R.step(0.5, 3, 0.1), M = hcm / 100 / Hm;
      return N(`A camera forms an image ${f(hcm)} cm tall of ${o[0]} ${f(Hm)} m tall. What is the magnification?`, M, '',
        [`image height = ${f(hcm)} cm = ${f(hcm / 100)} m`, `magnification = ${f(hcm / 100)} ÷ ${f(Hm)}`, `= ${S(M)}`], 'Both heights must be in the same unit.');
    } }
  ]);

  /* ---------------- Electromagnetic spectrum ---------------- */
  const EM = ['radio waves', 'microwaves', 'infrared', 'visible light', 'ultraviolet', 'X-rays', 'gamma rays'];
  G('gcse-em-spectrum', [
    { d: 1, make(R) {
      const ids = R.shuffle([0, 1, 2, 3, 4, 5, 6]).slice(0, 4), ask = R.pick(['highest frequency', 'lowest frequency', 'longest wavelength', 'shortest wavelength']);
      const hi = ask === 'highest frequency' || ask === 'shortest wavelength', k = hi ? Math.max(...ids) : Math.min(...ids);
      return C(R, `Of ${ids.map(i => EM[i]).join(', ')}, which has the ${ask}?`, EM[k], ids.filter(i => i !== k).map(i => EM[i]),
        'In order of rising frequency (falling wavelength): radio, microwaves, infrared, visible, ultraviolet, X-rays, gamma.');
    } },
    { d: 1, make(R) {
      const it = R.pick([[0, 'broadcasting radio and television, and radio astronomy'], [1, 'satellite television, mobile phones and microwave ovens'], [2, 'remote controls, thermal imaging and electric grills'], [3, 'vision, photography and lighting'], [4, 'security marking and sterilising water'], [5, 'medical scanning of bones and airport security scanners'], [6, 'sterilising food and medical equipment, and treating cancer'], [2, 'intruder alarms and optical fibre links'], [4, 'detecting fake banknotes with fluorescent ink']]);
      return C(R, `Which part of the electromagnetic spectrum is used for ${it[1]}?`, EM[it[0]], EM.filter((x, i) => i !== it[0]), 'Each part of the spectrum has uses that match its properties.');
    } },
    { d: 2, make(R) {
      return F(R, [
        ['Which is a danger of too much ultraviolet radiation?', 'damage to skin cells and eyes, which can lead to skin cancer', ['heating of internal body tissue', 'it has no effect on people', 'burning of the skin by infrared only'], 'UV damages the surface cells.'],
        ['Which is a danger of too much infrared radiation?', 'skin burns', ['mutation of DNA deep in the body', 'heating of tissue only inside the body', 'it has no effect on people'], 'Infrared is absorbed by the skin and heats it.'],
        ['Which is a danger of X-rays and gamma rays?', 'they can damage cells and cause mutations and cancer', ['they only cause mild skin burns', 'they only warm the body', 'they have no effect on cells'], 'They are ionising.'],
        ['Which is a danger of microwaves?', 'heating of internal body tissue', ['skin cancer from surface damage', 'mutation of DNA', 'they have no effect'], 'Microwaves can penetrate and heat water inside tissue.'],
        ['Why do radiographers stand behind a lead screen when taking X-rays?', 'to reduce their exposure to ionising radiation', ['to see the image better', 'to keep the X-rays warm', 'X-rays cannot pass through air'], 'Lead absorbs X-rays.']
      ]);
    } },
    { d: 2, make(R) {
      const fr = R.step(88, 108, 0.1), lam = c0 / (fr * 1e6);
      return N(`A radio station broadcasts at ${f(fr)} MHz. What is the wavelength of its waves? (c = 3.0 × 10⁸ m/s)`, lam, 'm',
        [`f = ${f(fr)} × 10⁶ Hz`, `λ = c ÷ f = 3.0 × 10⁸ ÷ ${f(fr * 1e6)}`, `λ = ${S(lam)} m`], '1 MHz = 10⁶ Hz.');
    } },
    { d: 2, make(R) {
      const lam = R.step(1, 30, 0.5), fr = c0 / (lam / 100) / 1e9;
      return N(`Microwaves have a wavelength of ${f(lam)} cm. What is their frequency, in GHz? (c = 3.0 × 10⁸ m/s)`, fr, 'GHz',
        [`λ = ${f(lam / 100)} m`, `f = c ÷ λ = 3.0 × 10⁸ ÷ ${f(lam / 100)} = ${S(fr * 1e9)} Hz`, `f = ${S(fr)} GHz`], '1 GHz = 10⁹ Hz; change cm to m first.');
    } },
    { d: 3, make(R) {
      const d = R.int(5, 300), t = 2 * d * 1000 / c0 * 1e6;
      return N(`A radar pulse is reflected from an aircraft ${d} km away. How long after it is sent does the echo return, in µs? (c = 3.0 × 10⁸ m/s)`, t, 'µs',
        [`distance there and back = 2 × ${d} km = ${f(2 * d * 1000)} m`, `t = ${f(2 * d * 1000)} ÷ 3.0 × 10⁸ = ${S(t / 1e6)} s`, `t = ${S(t)} µs`], 'The pulse goes there and back: double the distance.');
    } },
    { d: 3, make(R) {
      const fr = R.step(4.3, 7.5, 0.1), lam = c0 / (fr * 1e14) * 1e9;
      return N(`Visible light has a frequency of ${f(fr)} × 10¹⁴ Hz. What is its wavelength, in nm? (c = 3.0 × 10⁸ m/s)`, lam, 'nm',
        [`λ = c ÷ f = 3.0 × 10⁸ ÷ ${f(fr)} × 10¹⁴`, `λ = ${S(lam / 1e9)} m`, `λ = ${S(lam)} nm`], '1 nm = 10⁻⁹ m.');
    } },
    { d: 2, make(R) {
      return F(R, [
        ['What do all electromagnetic waves have in common?', 'they travel at the same speed in a vacuum', ['they have the same frequency', 'they have the same wavelength', 'they are all ionising'], 'All travel at 3.0 × 10⁸ m/s in a vacuum.'],
        ['Which statement is true of every electromagnetic wave?', 'it is transverse and can travel through a vacuum', ['it is longitudinal', 'it needs a medium to travel through', 'it can be heard'], 'EM waves are transverse.'],
        ['Which electromagnetic waves are ionising?', 'ultraviolet, X-rays and gamma rays', ['radio waves and microwaves', 'infrared and visible light', 'all of them'], 'High-frequency waves carry enough energy to ionise.'],
        ['Visible light is split into colours. Which colour has the highest frequency?', 'violet', ['red', 'green', 'yellow'], 'Violet has the shortest wavelength.'],
        ['Visible light is split into colours. Which colour has the longest wavelength?', 'red', ['violet', 'blue', 'green'], 'Red is next to infrared.'],
        ['What is the speed of electromagnetic waves in a vacuum?', '3.0 × 10⁸ m/s', ['340 m/s', '3.0 × 10⁶ m/s', '1500 m/s'], 'This is the speed of light.']
      ]);
    } }
  ]);

  /* ---------------- Sound ---------------- */
  G('gcse-sound', [
    { d: 1, make(R) {
      const v = R.pick([330, 340]), t = R.step(0.2, 3, 0.1), d = v * t / 2;
      return N(`A student claps in front of a cliff and hears the echo ${f(t)} s later. The speed of sound is ${v} m/s. How far away is the cliff?`, d, 'm',
        [`distance there and back = ${v} × ${f(t)} = ${S(v * t)} m`, `distance to cliff = ${S(v * t)} ÷ 2`, `= ${S(d)} m`], 'The echo goes there and back: halve the distance.');
    } },
    { d: 2, make(R) {
      const d = R.int(50, 400), v = R.int(320, 350), t = +(2 * d / v).toFixed(2), vv = 2 * d / t;
      return N(`A student stands ${d} m from a large wall and claps. The echo is heard ${f(t)} s later. What is the speed of sound?`, vv, 'm/s',
        [`distance travelled = 2 × ${d} = ${2 * d} m`, `v = ${2 * d} ÷ ${f(t)}`, `v = ${S(vv)} m/s`], 'Sound travels to the wall and back.');
    } },
    { d: 2, make(R) {
      const t = R.step(0.02, 0.4, 0.01), x = R.pick([['the sea bed', 'sea water', 1500, 1, 's'], ['a shoal of fish', 'sea water', 1500, 1, 's'], ['the back of an organ', 'body tissue', 1540, 1000, 'ms']]);
      const tt = x[3] === 1 ? R.step(0.1, 2, 0.05) : R.step(0.02, 0.2, 0.01), d = x[2] * (tt / x[3]) / 2;
      return N(`An ultrasound pulse reflects from ${x[0]}. The echo returns ${f(tt)} ${x[4]} after the pulse is sent. The speed of sound in ${x[1]} is ${x[2]} m/s. How far away is it?`, x[3] === 1 ? d : d * 100, x[3] === 1 ? 'm' : 'cm',
        [`time one way = ${f(tt)} ÷ 2 = ${S(tt / 2)} ${x[4]}`, `d = ${x[2]} × ${S(tt / x[3] / 2)} s`, x[3] === 1 ? `d = ${S(d)} m` : `d = ${S(d)} m = ${S(d * 100)} cm`], 'Use half the echo time.');
    } },
    { d: 1, make(R) {
      const fr = R.pick([5, 10, 15, 50, 200, 1000, 5000, 12000, 18000, 25000, 40000, 100000, 2000000]);
      const k = fr < 20 ? 1 : fr <= 20000 ? 0 : 2, o = ['it can be heard by a healthy human', 'it is too low to be heard (infrasound)', 'it is ultrasound, too high to be heard', 'it is not a sound wave'];
      return C(R, `A sound has a frequency of ${f(fr)} Hz. Which is true?`, o[k], o.filter((x, j) => j !== k), 'Healthy human hearing runs from about 20 Hz to 20 000 Hz.');
    } },
    { d: 2, make(R) {
      const t = R.step(1, 9, 0.5), v = R.pick([330, 340]), d = v * t;
      return N(`A flash of lightning is seen and the thunder is heard ${f(t)} s later. The speed of sound is ${v} m/s. How far away is the storm, in km?`, d / 1000, 'km',
        ['light arrives almost at once', `d = ${v} × ${f(t)} = ${S(d)} m`, `d = ${S(d / 1000)} km`], 'This is one way only: no halving.');
    } },
    { d: 2, make(R) {
      return F(R, [
        ['A note gets louder. What has changed?', 'its amplitude has increased', ['its frequency has increased', 'its wavelength has decreased', 'its speed has increased'], 'Loudness depends on amplitude.'],
        ['A note gets higher in pitch. What has changed?', 'its frequency has increased', ['its amplitude has increased', 'its speed has increased', 'its wavelength has increased'], 'Pitch depends on frequency.'],
        ['Why can sound not travel through outer space?', 'there are no particles to pass on the vibrations', ['space is too cold', 'sound is too slow', 'there is no light in space'], 'Sound needs a medium.'],
        ['In which medium does sound travel fastest?', 'a solid such as steel', ['air', 'water', 'a vacuum'], 'Particles are closest and most tightly linked in solids.'],
        ['What is an echo?', 'a reflected sound wave', ['a refracted sound wave', 'a sound that has been absorbed', 'a louder copy made by the ear'], 'Hard, flat surfaces reflect sound well.'],
        ['Why is ultrasound used to scan babies in the womb instead of X-rays?', 'it is not ionising, so it is safer', ['it travels faster than X-rays', 'it makes sharper images of bone', 'it can travel through a vacuum'], 'Ultrasound reflects at boundaries between tissues.']
      ]);
    } },
    { d: 3, make(R) {
      const fr = R.step(1, 10, 0.5), v = 1540, lam = v / (fr * 1e6) * 1000;
      return N(`A medical scanner uses ultrasound of frequency ${f(fr)} MHz. The speed of sound in body tissue is 1540 m/s. What is the wavelength in the tissue, in mm?`, lam, 'mm',
        [`λ = v ÷ f = 1540 ÷ ${f(fr * 1e6)}`, `λ = ${S(lam / 1000)} m`, `λ = ${S(lam)} mm`], '1 MHz = 10⁶ Hz; the tiny wavelength lets it show fine detail.');
    } },
    { d: 3, make(R) {
      const d1 = R.int(40, 200), d2 = d1 + R.int(40, 200), v = R.pick([330, 340]), dt = 2 * (d2 - d1) / v;
      return N(`A student stands between two cliffs, ${d1} m from one and ${d2} m from the other, and claps once. The speed of sound is ${v} m/s. What is the time between the two echoes she hears?`, dt, 's',
        [`first echo: 2 × ${d1} ÷ ${v} = ${S(2 * d1 / v)} s`, `second echo: 2 × ${d2} ÷ ${v} = ${S(2 * d2 / v)} s`, `gap = ${S(dt)} s`], 'Each echo travels there and back.');
    } }
  ]);

  /* ---------------- The motor effect ---------------- */
  // directions: x to the right, y up the page, z out of the page; force on a current = I × B (Fleming's left-hand rule)
  const DIR = [['to the right', [1, 0, 0]], ['to the left', [-1, 0, 0]], ['up the page', [0, 1, 0]], ['down the page', [0, -1, 0]], ['out of the page', [0, 0, 1]], ['into the page', [0, 0, -1]]];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const dname = v => DIR.find(d => d[1].every((x, i) => x === v[i]))[0];
  const perpPair = R => { const a = R.pick(DIR); const b = R.pick(DIR.filter(d => d[1].every((x, i) => x * a[1][i] === 0))); return [a, b]; };
  G('gcse-magnetism', [
    { d: 2, make(R) {
      const [I, B] = perpPair(R), Fv = cross(I[1], B[1]), Fn = dname(Fv);
      return C(R, `A wire carries a current ${I[0]}. It lies in a magnetic field that points ${B[0]}. Which way is the force on the wire?`, Fn, [dname(Fv.map(x => -x)), I[0], B[0]],
        'Fleming\'s left-hand rule: First finger = Field, seCond finger = Current, thuMb = Motion (force).', true);
    } },
    { d: 3, make(R) {
      const [I, B] = perpPair(R), Fv = cross(I[1], B[1]).map(x => -x), Fn = dname(Fv);
      return C(R, `A beam of electrons travels ${I[0]} through a magnetic field that points ${B[0]}. Which way is the force on the electrons?`, Fn, [dname(Fv.map(x => -x)), I[0], B[0]],
        'Electrons move opposite to conventional current, so point your second finger the other way.', true);
    } },
    { d: 2, make(R) {
      const ch = R.pick([['the current is reversed', 'it reverses'], ['the magnetic field is reversed', 'it reverses'], ['both the current and the field are reversed', 'it stays in the same direction'], ['the current is made bigger', 'it gets bigger, same direction'], ['a stronger magnet is used', 'it gets bigger, same direction'], ['the wire is turned to lie along the field lines', 'it becomes zero']]);
      return C(R, `A current-carrying wire in a magnetic field feels a force. What happens to the force if ${ch[0]}?`, ch[1], ['it reverses', 'it stays in the same direction', 'it gets bigger, same direction', 'it becomes zero', 'it gets smaller, same direction'],
        'Reversing either the current or the field reverses the force; reversing both leaves it unchanged; there is no force along the field.');
    } },
    { d: 1, make(R) {
      return F(R, [
        ['What happens when two north poles are brought close together?', 'they repel', ['they attract', 'nothing happens', 'they both become south poles'], 'Like poles repel; unlike poles attract.'],
        ['Which of these is a magnetic material?', R.pick(['iron', 'nickel', 'cobalt', 'steel']), ['copper', 'aluminium', 'brass', 'plastic'], 'Iron, nickel, cobalt and steel are magnetic.'],
        ['Which way do magnetic field lines point outside a bar magnet?', 'from the north pole to the south pole', ['from the south pole to the north pole', 'into both poles', 'out of both poles'], 'Field lines show the direction a north pole would be pushed.'],
        ['Where is the magnetic field of a bar magnet strongest?', 'at the poles', ['in the middle', 'far from the magnet', 'it is the same everywhere'], 'Field lines are closest together at the poles.'],
        ['Why is soft iron used for temporary magnets?', 'it is easily magnetised and loses its magnetism easily', ['it keeps its magnetism for a long time', 'it is not magnetic', 'it is a good electrical insulator'], 'Steel keeps its magnetism, so it is used for permanent magnets.'],
        ['How can you plot the field lines around a magnet?', 'with a small plotting compass', ['with a voltmeter', 'with a thermometer', 'with an ammeter'], 'The compass needle lines up with the field.'],
        ['An unmagnetised iron nail is held near a magnet. What happens?', 'it becomes an induced magnet and is attracted', ['it is repelled', 'nothing happens', 'it becomes a permanent magnet and is repelled'], 'Induced magnetism always leads to attraction.']
      ]);
    } },
    { d: 1, make(R) {
      return F(R, [
        ['Which change would increase the force on a current-carrying wire in a magnetic field?', 'increasing the current', ['reversing the current', 'using a weaker magnet', 'turning the wire to lie along the field'], 'More current or a stronger field gives a bigger force.'],
        ['When is the force on a current-carrying wire in a magnetic field greatest?', 'when the wire is at right angles to the field', ['when the wire is parallel to the field', 'when there is no current', 'when the wire is made of iron'], 'There is no force when the wire lies along the field.'],
        ['In Fleming\'s left-hand rule, what does the first finger point along?', 'the magnetic field', ['the current', 'the force', 'the wire'], 'First = Field.'],
        ['In Fleming\'s left-hand rule, what does the second finger point along?', 'the current', ['the magnetic field', 'the force', 'the motion'], 'seCond = Current.'],
        ['In Fleming\'s left-hand rule, what does the thumb point along?', 'the force (motion)', ['the magnetic field', 'the current', 'the north pole'], 'thuMb = Motion.']
      ]);
    } }
  ]);

  /* ---------------- Electric charge ---------------- */
  G('gcse-static', [
    { d: 1, make(R) {
      return F(R, [
        ['A polythene rod rubbed with a cloth becomes negatively charged. Why?', 'electrons moved from the cloth to the rod', ['protons moved from the rod to the cloth', 'electrons moved from the rod to the cloth', 'protons moved from the cloth to the rod'], 'Only electrons move when things are rubbed.'],
        ['An acetate rod rubbed with a cloth becomes positively charged. Why?', 'electrons moved from the rod to the cloth', ['protons moved from the cloth to the rod', 'electrons moved from the cloth to the rod', 'the rod made new protons'], 'Losing electrons leaves a positive charge.'],
        ['After rubbing, a rod is negative. What charge does the cloth have?', 'an equal positive charge', ['no charge', 'a larger negative charge', 'a smaller negative charge'], 'Charge is not made, only moved.'],
        ['What is the unit of electric charge?', 'coulomb (C)', ['ampere (A)', 'volt (V)', 'ohm (Ω)'], 'Charge = current × time: 1 C = 1 A s.'],
        ['Which particles move when an insulator is charged by rubbing?', 'electrons', ['protons', 'neutrons', 'whole atoms'], 'Protons are held in the nucleus.'],
        ['Why can a metal rod held in the hand not be charged by rubbing?', 'charge flows away through the metal and your body', ['metals have no electrons', 'metals are too heavy', 'metals only gain positive charge'], 'Metals are conductors.']
      ]);
    } },
    { d: 2, make(R) {
      const ch = ['positively charged', 'negatively charged', 'uncharged'], obj = ['balloon', 'rod', 'sphere', 'strip', 'ball'];
      const a = R.int(0, 2), b = R.int(0, 2), [o1, o2] = R.shuffle(obj);
      const right = a === 2 && b === 2 ? 'there is no electric force between them' : (a === 2 || b === 2) ? 'they attract' : a === b ? 'they repel' : 'they attract';
      return C(R, `${an(ch[a], 1)} ${o1} is brought near ${an(ch[b])} ${o2}. What happens?`, right, ['they attract', 'they repel', 'there is no electric force between them', 'they swap charges and repel'],
        'Like charges repel, unlike charges attract, and a charged object attracts an uncharged one by inducing charges in it.');
    } },
    { d: 2, make(R) {
      return F(R, [
        ['What is the direction of an electric field?', 'the direction of the force on a small positive charge', ['the direction of the force on an electron', 'always towards a positive charge', 'always upwards'], 'Field lines go from + to −.'],
        ['What do the field lines around a single positive point charge look like?', 'straight lines pointing outwards in all directions', ['straight lines pointing inwards', 'circles around the charge', 'parallel straight lines'], 'A positive charge pushes a positive test charge away.'],
        ['What do the field lines around a single negative point charge look like?', 'straight lines pointing inwards from all directions', ['straight lines pointing outwards', 'circles around the charge', 'parallel straight lines'], 'Field lines end on negative charges.'],
        ['What does the field between two oppositely charged parallel plates look like?', 'evenly spaced parallel lines from the positive plate to the negative plate', ['circles around each plate', 'lines from negative to positive', 'no field at all'], 'The field is uniform between the plates.'],
        ['An electron is placed between a positive and a negative plate. Which way does it move?', 'towards the positive plate', ['towards the negative plate', 'it stays still', 'parallel to the plates'], 'An electron moves against the field direction.'],
        ['What is an electric field?', 'a region where an electric charge feels a force', ['a region where a magnet feels a force', 'the flow of electrons', 'a region with no charges'], 'Charges are pushed or pulled by fields.']
      ]);
    } },
    { d: 3, make(R) {
      return F(R, [
        ['Why are aircraft connected to earth by a cable before refuelling?', 'to let charge flow away so no spark ignites the fuel', ['to make the fuel flow faster', 'to charge the fuel tank', 'to warm the fuel'], 'Friction from fuel flow can build up charge.'],
        ['Which of these is a good electrical conductor?', R.pick(['copper', 'aluminium', 'graphite', 'silver']), ['rubber', 'plastic', 'glass', 'dry wood'], 'Conductors let charge (electrons) flow through them.'],
        ['Which of these is a good electrical insulator?', R.pick(['rubber', 'plastic', 'glass', 'dry wood']), ['copper', 'aluminium', 'graphite', 'steel'], 'Insulators do not let charge flow easily.'],
        ['A charged balloon sticks to a wall. Why?', 'it induces an opposite charge on the wall\'s surface, which attracts it', ['the wall is always negatively charged', 'air pressure holds it', 'the balloon is magnetic'], 'Induced charge leads to attraction.'],
        ['Why are conductors able to carry a current?', 'they have electrons that are free to move', ['they have free protons', 'their atoms move through the wire', 'they have no electrons'], 'Free electrons drift through a metal.'],
        ['A charged metal sphere is touched by a wire connected to earth. What happens?', 'electrons flow along the wire until the sphere is uncharged', ['protons flow to the earth', 'the sphere gains more charge', 'nothing happens'], 'Earthing removes the charge.']
      ]);
    } },
    { d: 3, make(R) {
      const m = R.int(11, 99) / 10, e = R.int(9, 12), Ne = m * Math.pow(10, e), Q = Ne * 1.6e-19 * 1e9;
      return N(`A rod gains ${f(Ne)} electrons when rubbed. Each electron has a charge of −1.6 × 10⁻¹⁹ C. What is the size of the rod's charge, in nC?`, Q, 'nC',
        ['Q = number of electrons × charge of one electron', `Q = ${f(Ne)} × 1.6 × 10⁻¹⁹ = ${S(Q / 1e9)} C`, `Q = ${S(Q)} nC`], '1 nC = 10⁻⁹ C. Charge comes in whole numbers of electron charges.');
    } }
  ]);

  /* ---------------- Current, charge, p.d. and e.m.f. ---------------- */
  G('gcse-current-pd', [
    { d: 1, make(R) {
      const I = R.step(0.2, 5, 0.1), t = R.int(5, 120), Q = I * t;
      return N(`A current of ${f(I)} A flows for ${t} s. How much charge passes?`, Q, 'C',
        ['Q = It', `Q = ${f(I)} × ${t}`, `Q = ${S(Q)} C`], 'Current is the rate of flow of charge.');
    } },
    { d: 2, make(R) {
      const I = R.step(0.5, 5, 0.5), Q = R.int(10, 200) * 10, t = Q / I / 60;
      return N(`How long, in minutes, does it take for ${Q} C of charge to pass a point when the current is ${f(I)} A?`, t, 'min',
        ['t = Q ÷ I', `t = ${Q} ÷ ${f(I)} = ${S(Q / I)} s`, `t = ${S(t)} min`], 'Q = It gives time in seconds; divide by 60 for minutes.');
    } },
    { d: 1, make(R) {
      const V = R.pick([1.5, 3, 4.5, 6, 9, 12, 230]), Q = R.int(2, 100), W = V * Q;
      return N(`A charge of ${Q} C passes through a component with a potential difference of ${V} V across it. How much energy is transferred?`, W, 'J',
        ['V = W ÷ Q, so W = QV', `W = ${Q} × ${V}`, `W = ${S(W)} J`], '1 volt = 1 joule per coulomb.');
    } },
    { d: 2, make(R) {
      const I = R.int(20, 800), t = R.int(1, 30), Q = I / 1000 * t * 60;
      return N(`A current of ${I} mA flows for ${t} minutes. How much charge passes?`, Q, 'C',
        [`I = ${f(I / 1000)} A, t = ${t * 60} s`, `Q = ${f(I / 1000)} × ${t * 60}`, `Q = ${S(Q)} C`], 'Change mA to A and minutes to s first.');
    } },
    { d: 3, make(R) {
      const V = R.pick([3, 6, 9, 12, 24, 230]), I = R.step(0.1, 3, 0.1), t = R.int(1, 10), E = V * I * t * 60;
      return N(`${an(V, 1)} V supply drives a current of ${f(I)} A through a motor for ${t} minutes. How much energy does it transfer, in kJ?`, E / 1000, 'kJ',
        [`Q = It = ${f(I)} × ${t * 60} = ${S(I * t * 60)} C`, `W = QV = ${S(I * t * 60)} × ${V} = ${S(E)} J`, `= ${S(E / 1000)} kJ`], 'Charge first, then energy = charge × p.d.');
    } },
    { d: 2, make(R) {
      const W = R.int(5, 500), Q = R.int(2, 50), V = W / Q;
      return N(`${W} J of energy is transferred when ${Q} C of charge passes through a lamp. What is the potential difference across the lamp?`, V, 'V',
        ['V = W ÷ Q', `V = ${W} ÷ ${Q}`, `V = ${S(V)} V`], 'p.d. is the energy transferred per unit charge.');
    } },
    { d: 1, make(R) {
      return F(R, [
        ['How is an ammeter connected in a circuit?', 'in series with the component', ['in parallel with the component', 'across the supply only', 'it is not connected'], 'All the current must pass through it.'],
        ['How is a voltmeter connected in a circuit?', 'in parallel with the component', ['in series with the component', 'in series with the supply', 'between two ammeters'], 'It compares the energy per charge either side.'],
        ['What is electric current?', 'the rate of flow of charge', ['the energy per unit charge', 'the opposition to flow', 'the power of the supply'], 'I = Q ÷ t.'],
        ['What is the e.m.f. of a cell?', 'the energy it gives to each coulomb of charge driven round the whole circuit', ['the current it supplies', 'its resistance', 'the charge it stores'], 'e.m.f. is measured in volts.'],
        ['Which way does conventional current flow?', 'from the positive terminal round the circuit to the negative terminal', ['from negative to positive', 'both ways at once', 'only inside the cell'], 'Electrons flow the other way.'],
        ['What is 1 volt?', '1 joule per coulomb', ['1 coulomb per second', '1 joule per second', '1 ampere per ohm'], 'V = W ÷ Q.'],
        ['What is 1 ampere?', '1 coulomb per second', ['1 joule per coulomb', '1 volt per second', '1 joule per second'], 'I = Q ÷ t.']
      ]);
    } }
  ]);

  /* ---------------- Resistance, V = IR, series and parallel ---------------- */
  const E12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82, 100, 120, 150, 220, 330, 470];
  G('gcse-circuits', [
    { d: 1, make(R) {
      const V = R.pick([1.5, 3, 4.5, 6, 9, 12]), I = R.step(0.05, 2, 0.05), Rr = V / I;
      return N(`${an(V, 1)} V supply drives a current of ${f(I)} A through a resistor. What is its resistance?`, Rr, 'Ω',
        ['R = V ÷ I', `R = ${V} ÷ ${f(I)}`, `R = ${S(Rr)} Ω`], 'Resistance = p.d. ÷ current.');
    } },
    { d: 1, make(R) {
      const V = R.pick([3, 6, 9, 12, 24]), Rr = R.pick(E12), I = V / Rr;
      return N(`${an(Rr, 1)} Ω resistor is connected to ${an(V)} V supply. What current flows through it?`, I, 'A',
        ['I = V ÷ R', `I = ${V} ÷ ${Rr}`, `I = ${S(I)} A`], 'More resistance means less current for the same p.d.');
    } },
    { d: 2, make(R) {
      const V = R.pick([6, 9, 12, 24]), R1 = R.pick(E12), R2 = R.pick(E12), I = V / (R1 + R2);
      return N(`${an(R1, 1)} Ω resistor and ${an(R2)} Ω resistor are connected in series to ${an(V)} V supply. What current flows?`, I, 'A',
        [`R total = ${R1} + ${R2} = ${R1 + R2} Ω`, `I = ${V} ÷ ${R1 + R2}`, `I = ${S(I)} A`], 'In series, resistances add.');
    } },
    { d: 2, make(R) {
      const R1 = R.pick(E12), R2 = R.pick(E12), Rp = R1 * R2 / (R1 + R2);
      return N(`${an(R1, 1)} Ω resistor and ${an(R2)} Ω resistor are connected in parallel. What is their combined resistance?`, Rp, 'Ω',
        ['1/R = 1/R₁ + 1/R₂ (or R = R₁R₂ ÷ (R₁ + R₂))', `R = ${R1} × ${R2} ÷ ${R1 + R2}`, `R = ${S(Rp)} Ω`], 'Parallel resistance is less than the smallest one.');
    } },
    { d: 3, make(R) {
      const V = R.pick([6, 9, 12]), R1 = R.pick(E12), R2 = R.pick(E12), R3 = R.pick(E12), Rp = R2 * R3 / (R2 + R3), Rt = R1 + Rp, I = V / Rt;
      return N(`${an(R1, 1)} Ω resistor is in series with a parallel pair of ${R2} Ω and ${R3} Ω resistors, connected to ${an(V)} V supply. What current flows from the supply?`, I, 'A',
        [`parallel pair: ${R2} × ${R3} ÷ ${R2 + R3} = ${S(Rp)} Ω`, `total = ${R1} + ${S(Rp)} = ${S(Rt)} Ω`, `I = ${V} ÷ ${S(Rt)} = ${S(I)} A`], 'Combine the parallel pair first, then add the series resistor.');
    } },
    { d: 3, make(R) {
      const R1 = R.step(1, 20, 0.5), L1 = R.int(1, 5) * 10, kL = R.pick([2, 3, 0.5, 1.5]), kA = R.pick([2, 3, 4]), byD = R.r() < 0.4;
      const L2 = L1 * kL, A2 = byD ? kA * kA : kA, R2 = R1 * kL / A2;
      return N(`A wire ${L1} cm long has a resistance of ${f(R1)} Ω. A second wire of the same metal is ${f(L2)} cm long and has ${byD ? kA + ' times the diameter' : kA + ' times the cross-sectional area'}. What is its resistance?`, R2, 'Ω',
        ['R ∝ length ÷ cross-sectional area', byD ? `${kA} × diameter means ${kA * kA} × area` : `area is ${kA} times bigger`, `R = ${f(R1)} × ${f(kL)} ÷ ${A2} = ${S(R2)} Ω`], byD ? 'Area depends on diameter squared.' : 'Longer wire: more resistance; thicker wire: less.');
    } },
    { d: 2, make(R) {
      const V = R.pick([6, 9, 12]), R1 = R.pick(E12), R2 = R.pick(E12), I = V / R1 + V / R2;
      return N(`${an(R1, 1)} Ω and ${an(R2)} Ω resistor are connected in parallel across ${an(V)} V supply. What is the total current from the supply?`, I, 'A',
        [`I₁ = ${V} ÷ ${R1} = ${S(V / R1)} A`, `I₂ = ${V} ÷ ${R2} = ${S(V / R2)} A`, `I = ${S(V / R1)} + ${S(V / R2)} = ${S(I)} A`], 'Each parallel branch has the full supply p.d. across it.');
    } },
    { d: 2, make(R) {
      return F(R, [
        ['What happens to the resistance of a filament lamp as the current through it increases?', 'it increases, as the filament gets hotter', ['it decreases', 'it stays the same', 'it becomes zero'], 'Its I–V graph curves over.'],
        ['What does the I–V graph of a resistor at constant temperature look like?', 'a straight line through the origin', ['a curve getting flatter', 'a horizontal line', 'zero in one direction'], 'Current is proportional to p.d. (Ohm\'s law).'],
        ['What does a diode do?', 'lets current flow in one direction only', ['lets current flow in both directions equally', 'stores charge', 'increases the current'], 'It has a very high resistance in reverse.'],
        ['What happens to the resistance of a thermistor (NTC) as it gets hotter?', 'it decreases', ['it increases', 'it stays the same', 'it becomes infinite'], 'Used in temperature sensors.'],
        ['What happens to the resistance of a light-dependent resistor in brighter light?', 'it decreases', ['it increases', 'it stays the same', 'it becomes infinite'], 'Used in light sensors.'],
        ['Two identical wires are the same except one is longer. Which has the higher resistance?', 'the longer one', ['the shorter one', 'they are the same', 'it depends on the current'], 'R is proportional to length.']
      ]);
    } }
  ]);

  /* ---------------- Electrical power and cost ---------------- */
  const APP = [['kettle', 2000, 3000, 100], ['toaster', 800, 1200, 50], ['hairdryer', 1200, 2000, 100], ['television', 80, 200, 10], ['lamp', 5, 60, 5], ['microwave oven', 700, 1000, 50], ['fan heater', 1000, 3000, 500], ['laptop charger', 45, 90, 5]];
  G('gcse-power-cost', [
    { d: 1, make(R) {
      const V = R.pick([6, 12, 230]), I = R.step(0.1, 10, 0.1), P = V * I;
      return N(`${an(V, 1)} V supply drives a current of ${f(I)} A through a heater. What is its power?`, P, 'W',
        ['P = IV', `P = ${f(I)} × ${V}`, `P = ${S(P)} W`], 'Power = current × p.d.');
    } },
    { d: 1, make(R) {
      const a = R.pick(APP), P = R.step(a[1], a[2], a[3]), I = P / 230;
      return N(`${an(P, 1)} W ${a[0]} runs from the 230 V mains. What current does it draw?`, I, 'A',
        ['I = P ÷ V', `I = ${P} ÷ 230`, `I = ${S(I)} A`], 'P = IV rearranged.');
    } },
    { d: 2, make(R) {
      const a = R.pick(APP), P = R.step(a[1], a[2], a[3]), h = R.step(0.5, 8, 0.5), E = P / 1000 * h;
      return N(`${an(P, 1)} W ${a[0]} is used for ${f(h)} hours. How much energy does it use, in kWh?`, E, 'kWh',
        [`P = ${f(P / 1000)} kW`, `E = Pt = ${f(P / 1000)} × ${f(h)}`, `E = ${S(E)} kWh`], 'kWh = kW × hours.');
    } },
    { d: 2, make(R) {
      const E = R.step(0.5, 40, 0.5), c = R.int(10, 40), cost = E * c;
      return N(`Electricity costs ${c} cents per kWh. What does ${f(E)} kWh cost, in cents?`, cost, 'cents',
        ['cost = energy in kWh × price per kWh', `= ${f(E)} × ${c}`, `= ${S(cost)} cents`], 'The kWh is the unit the electricity company charges for.');
    } },
    { d: 3, make(R) {
      const a = R.pick(APP), P = R.step(a[1], a[2], a[3]), h = R.step(0.5, 6, 0.5), dd = R.pick([7, 30, 31, 365]), c = R.int(10, 40), E = P / 1000 * h * dd, cost = E * c / 100;
      return N(`${an(P, 1)} W ${a[0]} is used for ${f(h)} hours a day for ${dd} days. Electricity costs ${c} cents per kWh. What is the total cost, in dollars?`, cost, 'dollars',
        [`E = ${f(P / 1000)} kW × ${f(h * dd)} h = ${S(E)} kWh`, `cost = ${S(E)} × ${c} = ${S(E * c)} cents`, `= $${S(cost)}`], 'Change W to kW, find total hours, then price.');
    } },
    { d: 2, make(R) {
      const a = R.pick(APP), P = R.step(a[1], a[2], a[3]), t = R.int(1, 30), E = P * t * 60;
      return N(`${an(P, 1)} W ${a[0]} is switched on for ${t} minutes. How much energy does it transfer, in kJ?`, E / 1000, 'kJ',
        ['E = Pt (t in seconds)', `E = ${P} × ${t * 60} = ${S(E)} J`, `= ${S(E / 1000)} kJ`], 'Use seconds with watts to get joules.');
    } },
    { d: 3, make(R) {
      const useI = R.r() < 0.5, Rr = R.pick(E12);
      if (useI) { const I = R.step(0.1, 2, 0.1), P = I * I * Rr; return N(`A current of ${f(I)} A flows through ${an(Rr)} Ω resistor. What power is dissipated in it?`, P, 'W', ['P = I²R', `P = ${f(I)}² × ${Rr}`, `P = ${S(P)} W`], 'Square the current: doubling I gives four times the power.'); }
      const V = R.pick([3, 6, 9, 12]), P = V * V / Rr; return N(`${an(V, 1)} V supply is connected across ${an(Rr)} Ω resistor. What power is dissipated in it?`, P, 'W', [`I = ${V} ÷ ${Rr} = ${S(V / Rr)} A`, `P = IV = ${S(V / Rr)} × ${V}`, `P = ${S(P)} W`], 'Find the current first, or use P = V² ÷ R.');
    } },
    { d: 2, make(R) {
      const E = R.step(0.5, 20, 0.5), J = E * 3.6e6;
      return N(`How many megajoules (MJ) is ${f(E)} kWh? (1 kWh = 3.6 × 10⁶ J)`, J / 1e6, 'MJ',
        [`E = ${f(E)} × 3.6 × 10⁶ J`, `= ${S(J)} J`, `= ${S(J / 1e6)} MJ`], '1 kWh is 1000 W for 3600 s.');
    } },
    { d: 2, make(R) {
      const L = loop(() => R.shuffle(APP).slice(0, 4).map(a => [a[0], R.step(a[1], a[2], a[3]), R.pick(a[1] >= 700 ? [0.1, 0.2, 0.25, 0.5, 1] : [1, 2, 3, 4, 5, 6, 8])]), l => new Set(l.map(x => x[1] * x[2])).size === 4);
      const best = L.reduce((m, x) => x[1] * x[2] > m[1] * m[2] ? x : m);
      return C(R, `Which uses the most energy: ${L.map(x => `${an(x[0])} of ${x[1]} W used for ${f(x[2])} h`).join('; ')}?`, 'the ' + best[0], L.filter(x => x !== best).map(x => 'the ' + x[0]),
        `Energy = power × time: the ${best[0]} uses ${S(best[1] * best[2] / 1000)} kWh. A high power for a short time can use less than a low power for a long time.`, true);
    } }
  ]);

  /* ---------------- Series and parallel circuits ---------------- */
  G('gcse-series-parallel', [
    { d: 1, make(R) {
      const V = R.pick([6, 9, 12, 24]), V1 = R.step(0.5, V - 0.5, 0.5);
      return N(`Two lamps are in series with ${an(V)} V battery. The p.d. across one lamp is ${f(V1)} V. What is the p.d. across the other?`, V - V1, 'V',
        ['in series, the p.d.s add up to the supply p.d.', `V₂ = ${V} − ${f(V1)}`, `V₂ = ${S(V - V1)} V`], 'The energy from the supply is shared between series components.');
    } },
    { d: 1, make(R) {
      const I = R.step(0.5, 3, 0.1), I1 = R.step(0.1, I - 0.1, 0.1);
      return N(`The current from a battery is ${f(I)} A. It splits into two parallel branches. One branch carries ${f(I1)} A. What current is in the other branch?`, I - I1, 'A',
        ['currents in parallel branches add up to the total', `I₂ = ${f(I)} − ${f(I1)}`, `I₂ = ${S(I - I1)} A`], 'Charge is conserved at a junction.');
    } },
    { d: 2, make(R) {
      const V = R.pick([6, 9, 12]), R1 = R.pick(E12), R2 = R.pick(E12), V2 = V * R2 / (R1 + R2);
      return N(`A potential divider is made of ${an(R1)} Ω resistor and ${an(R2)} Ω resistor in series across ${V} V. What is the p.d. across the ${R2} Ω resistor?`, V2, 'V',
        ['V₂ = V × R₂ ÷ (R₁ + R₂)', `V₂ = ${V} × ${R2} ÷ ${R1 + R2}`, `V₂ = ${S(V2)} V`], 'The bigger resistor gets the bigger share of the p.d.');
    } },
    { d: 3, make(R) {
      const V = R.pick([6, 9, 12]), R1 = R.pick(E12.slice(0, 13)), Vo = R.step(1, V - 1, 0.5), R2 = R1 * Vo / (V - Vo);
      return N(`${an(R1, 1)} Ω resistor is in series with a resistor R across ${an(V)} V supply. The p.d. across R is ${f(Vo)} V. What is R?`, R2, 'Ω',
        [`p.d. across ${R1} Ω = ${V} − ${f(Vo)} = ${S(V - Vo)} V`, `current = ${S(V - Vo)} ÷ ${R1} = ${S((V - Vo) / R1)} A`, `R = ${f(Vo)} ÷ ${S((V - Vo) / R1)} = ${S(R2)} Ω`], 'In series the current is the same through both resistors.');
    } },
    { d: 3, make(R) {
      const sens = R.pick([['a thermistor', 'temperature rises', 'falls'], ['a thermistor', 'temperature falls', 'rises'], ['an LDR', 'light gets brighter', 'falls'], ['an LDR', 'light gets dimmer', 'rises']]), across = R.pick(['sensor', 'fixed']);
      const up = (sens[2] === 'rises') === (across === 'sensor');
      return C(R, `A potential divider is made of ${sens[0]} and a fixed resistor in series across a battery. The output is taken across the ${across === 'sensor' ? sens[0].slice(sens[0].indexOf(' ') + 1) : 'fixed resistor'}. What happens to the output p.d. when the ${sens[1]}?`, up ? 'it increases' : 'it decreases', up ? ['it decreases', 'it stays the same', 'it drops to zero'] : ['it increases', 'it stays the same', 'it rises to the full battery p.d.'],
        `The sensor's resistance ${sens[2]}, so its share of the p.d. ${sens[2] === 'rises' ? 'rises' : 'falls'} and the fixed resistor's share does the opposite.`);
    } },
    { d: 2, make(R) {
      return F(R, [
        ['Why are lamps in a house wired in parallel?', 'each can be switched on and off on its own and gets the full mains p.d.', ['so the same current flows through each', 'so if one fails they all go out', 'so they share the p.d.'], 'Parallel branches work independently.'],
        ['Two identical lamps are in series. One breaks. What happens to the other?', 'it goes out', ['it gets brighter', 'it stays the same', 'it gets dimmer but stays on'], 'A break in a series circuit stops the current everywhere.'],
        ['What happens to the total resistance when another resistor is added in parallel?', 'it decreases', ['it increases', 'it stays the same', 'it doubles'], 'There are more paths for the current.'],
        ['In a series circuit, what is the same for every component?', 'the current', ['the p.d.', 'the resistance', 'the power'], 'There is only one path.'],
        ['In a parallel circuit, what is the same for every branch?', 'the p.d.', ['the current', 'the resistance', 'the power'], 'Each branch connects across the same two points.'],
        ['Compared with the smallest resistor in a parallel pair, the combined resistance is…', 'smaller', ['larger', 'the same', 'the sum of both'], 'Adding a path always lowers the resistance.']
      ]);
    } },
    { d: 2, make(R) {
      const R1 = R.pick(E12), k = R.pick([2, 3, 4, 5]);
      return N(`${k} identical ${R1} Ω resistors are connected in parallel. What is their combined resistance?`, R1 / k, 'Ω',
        [`identical resistors in parallel: R ÷ number of resistors`, `= ${R1} ÷ ${k}`, `= ${S(R1 / k)} Ω`], 'In parallel, n equal resistors give R ÷ n.');
    } }
  ]);

  /* ---------------- Electrical safety ---------------- */
  G('gcse-safety', [
    { d: 2, make(R) {
      const v = loop(() => { const a = R.pick(APP), P = R.step(a[1], a[2], a[3]), I = P / 230, fu = [3, 5, 13].find(x => x > I); return [a, P, I, fu]; }, v => v[3] && v[2] / v[3] < 0.93 && v[2] > 0.15 && ![3, 5, 13].some(r => v[2] >= r && v[2] < r * 1.08));
      const [a, P, I, fu] = v;
      return C(R, `${an(P, 1)} W ${a[0]} runs on 230 V mains. Which fuse should be fitted in its plug?`, fu + ' A', ['3 A', '5 A', '13 A', '30 A'],
        `It draws ${P} ÷ 230 = ${S(I)} A; choose the smallest fuse rated above that.`);
    } },
    { d: 1, make(R) {
      return F(R, [
        ['What is the danger of damaged insulation on a cable?', 'someone could touch the live wire and get an electric shock', ['the fuse will blow at once', 'the appliance will run faster', 'the cable will lose resistance'], 'The insulation keeps the live wire from being touched.'],
        ['What is the danger of overloading a socket with many appliances?', 'the cables carry too much current and overheat, which can start a fire', ['the p.d. becomes too high', 'the appliances stop working', 'there is no danger'], 'Too much current heats the wires.'],
        ['Why is it dangerous to use mains appliances with wet hands?', 'water conducts, so current could flow through you', ['water stops the fuse working', 'water raises the mains p.d.', 'water makes the appliance overheat'], 'Water lowers the resistance between you and the live wire.'],
        ['What is the danger of using a cable that is too thin for the current?', 'it overheats and could start a fire', ['the current becomes too small', 'the fuse will never blow', 'the p.d. is too low'], 'Thin wires have more resistance and heat more.'],
        ['Why should you not pull a plug out by its cable?', 'it can loosen the wires and damage the insulation', ['it makes the fuse blow', 'it saves electricity', 'it makes the plug stronger'], 'Loose or exposed wires are a shock and fire risk.']
      ]);
    } },
    { d: 2, make(R) {
      return F(R, [
        ['What does a fuse do?', 'melts and breaks the circuit when the current is too big', ['makes the current bigger', 'connects the case to earth', 'stores charge for later'], 'It protects the cables from overheating.'],
        ['What does the earth wire do?', 'carries current safely away if a fault makes a metal case live', ['carries the normal current to the appliance', 'raises the p.d.', 'switches the appliance on'], 'The large current then blows the fuse.'],
        ['What is an advantage of a circuit breaker over a fuse?', 'it can be reset and it acts faster', ['it never trips', 'it is a thin piece of wire', 'it increases the current'], 'A fuse must be replaced after it melts.'],
        ['Why does a double-insulated appliance not need an earth wire?', 'its case is plastic, so it cannot become live', ['it uses no current', 'it has no fuse', 'it runs on d.c.'], 'Its live parts can never touch a conducting case.'],
        ['In which wire should the switch and fuse be placed?', 'the live wire', ['the neutral wire', 'the earth wire', 'any of the three'], 'Then switching off or a blown fuse isolates the appliance from the high p.d.'],
        ['Which wire is at a high p.d. in a mains supply?', 'the live wire', ['the neutral wire', 'the earth wire', 'none of them'], 'The neutral is near 0 V; the earth is a safety wire.']
      ]);
    } },
    { d: 3, make(R) {
      const a = R.pick(APP), P = R.step(a[1], a[2], a[3]), V = R.pick([230, 240]), I = P / V;
      return N(`${an(P, 1)} W ${a[0]} runs on ${V} V mains. What current does it normally draw? (Its fuse must be rated just above this.)`, I, 'A',
        ['I = P ÷ V', `I = ${P} ÷ ${V}`, `I = ${S(I)} A`], 'Fuses are chosen a little above the normal working current.');
    } },
    { d: 3, make(R) {
      return F(R, [
        ['A metal kettle develops a fault and its live wire touches the case. It is earthed. What happens?', 'a large current flows to earth and the fuse melts', ['the kettle keeps working safely with a live case', 'the neutral wire melts', 'the current falls to zero at once with no fuse action'], 'The earth path has very low resistance.'],
        ['Why is the fuse rating chosen just above the normal current?', 'so it melts for a fault but not in normal use', ['so it melts in normal use', 'so it never melts', 'so the appliance runs faster'], 'Too high a rating would not protect the cable.'],
        ['A 13 A fuse is fitted to a lamp that needs 0.2 A. Why is this a poor choice?', 'a fault current could overheat the thin lamp cable before the fuse melts', ['the lamp will be too bright', 'the fuse will melt at once', 'the lamp will not work'], 'The fuse should match the appliance\'s current.'],
        ['What does a residual current device (RCD) detect?', 'a difference between the currents in the live and neutral wires', ['a p.d. that is too high', 'the temperature of the cable', 'a lack of earth wire'], 'Some current is leaking somewhere, perhaps through a person.'],
        ['Why should a fuse never be replaced by a piece of thick wire?', 'it would not melt in a fault, so the cables could overheat', ['it would melt too easily', 'it would raise the mains p.d.', 'it would stop the appliance working'], 'The fuse must be the weakest point.']
      ]);
    } }
  ]);

  /* ---------------- Magnetic effect of a current ---------------- */
  G('gcse-electromagnets', [
    { d: 1, make(R) {
      return F(R, [
        ['Which change makes an electromagnet stronger?', 'more turns of wire on the coil', ['fewer turns of wire', 'a smaller current', 'a copper core instead of iron'], 'More turns, more current and an iron core all make it stronger.'],
        ['Which change makes an electromagnet weaker?', 'a smaller current', ['more turns of wire', 'a larger current', 'adding a soft iron core'], 'The field depends on the current and the number of turns.'],
        ['Why is the core of an electromagnet made of soft iron?', 'it magnetises strongly and loses its magnetism when the current stops', ['it keeps its magnetism after switch-off', 'it is a good electrical insulator', 'it is not magnetic'], 'An electromagnet must switch off.'],
        ['What happens to an electromagnet when the current is switched off?', 'it loses its magnetism', ['it becomes stronger', 'it becomes a permanent magnet', 'its poles swap and stay'], 'With soft iron the field disappears.'],
        ['What is the shape of the magnetic field inside a long solenoid?', 'strong and uniform, with parallel lines along the axis', ['circles around each turn only', 'zero', 'weak and spread out'], 'Outside, it looks like a bar magnet\'s field.'],
        ['What is the shape of the magnetic field around a long straight wire carrying a current?', 'circles centred on the wire', ['straight lines parallel to the wire', 'straight lines pointing away from the wire', 'the same as a bar magnet'], 'The field gets weaker further from the wire.']
      ]);
    } },
    { d: 2, make(R) {
      const out = R.r() < 0.5, pos = R.pick([['to the right of', [1, 0, 0]], ['to the left of', [-1, 0, 0]], ['above', [0, 1, 0]], ['below', [0, -1, 0]]]);
      const Bv = cross([0, 0, out ? 1 : -1], pos[1]), Bn = dname(Bv);
      return C(R, `A long straight wire runs at right angles through the page, with the current flowing ${out ? 'out of' : 'into'} the page. A small compass is placed just ${pos[0]} the wire (as seen on the page). Ignoring the Earth's field, which way does the compass needle's north end point?`, Bn, ['up the page', 'down the page', 'to the left', 'to the right'],
        `Right-hand grip rule: thumb along the current, fingers curl the way the field goes (${out ? 'anticlockwise' : 'clockwise'} here).`);
    } },
    { d: 2, make(R) {
      const cw = R.r() < 0.5, rev = R.pick([false, false, true]), far = R.r() < 0.35, pole = (cw !== rev) !== far ? 'a south pole' : 'a north pole';
      return C(R, `You look at one end of a solenoid and see the current flowing ${cw ? 'clockwise' : 'anticlockwise'}${rev ? ', and then the current is reversed' : ''}. What is ${far ? 'the other (far) end' : 'the end you are looking at'}${rev ? ' after the change' : ''}?`, pole, ['a north pole', 'a south pole', 'not a pole at all', 'both poles at once'],
        'Seen from the end: clockwise current makes a south pole, anticlockwise a north pole. Reversing the current swaps the poles.');
    } },
    { d: 3, make(R) {
      return F(R, [
        ['In a relay, what does the electromagnet do?', 'a small current in its coil pulls an iron armature to close a switch in a second circuit', ['it stores charge', 'it changes a.c. to d.c.', 'it heats a wire to break the circuit'], 'A small current can safely switch a large one.'],
        ['How does an electric bell keep ringing?', 'the electromagnet pulls the hammer, which breaks the circuit, so it springs back and repeats', ['the magnet is permanent', 'the current keeps getting bigger', 'the bell is heated'], 'The contact makes and breaks the circuit over and over.'],
        ['Why is an electromagnet used on a scrapyard crane rather than a permanent magnet?', 'it can be switched off to drop the load', ['it is always stronger', 'it does not need electricity', 'it works on non-magnetic metals'], 'Switching off the current releases the scrap.'],
        ['In a loudspeaker, why does the cone vibrate?', 'a changing current in the coil makes a changing force in the magnet\'s field', ['the magnet heats the cone', 'the cone is charged', 'the coil is a permanent magnet'], 'The force follows the current\'s changes.'],
        ['How does a magnetic circuit breaker cut off a large current?', 'the large current makes the electromagnet strong enough to pull open a switch', ['the wire melts', 'the current reverses', 'the magnet stops working'], 'It can then be reset by hand.']
      ]);
    } },
    { d: 1, make(R) {
      return F(R, [
        ['How does the magnetic field around a straight wire change further from the wire?', 'it gets weaker', ['it gets stronger', 'it stays the same', 'it reverses'], 'The field lines are further apart.'],
        ['What happens to the magnetic field around a wire when the current is reversed?', 'it reverses direction', ['it disappears', 'it gets stronger', 'it is unchanged'], 'The field direction follows the current.'],
        ['What happens to the magnetic field around a wire when the current increases?', 'it gets stronger', ['it gets weaker', 'it reverses', 'it is unchanged'], 'More current, stronger field.'],
        ['Which rule gives the direction of the field around a current-carrying wire?', 'the right-hand grip rule', ['Fleming\'s left-hand rule', 'the law of reflection', 'the principle of moments'], 'Thumb along the current, fingers curl with the field.'],
        ['Which device uses an electromagnet?', R.pick(['a relay', 'an electric bell', 'a loudspeaker', 'a magnetic circuit breaker']), ['a filament lamp', 'a thermistor', 'a fuse'], 'Each uses a current to make a magnetic field.']
      ]);
    } }
  ]);

  /* ---------------- The d.c. motor ---------------- */
  G('gcse-motor', [
    { d: 1, make(R) {
      return F(R, [
        ['What does the split-ring commutator do in a d.c. motor?', 'reverses the current in the coil every half turn', ['makes the current larger', 'holds the magnets in place', 'changes d.c. to a.c. outside the motor'], 'This keeps the coil turning the same way.'],
        ['What do the brushes in a d.c. motor do?', 'press on the commutator to carry current into the spinning coil', ['slow the coil down', 'make the magnetic field', 'reverse the field'], 'They are usually made of carbon.'],
        ['Why does the coil of a motor turn?', 'the forces on its two sides are in opposite directions', ['the forces on both sides are in the same direction', 'the magnets attract the coil', 'the current heats the coil'], 'The opposite forces make a turning effect.'],
        ['Which energy transfer happens in an electric motor?', 'electrical to kinetic', ['kinetic to electrical', 'chemical to electrical', 'thermal to kinetic'], 'A generator does the opposite.'],
        ['Why is the coil of a motor usually wound on a soft iron core?', 'to make the magnetic field stronger, increasing the turning effect', ['to insulate the coil', 'to make it lighter', 'to change the current to a.c.'], 'Iron concentrates the field.']
      ]);
    } },
    { d: 2, make(R) {
      return F(R, [
        ['Which change makes a d.c. motor spin faster?', 'a larger current', ['fewer turns on the coil', 'a weaker magnet', 'reversing the current'], 'More current or turns, or a stronger field, gives more turning effect.'],
        ['Which change makes a d.c. motor spin the other way?', 'reversing the current', ['a larger current', 'more turns on the coil', 'a stronger magnet'], 'Reversing the current or the field reverses the forces.'],
        ['The current and the magnetic field of a motor are both reversed. What happens?', 'it spins the same way as before', ['it spins the other way', 'it stops', 'it spins faster'], 'Two reversals cancel out.'],
        ['Which change gives a d.c. motor a bigger turning effect?', 'more turns on the coil', ['a smaller current', 'a weaker magnet', 'removing the commutator'], 'Each turn adds to the force.'],
        ['Which change makes a d.c. motor turn more slowly?', 'a smaller current', ['a stronger magnet', 'more turns on the coil', 'a larger current'], 'Less current, smaller forces.']
      ]);
    } },
    { d: 3, make(R) {
      return F(R, [
        ['When the plane of a motor coil is at right angles to the field, why is there no turning effect at that instant?', 'the forces on the sides act along the plane of the coil, through the axle', ['there is no current', 'the field is zero there', 'the brushes are not touching'], 'The coil\'s momentum carries it past this point.'],
        ['When does the coil of a d.c. motor have its biggest turning effect?', 'when the plane of the coil is parallel to the field', ['when the plane of the coil is at right angles to the field', 'when the current is reversed', 'when the brushes are in the gaps'], 'The forces then have the largest perpendicular distance from the axle.'],
        ['What would happen to a simple motor without a commutator?', 'it would rock back and forth instead of turning all the way round', ['it would spin faster', 'it would spin the other way', 'nothing would change'], 'The forces would push it back after half a turn.'],
        ['Why does the motor keep turning when the brushes are briefly in the commutator gaps?', 'the coil\'s momentum carries it on', ['the current is largest then', 'the magnets push it', 'gravity turns it'], 'The current is off for an instant.'],
        ['Why do practical motors have several coils set at different angles?', 'to give a larger, steadier turning effect', ['to make the current alternate', 'to stop the motor turning', 'to remove the need for magnets'], 'One coil is always near its best position.'],
        ['Why are curved pole pieces used in some motors?', 'to keep the field at right angles to the coil sides for longer, giving a steadier turning effect', ['to make the magnets lighter', 'to reverse the current', 'to cool the coil'], 'A radial field keeps the forces at their largest.']
      ]);
    } },
    { d: 2, make(R) {
      const nl = R.r() < 0.5, sB = nl ? 1 : -1, side = R.pick(['left', 'right']), into = R.r() < 0.5;
      const sSide = into ? -1 : 1, sL = side === 'left' ? sSide : -sSide, tq = -sL * sB;
      return C(R, `Seen from the front, a motor coil sits between a north pole on the ${nl ? 'left' : 'right'} and a south pole on the ${nl ? 'right' : 'left'}. The plane of the coil is horizontal. In the ${side} side of the coil the current flows ${into ? 'into' : 'out of'} the page. Which way does the coil turn?`,
        tq > 0 ? 'anticlockwise' : 'clockwise', [tq > 0 ? 'clockwise' : 'anticlockwise', 'it does not turn', 'it rocks back and forth'],
        'Field goes from N to S; use Fleming\'s left-hand rule on one side; the other side carries current the opposite way and is pushed the opposite way.');
    } },
    { d: 2, make(R) {
      const V = R.pick([6, 9, 12, 24]), I = R.step(0.5, 3, 0.1), Pin = V * I, e = R.int(40, 85), Pout = +(Pin * e / 100).toPrecision(2), eff = Pout / Pin * 100;
      return N(`${an(V, 1)} V d.c. motor draws ${f(I)} A and gives out ${f(Pout)} W of useful mechanical power. What is its efficiency, as a percentage?`, eff, '%',
        [`input power = IV = ${f(I)} × ${V} = ${S(Pin)} W`, `efficiency = ${f(Pout)} ÷ ${S(Pin)} × 100%`, `= ${S(eff)} %`], 'Some input is wasted as heat in the coil and friction.');
    } }
  ]);

  /* ---------------- Electromagnetic induction ---------------- */
  G('gcse-induction', [
    { d: 1, make(R) {
      return F(R, [
        ['Which change increases the e.m.f. induced when a magnet moves into a coil?', 'moving the magnet faster', ['moving the magnet more slowly', 'using fewer turns', 'using a weaker magnet'], 'Faster change of field, more turns and a stronger magnet all help.'],
        ['Which change increases the e.m.f. induced in a coil?', 'more turns on the coil', ['fewer turns on the coil', 'holding the magnet still', 'a weaker magnet'], 'Each turn adds its own e.m.f.'],
        ['Which change increases the e.m.f. from an a.c. generator?', 'turning the coil faster', ['turning the coil more slowly', 'using fewer turns', 'using weaker magnets'], 'Faster rotation also raises the frequency.'],
        ['What is needed to induce an e.m.f. in a wire?', 'the wire cutting magnetic field lines, or the field through a coil changing', ['a steady field with nothing moving', 'a battery in the circuit', 'a very thick wire'], 'There must be relative movement or a changing field.'],
        ['What energy transfer happens in a generator?', 'kinetic to electrical', ['electrical to kinetic', 'chemical to electrical', 'electrical to thermal'], 'A motor does the opposite.']
      ]);
    } },
    { d: 2, make(R) {
      const it = R.pick([['the north pole is pulled out of the coil', 'it flicks to the left'], ['the south pole is pushed into the coil', 'it flicks to the left'], ['the south pole is pulled out of the coil', 'it flicks to the right'], ['the magnet is held still inside the coil', 'it does not move'], ['the north pole is pushed in faster than before', 'it flicks further to the right'], ['the coil is moved towards the still north pole', 'it flicks to the right']]);
      return C(R, `Pushing the north pole of a magnet into a coil makes the needle of a meter connected to the coil flick to the right. What happens if ${it[0]}?`, it[1], ['it flicks to the left', 'it flicks to the right', 'it does not move', 'it flicks further to the right', 'it flicks to the right and stays there'],
        'Reversing the motion or the pole reverses the induced current; no relative motion, no current; faster motion, bigger current.');
    } },
    { d: 3, make(R) {
      const pole = R.pick(['north', 'south']), mv = R.pick(['pushed into', 'pulled out of', 'held still in']), sp = R.pick(['quickly ', 'slowly ', '']);
      const other = pole === 'north' ? 'a south pole' : 'a north pole', same = pole === 'north' ? 'a north pole' : 'a south pole';
      const right = mv === 'pushed into' ? same : mv === 'pulled out of' ? other : 'no pole: no current flows';
      return C(R, `The ${pole} pole of a magnet is ${mv === 'held still in' ? 'held still in' : sp + mv} the end of a coil connected to a closed circuit. What does the induced current make at that end of the coil?`, right, ['a north pole', 'a south pole', 'no pole: no current flows', 'both poles at once'],
        'The induced current always opposes the change that makes it: it repels a magnet moving in and attracts one moving out.');
    } },
    { d: 2, make(R) {
      return F(R, [
        ['What connects the coil of an a.c. generator to the outside circuit?', 'slip rings and brushes', ['a split-ring commutator', 'a fuse', 'a diode'], 'Slip rings keep each end connected to the same wire, so the output alternates.'],
        ['When is the e.m.f. from an a.c. generator greatest?', 'when the plane of the coil is parallel to the field', ['when the plane of the coil is at right angles to the field', 'when the coil is still', 'only at switch-on'], 'The sides then cut field lines fastest.'],
        ['When is the e.m.f. from an a.c. generator zero?', 'when the plane of the coil is at right angles to the field', ['when the plane of the coil is parallel to the field', 'when the coil turns fastest', 'never'], 'The sides then move along the field lines.'],
        ['What does the output of an a.c. generator look like on a graph against time?', 'a wave that goes positive and negative in turn', ['a steady straight line', 'a line rising forever', 'zero all the time'], 'The e.m.f. reverses every half turn.'],
        ['Why is the e.m.f. from a generator alternating?', 'each side of the coil moves up then down through the field', ['the magnets switch on and off', 'the brushes reverse it', 'the coil changes its number of turns'], 'Reversing the motion reverses the e.m.f.']
      ]);
    } },
    { d: 1, make(R) {
      const rpm = R.pick([600, 1200, 1500, 1800, 3000, 3600]), fr = rpm / 60;
      return N(`The coil of an a.c. generator turns ${rpm} times a minute. What is the frequency of the alternating e.m.f.?`, fr, 'Hz',
        ['one cycle per turn', `f = ${rpm} ÷ 60`, `f = ${S(fr)} Hz`], 'Each full turn gives one complete cycle.');
    } }
  ]);

  /* ---------------- Transformers ---------------- */
  G('gcse-transformer', [
    { d: 1, make(R) {
      const Vp = R.pick([12, 230, 240, 120]), Np = R.int(2, 40) * 50, Ns = loop(() => R.int(1, 80) * 10, v => v !== Np), Vs = Vp * Ns / Np;
      return N(`A transformer has ${Np} turns on its primary coil and ${Ns} turns on its secondary coil. The input is ${Vp} V a.c. What is the output voltage?`, Vs, 'V',
        ['Vs ÷ Vp = Ns ÷ Np', `Vs = ${Vp} × ${Ns} ÷ ${Np}`, `Vs = ${S(Vs)} V`], 'The voltage ratio equals the turns ratio.');
    } },
    { d: 2, make(R) {
      const Vp = R.pick([230, 240, 120]), k = R.pick([2, 4, 5, 10, 20, 40]), up = R.r() < 0.3, Vs = up ? Vp * k : Vp / k, Np = up ? R.int(2, 20) * 10 : R.int(1, 40) * 10 * k, Ns = up ? Np * k : Np / k;
      return N(`A transformer changes ${Vp} V to ${f(Vs)} V. Its primary coil has ${Np} turns. How many turns are on the secondary coil?`, Ns, '',
        ['Ns = Np × Vs ÷ Vp', `Ns = ${Np} × ${f(Vs)} ÷ ${Vp}`, `Ns = ${S(Ns)} turns`], 'Fewer secondary turns: step-down; more: step-up.');
    } },
    { d: 2, make(R) {
      const Vp = R.pick([230, 240]), Vs = R.pick([6, 9, 12, 24, 115]), Ip = R.step(0.05, 1, 0.05), Is = Vp * Ip / Vs;
      return N(`A 100% efficient transformer steps ${Vp} V down to ${Vs} V. The primary current is ${f(Ip)} A. What is the secondary current?`, Is, 'A',
        ['VpIp = VsIs', `Is = ${Vp} × ${f(Ip)} ÷ ${Vs}`, `Is = ${S(Is)} A`], 'Power in = power out: stepping voltage down steps current up.');
    } },
    { d: 3, make(R) {
      const v = loop(() => { const P = R.int(5, 50), V = R.pick([11, 33, 132, 275, 400]), Rc = R.int(2, 20), I = P * 1e6 / (V * 1e3), L = I * I * Rc; return [P, V, Rc, I, L]; }, v => v[4] < 0.15 * v[0] * 1e6 && v[4] > 1000);
      const [P, V, Rc, I, L] = v;
      return N(`A power station sends ${P} MW along cables of total resistance ${Rc} Ω at ${V} kV. How much power is lost as heat in the cables, in kW?`, L / 1000, 'kW',
        [`I = P ÷ V = ${f(P * 1e6)} ÷ ${f(V * 1e3)} = ${S(I)} A`, `P lost = I²R = ${S(I)}² × ${Rc} = ${S(L)} W`, `= ${S(L / 1000)} kW`], 'Use the current in the cables, not the p.d. of the supply, in P = I²R.');
    } },
    { d: 3, make(R) {
      const k = R.pick([2, 3, 4, 5, 10]);
      return C(R, `A power line carries the same power, but the transmission voltage is made ${k} times bigger. By what factor does the power lost in the cables change?`, `÷ ${k * k}`, [`÷ ${k}`, `× ${k * k}`, `× ${k}`],
        `The current is ${k} times smaller, and loss = I²R, so the loss is ${k * k} times smaller.`, true);
    } },
    { d: 1, make(R) {
      const Np = R.int(2, 40) * 50, Ns = loop(() => R.int(1, 80) * 25, v => v !== Np), up = Ns > Np;
      return C(R, `A transformer has ${Np} turns on its primary coil and ${Ns} on its secondary coil. What kind of transformer is it?`, up ? 'step-up: output voltage bigger than input' : 'step-down: output voltage smaller than input',
        [up ? 'step-down: output voltage smaller than input' : 'step-up: output voltage bigger than input', 'neither: output voltage equals input', 'it changes a.c. into d.c.'], 'More turns on the secondary means a bigger output voltage.', true);
    } },
    { d: 2, make(R) {
      return F(R, [
        ['Why does a transformer need an alternating current?', 'only a changing current makes the changing field that induces a voltage in the secondary', ['d.c. would make the core melt', 'a.c. has a higher voltage', 'd.c. cannot flow in coils'], 'A steady field induces nothing.'],
        ['What is the purpose of the iron core in a transformer?', 'to carry the changing magnetic field from the primary to the secondary coil', ['to carry the current between the coils', 'to insulate the coils', 'to keep the transformer cool'], 'The coils are not joined electrically.'],
        ['Why is electricity sent across the country at a very high voltage?', 'the current is smaller, so less energy is lost heating the cables', ['the current is bigger, so more power arrives', 'high voltage is safer', 'cables have no resistance at high voltage'], 'Loss = I²R.'],
        ['Why are step-down transformers used near homes?', 'to lower the voltage to a safer value for use', ['to raise the voltage for use', 'to change a.c. to d.c.', 'to increase the power'], 'Very high voltages are dangerous.'],
        ['Is a transformer\'s secondary coil connected to its primary by wires?', 'no: energy is passed by the changing magnetic field in the core', ['yes, by the iron core', 'yes, by the brushes', 'yes, through the earth wire'], 'It works by electromagnetic induction.']
      ]);
    } },
    { d: 3, make(R) {
      const Vp = R.pick([230, 240]), Ip = R.step(0.2, 2, 0.1), Vs = R.pick([6, 12, 24, 48]), e = R.int(85, 98), Is = +(Vp * Ip * e / 100 / Vs).toPrecision(3), eff = Vs * Is / (Vp * Ip) * 100;
      return N(`A transformer takes ${f(Ip)} A from ${Vp} V mains and gives ${f(Is)} A at ${Vs} V. What is its efficiency, as a percentage?`, eff, '%',
        [`power in = ${Vp} × ${f(Ip)} = ${S(Vp * Ip)} W`, `power out = ${Vs} × ${f(Is)} = ${S(Vs * Is)} W`, `efficiency = ${S(Vs * Is)} ÷ ${S(Vp * Ip)} × 100% = ${S(eff)} %`], 'Compare power out with power in.');
    } }
  ]);

  /* ---------------- The nuclear atom ---------------- */
  const NUC = [['carbon', 'C', 12, 6], ['carbon', 'C', 14, 6], ['oxygen', 'O', 16, 8], ['sodium', 'Na', 23, 11], ['chlorine', 'Cl', 37, 17], ['iron', 'Fe', 56, 26], ['uranium', 'U', 235, 92], ['uranium', 'U', 238, 92], ['lead', 'Pb', 208, 82], ['cobalt', 'Co', 60, 27], ['iodine', 'I', 131, 53], ['potassium', 'K', 40, 19], ['strontium', 'Sr', 90, 38], ['americium', 'Am', 241, 95], ['radium', 'Ra', 226, 88], ['helium', 'He', 4, 2], ['lithium', 'Li', 7, 3]];
  G('gcse-atom', [
    { d: 1, make(R) {
      const x = R.pick(NUC);
      return N(`A nucleus of ${x[0]}-${x[2]} has proton number ${x[3]} and nucleon number ${x[2]}. How many neutrons does it have?`, x[2] - x[3], '',
        ['neutrons = nucleon number − proton number', `N = ${x[2]} − ${x[3]}`, `N = ${x[2] - x[3]}`], 'The nucleon number counts protons and neutrons together.');
    } },
    { d: 1, make(R) {
      const x = R.pick(NUC);
      return C(R, `A neutral atom of ${x[0]}-${x[2]} has proton number ${x[3]}. How many electrons does it have?`, String(x[3]), [x[2], x[2] - x[3], x[2] + x[3], x[3] + 1, 2 * x[3]].map(String),
        'In a neutral atom, electrons = protons; the nucleon number counts protons and neutrons.', true);
    } },
    { d: 2, make(R) {
      const x = R.pick(NUC), A = x[2], Z = x[3], A2 = A + R.pick([1, 2, 3, -1, -2]);
      const fm = (a, z) => `nucleon number ${a}, proton number ${z}`;
      return C(R, `${x[0][0].toUpperCase() + x[0].slice(1)} has proton number ${Z}. One isotope has nucleon number ${A}. Which of these is another isotope of ${x[0]}?`, fm(A2, Z), [fm(A, Z + 1), fm(A2, Z + 1), fm(A2 + 1, Z - 1), fm(A, Z - 2)],
        'Isotopes have the same number of protons but different numbers of neutrons.');
    } },
    { d: 2, make(R) {
      return F(R, [
        ['In Rutherford\'s experiment, most alpha particles went straight through the gold foil. What did this show?', 'most of the atom is empty space', ['the nucleus is negative', 'the atom is a solid ball', 'electrons are heavy'], 'Very few hit anything.'],
        ['In Rutherford\'s experiment, a very few alpha particles bounced back. What did this show?', 'the atom has a tiny, dense, positive nucleus', ['electrons are spread throughout the atom', 'the nucleus is negative', 'the foil was too thick'], 'Only a very small, massive centre could repel them so strongly.'],
        ['Why were some alpha particles deflected in Rutherford\'s experiment?', 'they were repelled by the positive charge of the nucleus', ['they were attracted by the electrons', 'they hit neutrons', 'they were slowed by air'], 'Alpha particles are positive too.'],
        ['Where is almost all of the mass of an atom?', 'in the nucleus', ['in the electrons', 'spread evenly through the atom', 'in the empty space'], 'Protons and neutrons are about 2000 times heavier than electrons.'],
        ['What model did Rutherford\'s experiment replace?', 'the plum pudding model', ['the nuclear model', 'the particle model of gases', 'the wave model of light'], 'It showed the positive charge is concentrated in a nucleus.']
      ]);
    } },
    { d: 3, make(R) {
      return F(R, [
        ['What happens in nuclear fission?', 'a large nucleus splits into two smaller nuclei and releases neutrons and energy', ['two small nuclei join to make a larger one', 'a nucleus emits an alpha particle', 'an electron is removed from an atom'], 'Used in nuclear power stations.'],
        ['What happens in nuclear fusion?', 'two light nuclei join to make a heavier nucleus and release energy', ['a heavy nucleus splits in two', 'a neutron becomes a proton', 'an atom gains electrons'], 'This powers the Sun and stars.'],
        ['What starts the fission of a uranium-235 nucleus in a reactor?', 'it absorbs a neutron', ['it absorbs an electron', 'it is heated', 'it emits a gamma ray'], 'The extra neutron makes the nucleus unstable.'],
        ['Why can fission lead to a chain reaction?', 'each fission releases neutrons that can cause more fissions', ['each fission releases electrons', 'fusion follows each fission', 'the nucleus gets bigger'], 'Control rods absorb some neutrons to control it.'],
        ['Why does fusion need a very high temperature?', 'nuclei must move fast enough to overcome the repulsion between their positive charges', ['to melt the nuclei', 'to split the nuclei', 'to make neutrons'], 'Like charges repel.'],
        ['Which process powers the Sun?', 'nuclear fusion of hydrogen into helium', ['nuclear fission of uranium', 'burning of hydrogen gas', 'radioactive decay of carbon'], 'Fusion releases energy in the Sun\'s core.']
      ]);
    } },
    { d: 3, make(R) {
      const p = R.pick([['barium', 141, 56, 'krypton', 92, 36], ['xenon', 140, 54, 'strontium', 94, 38], ['caesium', 137, 55, 'rubidium', 96, 37], ['tellurium', 137, 52, 'zirconium', 97, 40], ['lanthanum', 147, 57, 'bromine', 87, 35], ['barium', 144, 56, 'krypton', 89, 36], ['tin', 132, 50, 'molybdenum', 101, 42], ['xenon', 139, 54, 'strontium', 95, 38]]);
      const x = 236 - p[1] - p[4];
      return N(`A uranium-235 nucleus (proton number 92) absorbs a neutron and splits into ${p[0]}-${p[1]} (proton number ${p[2]}), ${p[3]}-${p[4]} (proton number ${p[5]}) and some neutrons. How many neutrons are released?`, x, '',
        [`nucleons before: 235 + 1 = 236`, `nucleons in the two nuclei: ${p[1]} + ${p[4]} = ${p[1] + p[4]}`, `neutrons = 236 − ${p[1] + p[4]} = ${x}`], 'Nucleon number is conserved; do not forget the neutron absorbed at the start.');
    } },
    { d: 1, make(R) {
      return F(R, [
        ['Which particle has a relative charge of −1 and a very small mass?', 'electron', ['proton', 'neutron', 'alpha particle'], 'Electrons orbit the nucleus.'],
        ['Which particle has a relative charge of 0 and a relative mass of 1?', 'neutron', ['proton', 'electron', 'beta particle'], 'Neutrons are found in the nucleus.'],
        ['Which particle has a relative charge of +1 and a relative mass of 1?', 'proton', ['neutron', 'electron', 'alpha particle'], 'The number of protons is the proton number.'],
        ['What is the nucleon number of a nucleus?', 'the number of protons plus neutrons', ['the number of protons only', 'the number of neutrons only', 'the number of electrons'], 'Also called the mass number, A.'],
        ['What is the proton number of a nucleus?', 'the number of protons', ['the number of protons plus neutrons', 'the number of neutrons', 'the number of nucleons minus electrons'], 'It decides which element it is (Z).'],
        ['What is the overall charge of a nucleus with proton number 8?', '+8 (relative to the proton\'s charge)', ['0', '−8', '+16'], 'Only protons are charged in the nucleus.']
      ]);
    } }
  ]);

  /* ---------------- Radiation and decay ---------------- */
  const ALF = [['uranium', 238, 92, 'thorium'], ['radium', 226, 88, 'radon'], ['polonium', 210, 84, 'lead'], ['americium', 241, 95, 'neptunium'], ['thorium', 232, 90, 'radium'], ['radon', 222, 86, 'polonium'], ['plutonium', 239, 94, 'uranium']];
  const BET = [['carbon', 14, 6, 'nitrogen'], ['strontium', 90, 38, 'yttrium'], ['iodine', 131, 53, 'xenon'], ['cobalt', 60, 27, 'nickel'], ['hydrogen', 3, 1, 'helium'], ['potassium', 40, 19, 'calcium'], ['caesium', 137, 55, 'barium']];
  G('gcse-radiation', [
    { d: 1, make(R) {
      const it = R.pick([['Which is the most ionising?', 'alpha particles'], ['Which is stopped by a sheet of paper?', 'alpha particles'], ['Which is a helium nucleus?', 'alpha particles'], ['Which is a fast-moving electron from the nucleus?', 'beta particles'], ['Which is stopped by a few mm of aluminium, but not by paper?', 'beta particles'], ['Which is an electromagnetic wave?', 'gamma rays'], ['Which is the least ionising?', 'gamma rays'], ['Which is only reduced, not stopped, by several cm of lead?', 'gamma rays'], ['Which has no charge and is not deflected by electric or magnetic fields?', 'gamma rays'], ['Which has a charge of −1?', 'beta particles'], ['Which has a charge of +2?', 'alpha particles']]);
      return C(R, `Of alpha particles, beta particles and gamma rays: ${it[0]}`, it[1], ['alpha particles', 'beta particles', 'gamma rays', 'all three equally'],
        'Alpha: helium nucleus, very ionising, stopped by paper. Beta: electron, stopped by aluminium. Gamma: EM wave, weakly ionising, reduced by lead.');
    } },
    { d: 2, make(R) {
      const x = R.pick(ALF), askA = R.r() < 0.5;
      return N(`${x[0][0].toUpperCase() + x[0].slice(1)}-${x[1]} (proton number ${x[2]}) decays by alpha emission into ${x[3]}. What is the ${askA ? 'nucleon' : 'proton'} number of the ${x[3]} nucleus?`, askA ? x[1] - 4 : x[2] - 2, '',
        ['an alpha particle has nucleon number 4 and proton number 2', askA ? `${x[1]} − 4 = ${x[1] - 4}` : `${x[2]} − 2 = ${x[2] - 2}`], 'Alpha decay: nucleon number falls by 4, proton number by 2.');
    } },
    { d: 2, make(R) {
      const x = R.pick(BET), askA = R.r() < 0.5;
      return N(`${x[0][0].toUpperCase() + x[0].slice(1)}-${x[1]} (proton number ${x[2]}) decays by beta emission into ${x[3]}. What is the ${askA ? 'nucleon' : 'proton'} number of the ${x[3]} nucleus?`, askA ? x[1] : x[2] + 1, '',
        ['in beta decay a neutron becomes a proton and an electron is emitted', askA ? `nucleon number unchanged: ${x[1]}` : `proton number rises by 1: ${x[2]} + 1 = ${x[2] + 1}`], 'Beta decay: nucleon number stays the same, proton number rises by 1.');
    } },
    { d: 3, make(R) {
      const s = R.pick([['uranium-238', 238, 92], ['thorium-232', 232, 90], ['uranium-235', 235, 92], ['radium-226', 226, 88], ['neptunium-237', 237, 93]]), a = R.int(1, 3), b = R.int(1, 4);
      const fm = (A, Z) => `nucleon number ${A}, proton number ${Z}`;
      return C(R, `A nucleus of ${s[0]} (proton number ${s[2]}) emits ${a} alpha particle${a > 1 ? 's' : ''} and ${b} beta particle${b > 1 ? 's' : ''}. What nucleus is left?`, fm(s[1] - 4 * a, s[2] - 2 * a + b),
        [fm(s[1] - 4 * a, s[2] - 2 * a - b), fm(s[1] - 4 * a - b, s[2] - 2 * a + b), fm(s[1] - 2 * a, s[2] - a + b)],
        'Each alpha: nucleon −4, proton −2. Each beta: nucleon unchanged, proton +1.', true);
    } },
    { d: 1, make(R) {
      return F(R, [
        ['Which is a sensible precaution when handling a radioactive source?', 'use long tongs and keep it pointed away from people', ['hold it in your hand briefly', 'store it in a cardboard box', 'look closely at it to check it'], 'Distance and shielding reduce exposure.'],
        ['How should radioactive sources be stored?', 'in a lead-lined box, away from people', ['in a plastic bag', 'in an open drawer', 'in a glass jar on a shelf'], 'Lead absorbs radiation.'],
        ['Which is a natural source of background radiation?', R.pick(['radon gas from rocks', 'cosmic rays from space', 'rocks and soil', 'food and drink']), ['mobile phone signals', 'visible light', 'microwave ovens'], 'Most background radiation is natural.'],
        ['Which three ways reduce a person\'s exposure to radiation?', 'less time, more distance, more shielding', ['more time, less distance, less shielding', 'warmer clothes, more time, less distance', 'eating more, less shielding, more time'], 'Time, distance, shielding.'],
        ['Why is an alpha source most dangerous inside the body?', 'it is strongly ionising and all its energy is absorbed by nearby cells', ['it passes straight through the body', 'it is not ionising', 'it is an EM wave'], 'Outside the body, skin stops alpha.'],
        ['What can ionising radiation do to living cells?', 'damage DNA, causing mutations that may lead to cancer', ['make cells immune to disease', 'only warm them gently', 'nothing at all'], 'High doses can kill cells.']
      ]);
    } },
    { d: 2, make(R) {
      return F(R, [
        ['Which radiation is used in a smoke alarm?', 'alpha', ['beta', 'gamma', 'X-rays'], 'Alpha ionises the air in the chamber; smoke absorbs it.'],
        ['Which radiation is used to monitor the thickness of paper as it is made?', 'beta', ['alpha', 'gamma', 'ultraviolet'], 'Beta is partly absorbed by paper, so the count changes with thickness.'],
        ['Which radiation is used to sterilise medical equipment?', 'gamma', ['alpha', 'beta', 'infrared'], 'Gamma passes through packaging and kills microbes.'],
        ['Which radiation is used as a medical tracer that is detected outside the body?', 'gamma', ['alpha', 'beta', 'ultraviolet'], 'Gamma passes out of the body and is weakly ionising.'],
        ['Which radiation is used to detect leaks in underground pipes?', 'gamma', ['alpha', 'beta', 'infrared'], 'Gamma can pass through soil to the detector.'],
        ['Which radiation is used to treat some cancers from outside the body?', 'gamma', ['alpha', 'beta', 'radio waves'], 'Beams are aimed to kill cancer cells.']
      ]);
    } },
    { d: 1, make(R) {
      const t = R.int(1, 10), b = R.int(10, 40), rate = R.int(20, 400), c = (rate + b) * t;
      return N(`A Geiger counter records ${c} counts in ${t} minute${t > 1 ? 's' : ''} near a source. The background count rate is ${b} counts per minute. What is the corrected count rate from the source, in counts per minute?`, rate, 'counts/min',
        [`measured rate = ${c} ÷ ${t} = ${S(c / t)} counts/min`, `corrected = ${S(c / t)} − ${b}`, `= ${S(rate)} counts/min`], 'Always subtract background radiation.');
    } }
  ]);

  /* ---------------- Half-life ---------------- */
  const TU = [['s', 'seconds', 5, 60], ['min', 'minutes', 2, 60], ['hours', 'hours', 2, 24], ['days', 'days', 2, 30], ['years', 'years', 5, 100]];
  G('gcse-radioactivity', [
    { d: 1, make(R) {
      const A0 = R.pick([800, 1200, 1600, 2000, 3200, 4000, 6400]), u = R.pick(TU), T = R.int(u[2], u[3]), k = R.int(1, 4), A = A0 / Math.pow(2, k);
      return N(`A sample has an activity of ${A0} Bq. Its half-life is ${T} ${u[1]}. What is its activity after ${k * T} ${u[1]}?`, A, 'Bq',
        [`${k * T} ÷ ${T} = ${k} half-li${k > 1 ? 'ves' : 'fe'}`, `the activity halves ${k === 1 ? 'once' : k + ' times'}`, `A = ${A0} ÷ ${Math.pow(2, k)} = ${S(A)} Bq`], 'Each half-life halves the activity.');
    } },
    { d: 2, make(R) {
      const m0 = R.pick([2, 4, 8, 10, 12, 16, 20, 40]), u = R.pick(TU), T = R.int(u[2], u[3]), k = R.int(2, 5), m = m0 / Math.pow(2, k);
      return N(`A sample contains ${m0} mg of a radioactive isotope with a half-life of ${T} ${u[1]}. What mass of the isotope is left after ${k * T} ${u[1]}?`, m, 'mg',
        [`${k * T} ÷ ${T} = ${k} half-lives`, `mass left = ${m0} ÷ 2^${k}`, `= ${m0} ÷ ${Math.pow(2, k)} = ${S(m)} mg`], 'Find the number of half-lives first.');
    } },
    { d: 2, make(R) {
      const A0 = R.pick([640, 800, 960, 1200, 1600, 2400, 3200]), k = R.int(1, 4), u = R.pick(TU), T = R.int(u[2], u[3]), t = k * T;
      return N(`The activity of a source falls from ${A0} Bq to ${A0 / Math.pow(2, k)} Bq in ${t} ${u[1]}. What is its half-life, in ${u[1]}?`, T, u[0] === 's' ? 's' : u[0] === 'min' ? 'min' : u[1],
        [`${A0} → ${A0 / Math.pow(2, k)} is ${k} halving${k > 1 ? 's' : ''}`, `half-life = ${t} ÷ ${k}`, `= ${T} ${u[1]}`], 'Count how many times the activity halves.');
    } },
    { d: 3, make(R) {
      const b = R.int(15, 40), C0 = R.pick([480, 640, 800, 960, 1280]), k = R.int(2, 4), T = R.int(2, 20), t = k * T;
      return N(`A detector reads ${C0 + b} counts/min near a source at the start and ${C0 / Math.pow(2, k) + b} counts/min after ${t} minutes. The background count is ${b} counts/min. What is the half-life of the source, in minutes?`, T, 'min',
        [`corrected: ${C0 + b} − ${b} = ${C0} and ${C0 / Math.pow(2, k) + b} − ${b} = ${C0 / Math.pow(2, k)}`, `${C0} → ${C0 / Math.pow(2, k)} is ${k} half-lives`, `half-life = ${t} ÷ ${k} = ${T} min`], 'Subtract background before halving.');
    } },
    { d: 2, make(R) {
      const k = R.int(2, 5), u = R.pick(TU), T = R.int(u[2], u[3]), asPct = R.r() < 0.5, frac = asPct ? S(100 / Math.pow(2, k)) + '%' : '1/' + Math.pow(2, k);
      return N(`A radioactive isotope has a half-life of ${T} ${u[1]}. How long does it take for its activity to fall to ${frac} of its starting value, in ${u[1]}?`, k * T, u[0] === 's' ? 's' : u[0] === 'min' ? 'min' : u[1],
        [`${frac} = (½)^${k}, so ${k} half-lives`, `t = ${k} × ${T}`, `t = ${k * T} ${u[1]}`], 'Each half-life halves what is left.');
    } },
    { d: 3, make(R) {
      const m0 = R.pick([4, 8, 10, 12, 16, 20, 24, 40]), u = R.pick(TU), T = R.int(u[2], u[3]), k = R.int(1, 4), left = m0 / Math.pow(2, k);
      return N(`A sample starts with ${m0} g of a radioactive isotope of half-life ${T} ${u[1]}. What mass of it has decayed after ${k * T} ${u[1]}?`, m0 - left, 'g',
        [`${k} half-lives: left = ${m0} ÷ ${Math.pow(2, k)} = ${S(left)} g`, `decayed = ${m0} − ${S(left)}`, `= ${S(m0 - left)} g`], 'The question asks what has decayed, not what is left.');
    } },
    { d: 3, make(R) {
      const k = R.int(1, 4), age = k * 5700, ob = R.pick([['wooden bowl', 'living wood'], ['piece of bone', 'living bone'], ['scrap of cloth', 'freshly grown plant fibre'], ['charcoal sample', 'living wood'], ['seed', 'a living plant']]), pct = R.r() < 0.5;
      return N(`Carbon-14 has a half-life of 5700 years. An ancient ${ob[0]} has ${pct ? S(100 / Math.pow(2, k)) + '%' : '1/' + Math.pow(2, k)} of the carbon-14 activity of ${ob[1]}. Roughly how old is it, in years?`, age, 'years',
        [`${pct ? S(100 / Math.pow(2, k)) + '%' : '1/' + Math.pow(2, k)} = (½)^${k}: ${k} half-li${k > 1 ? 'ves' : 'fe'}`, `age = ${k} × 5700`, `= ${age} years`], 'Living things stop taking in carbon-14 when they die.');
    } },
    { d: 1, make(R) {
      return F(R, [
        ['What is the half-life of a radioactive isotope?', 'the time for half the nuclei in a sample to decay', ['half the time for all the nuclei to decay', 'the time for a nucleus to lose half its mass', 'the time for the activity to reach zero'], 'It is the same for every sample of that isotope.'],
        ['Why can we not predict when a particular nucleus will decay?', 'radioactive decay is random', ['it depends on the temperature', 'nuclei decay in order', 'it depends on how the sample is stored'], 'We can only predict what happens to large numbers.'],
        ['Which change alters the half-life of an isotope?', 'none of these: it is fixed for each isotope', ['heating it', 'putting it under high pressure', 'dissolving it in water'], 'Decay happens in the nucleus and is not affected by conditions.'],
        ['Why do the counts from a radioactive source go up and down from one minute to the next?', 'decay is random', ['the detector is broken', 'the half-life keeps changing', 'the source gets hotter'], 'Average several readings.'],
        ['Why does the activity of a sample decrease over time?', 'there are fewer undecayed nuclei left to decay', ['the nuclei get bigger', 'the half-life increases', 'the sample cools down'], 'Activity depends on the number of unstable nuclei.']
      ]);
    } },
    { d: 2, make(R) {
      return F(R, [
        ['Which half-life suits a medical tracer injected into a patient?', 'a few hours', ['a few seconds', 'thousands of years', 'millions of years'], 'Long enough to do the test, short enough to fade from the body.'],
        ['Which half-life suits the source in a smoke alarm?', 'hundreds of years', ['a few seconds', 'a few minutes', 'a few hours'], 'It must last the life of the alarm.'],
        ['Which isotope is used to date things that were once alive?', 'carbon-14', ['uranium-238', 'americium-241', 'cobalt-60'], 'Its half-life is about 5700 years.'],
        ['Why is a long half-life a problem for nuclear waste?', 'it stays radioactive for a very long time', ['it decays too quickly to use', 'it becomes more radioactive', 'it turns into uranium'], 'It must be stored safely for thousands of years.'],
        ['Why is a gamma emitter with a short half-life used to check for leaks in a pipe?', 'it can be detected through the ground, and soon decays away', ['it is stopped by the pipe', 'it lasts for centuries', 'it is not ionising'], 'Gamma passes through soil; short half-life limits harm.']
      ]);
    } }
  ]);

  /* ---------------- Earth and Moon ---------------- */
  G('gcse-earth-moon', [
    { d: 1, make(R) {
      return F(R, [
        ['What causes day and night?', 'the Earth spinning on its axis once in about 24 hours', ['the Earth orbiting the Sun once a year', 'the Moon orbiting the Earth', 'the tilt of the Earth\'s axis'], 'Half the Earth faces the Sun at any time.'],
        ['What does one year measure?', 'the time for the Earth to orbit the Sun once', ['the time for the Earth to spin once', 'the time for the Moon to orbit the Earth', 'the time for the Sun to orbit the Earth'], 'About 365 days.'],
        ['What does one month roughly measure?', 'the time for the Moon to orbit the Earth once', ['the time for the Earth to orbit the Sun', 'the time for the Earth to spin once', 'the time for the Moon to spin 30 times'], 'About 27 to 29 days.'],
        ['What causes the seasons?', 'the tilt of the Earth\'s axis as it orbits the Sun', ['the Earth\'s distance from the Sun changing', 'the Earth spinning on its axis', 'the Moon blocking the Sun'], 'The tilt changes how high the Sun gets and how long days are.'],
        ['Why does the Sun appear to rise in the east and set in the west?', 'the Earth spins from west to east', ['the Sun orbits the Earth each day', 'the Earth spins from east to west', 'the Earth orbits the Sun each day'], 'The Sun itself is not moving across our sky.'],
        ['Why do we see the Moon?', 'it reflects light from the Sun', ['it gives out its own light', 'it reflects light from the Earth only', 'it glows because it is hot'], 'The Moon gives out no light of its own.'],
        ['How long does the Earth take to spin once on its axis?', 'about 24 hours', ['about 365 days', 'about 28 days', 'about 12 hours'], 'One spin is one day.']
      ]);
    } },
    { d: 2, make(R) {
      return F(R, [
        ['Why is it summer in the northern hemisphere in June?', 'the northern hemisphere is tilted towards the Sun', ['the Earth is closest to the Sun in June', 'the Sun is hotter in June', 'the Earth spins faster in June'], 'The Earth is actually closest to the Sun in January.'],
        ['In summer, how do the days and the Sun\'s height compare with winter?', 'days are longer and the Sun is higher in the sky', ['days are shorter and the Sun is higher', 'days are longer and the Sun is lower', 'both are the same'], 'More hours of sunlight, more concentrated.'],
        ['When it is summer in the northern hemisphere, what season is it in the southern hemisphere?', 'winter', ['summer', 'spring', 'autumn'], 'The southern half is tilted away from the Sun.'],
        ['Why is sunlight more concentrated when the Sun is high in the sky?', 'the same energy falls on a smaller area of ground', ['the Sun is closer', 'there is more air to pass through', 'the light travels faster'], 'Low Sun spreads light over a larger area.'],
        ['Near the equator, why do the seasons change very little?', 'the Sun is always high and days stay close to 12 hours', ['the equator is not tilted', 'the equator is closest to the Sun', 'it never gets dark'], 'The tilt matters most near the poles.'],
        ['What is the tilt of the Earth\'s axis, roughly?', 'about 23°', ['0°', 'about 45°', 'about 90°'], 'The tilt stays pointing the same way through the year.']
      ]);
    } },
    { d: 2, make(R) {
      return F(R, [
        ['Why does the Moon show phases?', 'we see different amounts of its sunlit half as it orbits the Earth', ['the Earth\'s shadow covers part of it each night', 'the Moon changes shape', 'clouds hide part of it'], 'The Sun always lights one half of the Moon.'],
        ['Where is the Moon at full moon?', 'on the opposite side of the Earth from the Sun', ['between the Earth and the Sun', 'at right angles to the Sun', 'behind the Sun'], 'We see the whole sunlit face.'],
        ['Where is the Moon at new moon?', 'between the Earth and the Sun', ['on the opposite side of the Earth from the Sun', 'behind the Earth\'s shadow', 'at right angles to the Sun'], 'The sunlit side faces away from us.'],
        ['About how long does the Moon take to go through all its phases?', 'about a month', ['about a day', 'about a week', 'about a year'], 'Roughly 29.5 days from new moon to new moon.'],
        ['Why do we always see the same face of the Moon?', 'it spins once on its axis in the same time as it orbits the Earth', ['it does not spin', 'it spins once a day', 'the Earth blocks the other side'], 'Its spin and orbit are matched.']
      ]);
    } },
    { d: 2, make(R) {
      if (R.r() < 0.5) { const h = R.step(0.5, 12, 0.5); return N(`The Earth turns once (360°) in 24 hours. Through what angle does it turn in ${f(h)} hours?`, 15 * h, '°', ['360° ÷ 24 h = 15° per hour', `${f(h)} × 15 = ${S(15 * h)}°`], 'The Sun appears to move across the sky at the same rate.'); }
      const a = R.int(1, 12) * 10, t = a / 15;
      return N(`The Earth turns once (360°) in 24 hours. How many hours does it take to turn through ${a}°?`, t, 'hours', ['360° ÷ 24 h = 15° per hour', `t = ${a} ÷ 15 = ${S(t)} hours`], 'Divide the angle by 15° per hour.');
    } },
    { d: 3, make(R) {
      const d = R.int(363, 406) * 1e6, t = d / c0;
      return N(`The Moon is ${f(d / 1000)} km from the Earth. How long does light from the Moon take to reach the Earth? (c = 3.0 × 10⁸ m/s)`, t, 's',
        [`d = ${f(d)} m`, `t = d ÷ c = ${f(d)} ÷ 3.0 × 10⁸`, `t = ${S(t)} s`], 'Change km to m before dividing by the speed of light.');
    } }
  ]);

  /* ---------------- The Solar System ---------------- */
  const PLAN = [['Mercury', 5.8e10, 88], ['Venus', 1.08e11, 225], ['Earth', 1.5e11, 365], ['Mars', 2.28e11, 687], ['Jupiter', 7.78e11, 4330], ['Saturn', 1.43e12, 10760], ['Uranus', 2.87e12, 30690], ['Neptune', 4.5e12, 60190]];
  G('gcse-solar-system', [
    { d: 2, make(R) {
      const p = R.pick(PLAN), T = p[2] * 24 * 3600, v = 2 * Math.PI * p[1] / T / 1000;
      return N(`${p[0]} orbits the Sun at an average radius of ${f(p[1])} m and takes ${p[2]} days for one orbit. What is its average orbital speed, in km/s?`, v, 'km/s',
        [`T = ${p[2]} × 24 × 3600 = ${S(T)} s`, `v = 2πr ÷ T = 2π × ${f(p[1])} ÷ ${S(T)}`, `v = ${S(v * 1000)} m/s = ${S(v)} km/s`], 'Change the period to seconds first.');
    } },
    { d: 3, make(R) {
      const r = R.int(67, 80) * 100, v = +Math.sqrt(3.986e5 / r).toFixed(2), T = 2 * Math.PI * r / v / 60;
      return N(`A satellite moves in a circular orbit of radius ${r} km at ${f(v)} km/s. What is its orbital period, in minutes?`, T, 'min',
        ['v = 2πr ÷ T, so T = 2πr ÷ v', `T = 2π × ${r} ÷ ${f(v)} = ${S(T * 60)} s`, `T = ${S(T)} min`], 'Keep km with km/s, then change seconds to minutes.');
    } },
    { d: 2, make(R) {
      const p = R.pick(PLAN), t = p[1] / c0 / 60;
      return N(`${p[0]} is ${f(p[1])} m from the Sun on average. How long does sunlight take to reach it, in minutes? (c = 3.0 × 10⁸ m/s)`, t, 'min',
        [`t = d ÷ c = ${f(p[1])} ÷ 3.0 × 10⁸`, `t = ${S(t * 60)} s`, `t = ${S(t)} min`], 'Light from the Sun takes about 8 minutes to reach the Earth.');
    } },
    { d: 1, make(R) {
      const ids = R.shuffle([0, 1, 2, 3, 4, 5, 6, 7]).slice(0, 4), ask = R.pick(['longest orbital period', 'shortest orbital period', 'greatest distance from the Sun', 'fastest orbital speed']);
      const far = ask === 'longest orbital period' || ask === 'greatest distance from the Sun', k = far ? Math.max(...ids) : Math.min(...ids);
      return C(R, `Of ${ids.map(i => PLAN[i][0]).join(', ')}, which has the ${ask}?`, PLAN[k][0], ids.filter(i => i !== k).map(i => PLAN[i][0]),
        'Order from the Sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune. Further planets move more slowly and take longer to orbit.');
    } },
    { d: 1, make(R) {
      return F(R, [
        ['Which planets are small and rocky?', 'Mercury, Venus, Earth and Mars', ['Jupiter, Saturn, Uranus and Neptune', 'only Earth', 'all eight planets'], 'The four inner planets are rocky.'],
        ['Which planets are gas giants?', 'Jupiter and Saturn', ['Mercury and Venus', 'Earth and Mars', 'Venus and Mars'], 'The outer planets are large and made mostly of gas or ice.'],
        ['Where is the asteroid belt?', 'between Mars and Jupiter', ['between Earth and Mars', 'beyond Neptune', 'between Venus and Earth'], 'It is a ring of rocky bodies.'],
        ['What keeps the planets in orbit around the Sun?', 'the gravitational attraction of the Sun', ['the Sun\'s magnetic field', 'the planets\' own spin', 'light pressure from the Sun'], 'Gravity provides the force towards the Sun.'],
        ['What do moons orbit?', 'planets', ['the Sun directly', 'asteroids only', 'stars other than the Sun'], 'Natural satellites orbit planets.'],
        ['What is a comet?', 'a ball of ice and dust in a very elongated orbit around the Sun', ['a small planet', 'a moon of Jupiter', 'a star'], 'Its tail forms when it nears the Sun.']
      ]);
    } },
    { d: 2, make(R) {
      return F(R, [
        ['A comet moves on an elliptical orbit. Where is it moving fastest?', 'closest to the Sun', ['furthest from the Sun', 'it moves at a constant speed', 'halfway along its orbit'], 'It gains kinetic energy as it falls towards the Sun.'],
        ['How does the Sun\'s gravitational field strength change further from the Sun?', 'it decreases', ['it increases', 'it stays the same', 'it reverses'], 'Further planets feel a weaker pull.'],
        ['Why do outer planets take longer to orbit the Sun?', 'they travel further each orbit and move more slowly', ['they are heavier', 'they spin more slowly', 'they are colder'], 'Weaker gravity far out means lower orbital speeds.'],
        ['Where is the Sun in a planet\'s elliptical orbit?', 'at one focus, not the centre', ['exactly at the centre', 'outside the ellipse', 'at the far end'], 'Most planet orbits are nearly circular.'],
        ['Why is the Sun\'s gravity so strong compared with the planets\'?', 'it has most of the mass of the Solar System', ['it is the hottest', 'it is made of gas', 'it is the closest'], 'Gravitational field strength depends on mass.'],
        ['How did the Solar System form?', 'gravity pulled a cloud of gas and dust together; the planets formed from a disc around the young Sun', ['the planets broke off from the Sun', 'the Earth formed first and captured the Sun', 'it has always existed'], 'This is the accretion model.']
      ]);
    } }
  ]);

  /* ---------------- Stars ---------------- */
  G('gcse-stars', [
    { d: 1, make(R) {
      return F(R, [
        ['What is the Sun mostly made of?', 'hydrogen and helium', ['iron and nickel', 'oxygen and nitrogen', 'carbon and silicon'], 'It is a medium-sized star.'],
        ['How does the Sun release energy?', 'nuclear fusion of hydrogen into helium', ['burning hydrogen gas', 'nuclear fission of uranium', 'chemical reactions of carbon'], 'Fusion happens in its hot, dense core.'],
        ['In which parts of the spectrum does the Sun give out most of its energy?', 'infrared, visible light and ultraviolet', ['radio waves only', 'X-rays and gamma rays only', 'microwaves only'], 'Its surface is about 5800 K.'],
        ['What kind of star is the Sun?', 'a medium-sized, stable star', ['a red giant', 'a white dwarf', 'a neutron star'], 'It is about halfway through its stable life.'],
        ['What is a galaxy?', 'a huge collection of billions of stars held together by gravity', ['a group of planets', 'a single large star', 'a cloud of dust in the Solar System'], 'The Sun is one star in the Milky Way.'],
        ['What is the Milky Way?', 'the galaxy our Solar System is in', ['the Solar System', 'the nearest star', 'the whole Universe'], 'It contains billions of stars.']
      ]);
    } },
    { d: 2, make(R) {
      const it = R.pick([
        ['an interstellar cloud of gas and dust', 'any star', 'a protostar'], ['a protostar', 'any star', 'a stable star'], ['a stable star like the Sun', 'a low-mass star', 'a red giant'],
        ['a red giant', 'a low-mass star', 'a planetary nebula and a white dwarf'], ['a stable star much more massive than the Sun', 'a high-mass star', 'a red supergiant'],
        ['a red supergiant', 'a high-mass star', 'a supernova'], ['a supernova', 'a high-mass star', 'a nebula and a neutron star or black hole']]);
      return C(R, `In the life of ${it[1]}, what comes after ${it[0]}?`, it[2], ['a protostar', 'a stable star', 'a red giant', 'a planetary nebula and a white dwarf', 'a red supergiant', 'a supernova', 'a nebula and a neutron star or black hole'].filter(x => !it[0].includes(x.slice(2))),
        'Low mass: protostar → stable star → red giant → planetary nebula + white dwarf. High mass: … → red supergiant → supernova → neutron star or black hole.');
    } },
    { d: 2, make(R) {
      return F(R, [
        ['Why is a star stable for most of its life?', 'the inward pull of gravity is balanced by outward pressure from fusion energy', ['it has no gravity', 'fusion has stopped', 'it is cooling down'], 'The balance holds for billions of years.'],
        ['What makes a protostar heat up?', 'gravity pulls the gas inwards, so it gets denser and hotter', ['fusion of iron', 'a supernova inside it', 'light from other stars'], 'Fusion starts once the core is hot enough.'],
        ['What happens when a stable star runs out of hydrogen in its core?', 'it expands to become a red giant or red supergiant', ['it becomes a protostar', 'it disappears', 'it becomes a planet'], 'Fusion moves to other elements and shells.'],
        ['What is left after a low-mass star like the Sun throws off its outer layers?', 'a white dwarf', ['a black hole', 'a neutron star', 'a red supergiant'], 'The outer layers form a planetary nebula.'],
        ['What can be left after a supernova?', 'a neutron star or a black hole', ['a white dwarf', 'a protostar', 'a red giant'], 'Which one depends on the mass left.'],
        ['Where were elements heavier than iron made?', 'in supernova explosions', ['in the Sun\'s core today', 'in the Big Bang', 'in planets'], 'Supernovae scatter them into new nebulae.']
      ]);
    } },
    { d: 3, make(R) {
      return F(R, [
        ['Why do new stars and planets contain heavy elements?', 'they form from nebulae holding material from earlier supernovae', ['all elements were made in the Big Bang', 'they make heavy elements by fission', 'they capture them from comets'], 'We are made of material from old stars.'],
        ['What is a black hole?', 'an object so dense that not even light can escape its gravity', ['a hole in space with nothing in it', 'a dark cloud of dust', 'a star that has gone cold'], 'It can form after a very massive star\'s supernova.'],
        ['Which kind of star will end as a black hole?', 'one of very high mass', ['one like the Sun', 'any red giant', 'a white dwarf'], 'Only the most massive stars collapse that far.'],
        ['What is a light-year?', 'the distance light travels in one year', ['the time light takes to reach Earth', 'one year on another planet', 'the brightness of a star'], 'It is about 9.5 × 10¹⁵ m.'],
        ['Roughly how many light-years across is the Milky Way?', 'about 100 000', ['about 100', 'about 1', 'about 10 billion'], 'Light takes about 100 000 years to cross it.'],
        ['Why does a red giant look red?', 'its outer layers have expanded and cooled', ['it is hotter than the Sun', 'it is made of iron', 'it is moving towards us'], 'Cooler surfaces glow redder.']
      ]);
    } }
  ]);

  /* ---------------- The Universe: red-shift and the Big Bang ---------------- */
  const LY = 9.5e15, YR = 3.15e7;
  G('gcse-orbits', [
    { d: 2, make(R) {
      const v = R.int(10, 300) * 100, H = R.step(2.0, 2.4, 0.1) * 1e-18, d = +(v * 1000 / H).toPrecision(2), H0 = v * 1000 / d;
      return N(`A galaxy is ${f(d)} m away and moving away from us at ${f(v)} km/s. Use these to find the Hubble constant H₀, in per second (s⁻¹).`, H0, 's⁻¹',
        [`v = ${f(v * 1000)} m/s`, `H₀ = v ÷ d = ${f(v * 1000)} ÷ ${f(d)}`, `H₀ = ${S(H0)} s⁻¹`], 'Change km/s to m/s so the units cancel to s⁻¹.');
    } },
    { d: 2, make(R) {
      const v = R.int(10, 300) * 100, d = v * 1000 / 2.2e-18;
      return N(`A galaxy is moving away at ${f(v)} km/s. Taking H₀ = 2.2 × 10⁻¹⁸ s⁻¹, how far away is it, in m?`, d, 'm',
        ['d = v ÷ H₀', `d = ${f(v * 1000)} ÷ 2.2 × 10⁻¹⁸`, `d = ${S(d)} m`], 'Use v in m/s.');
    } },
    { d: 3, make(R) {
      const v = R.int(10, 300) * 100, d = v * 1000 / 2.2e-18, ly = d / LY / 1e6;
      return N(`A galaxy recedes at ${f(v)} km/s. Taking H₀ = 2.2 × 10⁻¹⁸ s⁻¹ and 1 light-year = 9.5 × 10¹⁵ m, how far away is it, in millions of light-years?`, ly, 'million light-years',
        [`d = ${f(v * 1000)} ÷ 2.2 × 10⁻¹⁸ = ${S(d)} m`, `in light-years: ${S(d)} ÷ 9.5 × 10¹⁵ = ${S(d / LY)}`, `= ${S(ly)} million light-years`], 'Find the distance in m first, then convert.');
    } },
    { d: 3, make(R) {
      const H = R.step(2.0, 2.5, 0.1), t = 1 / (H * 1e-18), y = t / YR;
      return N(`If H₀ = ${f(H)} × 10⁻¹⁸ s⁻¹, estimate the age of the Universe from 1/H₀, in years. (1 year = 3.15 × 10⁷ s)`, y, 'years',
        [`age ≈ 1 ÷ H₀ = 1 ÷ ${f(H)} × 10⁻¹⁸ = ${S(t)} s`, `÷ 3.15 × 10⁷ s per year`, `≈ ${S(y)} years`], 'The Universe is about 13 to 14 billion years old.');
    } },
    { d: 1, make(R) {
      const s = R.pick([['Proxima Centauri', 4.2], ['Sirius', 8.6], ['Vega', 25], ['Arcturus', 37], ['Aldebaran', 65], ['Polaris', 430], ['Betelgeuse', 550], ['Deneb', 2600]]), d = s[1] * LY;
      return N(`The star ${s[0]} is ${s[1]} light-years away. How far is that in metres? (1 light-year = 9.5 × 10¹⁵ m)`, d, 'm',
        ['distance = light-years × 9.5 × 10¹⁵ m', `= ${s[1]} × 9.5 × 10¹⁵`, `= ${S(d)} m`], 'A light-year is a distance, not a time.');
    } },
    { d: 1, make(R) {
      return F(R, [
        ['What is red-shift?', 'an increase in the observed wavelength of light from a galaxy moving away', ['a decrease in wavelength from a galaxy moving closer', 'light turning red as it cools', 'the colour of red giant stars'], 'Light from receding galaxies is stretched.'],
        ['What does red-shift of light from distant galaxies show?', 'the galaxies are moving away from us', ['the galaxies are moving towards us', 'the galaxies are cooling', 'the galaxies are not moving'], 'Further galaxies show more red-shift.'],
        ['How does a galaxy\'s speed of recession depend on its distance?', 'further galaxies move away faster', ['nearer galaxies move away faster', 'all move at the same speed', 'speed does not depend on distance'], 'v = H₀d.'],
        ['What does the Big Bang theory say?', 'the Universe began from a tiny, very hot, dense point and has been expanding since', ['the Universe has always been the same size', 'the Universe is shrinking', 'the Sun exploded to make the planets'], 'Red-shift and the CMBR support it.'],
        ['Which two pieces of evidence support the Big Bang?', 'red-shift of distant galaxies and the cosmic microwave background radiation', ['sunspots and eclipses', 'the seasons and the Moon\'s phases', 'comets and asteroids'], 'Both point to an expanding Universe that was once hot.']
      ]);
    } },
    { d: 2, make(R) {
      return F(R, [
        ['What is the cosmic microwave background radiation (CMBR)?', 'microwave radiation reaching us from all directions, left over from the early Universe', ['radiation from microwave ovens', 'light from the Sun reflected by the Moon', 'radio signals from other planets'], 'It was released soon after the Big Bang.'],
        ['Why is the CMBR now in the microwave region?', 'its wavelength has been stretched as the Universe expanded', ['it was always microwaves', 'it is made by the Sun', 'it is absorbed by the atmosphere'], 'It started as much shorter-wavelength radiation.'],
        ['From which direction does the CMBR reach us?', 'from all directions, almost evenly', ['only from the Sun', 'only from the Milky Way centre', 'only from the north'], 'It fills the whole Universe.'],
        ['What does the Hubble constant H₀ tell us?', 'how a galaxy\'s speed of recession depends on its distance', ['the speed of light', 'the mass of a galaxy', 'the age of the Sun'], 'H₀ = v ÷ d.'],
        ['How is the speed of a distant galaxy found?', 'from the red-shift of its light', ['from its brightness', 'from its colour alone', 'from its size in the sky'], 'More red-shift means a faster recession.']
      ]);
    } }
  ]);
})();
