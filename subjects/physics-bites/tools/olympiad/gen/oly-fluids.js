  /* ---------- Olympiad: fluids ---------- */
  G('oly-fluids', [
    { d: 1, make(R) {
      const h = R.step(0.1, 5, 0.05), v = Math.sqrt(2 * g * h);
      return N(`Water leaves a small hole ${f(h)} m below the surface of the water in a wide open tank. At what speed does it leave?`, v, 'm/s',
        ['Bernoulli between the surface and the hole: both are at atmospheric pressure, and the surface barely moves', `v = √(2gh) = √(2 × 9.81 × ${f(h)})`, `= ${ans(v, 'm/s')}`], 'Torricelli: the jet is as fast as a stone dropped from the surface.');
    } },
    { d: 1, make(R) {
      const bub = R.r() < 0.5, r = R.step(0.5, 5, 0.1), gam = bub ? R.pick([0.025, 0.030, 0.035]) : R.pick([0.072, 0.059, 0.022]), rr = bub ? r / 100 : r / 1000, dp = (bub ? 4 : 2) * gam / rr;
      return N(bub ? `What is the excess pressure inside a soap bubble of radius ${f(r)} cm, if the soap solution has surface tension ${f(gam)} N/m?` : `What is the excess pressure inside a liquid drop of radius ${f(r)} mm, if the liquid has surface tension ${f(gam)} N/m?`, dp, 'Pa',
        [bub ? 'A soap film has two surfaces, so Δp = 4γ/r' : 'A drop has one surface, so Δp = 2γ/r', `Δp = ${bub ? 4 : 2} × ${f(gam)} / ${f(rr)}`, `= ${ans(dp, 'Pa')}`], 'Surface tension squeezes the inside of a curved surface: 2γ/r per surface.');
    } },
    { d: 1, make(R) {
      const r = R.step(0.1, 1, 0.05), [nm, gam, rho, th] = R.pick([['water', 0.072, 1000, 0], ['water', 0.072, 1000, 20], ['ethanol', 0.022, 790, 0], ['glycerol', 0.063, 1260, 0]]), h = 2 * gam * cos(th) / (rho * g * r / 1000);
      return N(`How high does ${nm} (surface tension ${f(gam)} N/m, density ${f(rho)} kg/m³) rise in a glass tube of internal radius ${f(r)} mm${th ? ', if the contact angle is ' + f(th) + '°' : ', with a contact angle of zero'}?`, h, 'm',
        ['Surface tension around the rim holds up the column: 2πrγ cos θ = πr²hρg', `h = 2γ cos θ/(ρgr) = 2 × ${f(gam)} × ${s3(cos(th))} / (${f(rho)} × 9.81 × ${f(r / 1000)})`, `= ${ans(h, 'm')}`], 'Capillary rise is inversely proportional to the radius of the tube.');
    } },
    facts(1, [
      { q: 'The excess pressure inside a soap bubble of radius r is', a: '4γ/r, because the film has two surfaces', x: ['2γ/r, the same as a drop', 'γ/r', '8γ/r'] },
      { q: 'Halving the radius of a capillary tube makes the water rise', a: 'twice as high', x: ['half as high', 'four times as high', 'to the same height'] },
      { q: 'Water in a tank accelerating horizontally has a surface that is', a: 'a tilted plane, higher at the back', x: ['horizontal', 'a tilted plane, higher at the front', 'curved like a parabola'] },
      { q: 'The free surface of water spinning steadily in a bucket is', a: 'a paraboloid', x: ['a cone', 'flat', 'a hemisphere'] },
      { q: 'In Bernoulli’s equation, where a horizontal pipe narrows the pressure', a: 'falls, because the water speeds up', x: ['rises, because the water is squeezed', 'stays the same', 'falls, because the water slows down'] },
      { q: 'A floating body displaces', a: 'its own weight of fluid', x: ['its own volume of fluid', 'half its weight of fluid', 'a volume of fluid set by its shape only'] },
      { q: 'Stokes’ law for the drag on a sphere is valid when', a: 'the Reynolds number is much less than 1', x: ['the Reynolds number is much greater than 1', 'the sphere moves faster than sound', 'the fluid has no viscosity'] },
      { q: 'A small hole is made half way down a tank of water of depth H standing on the ground. The jet lands at a distance', a: 'H, the greatest possible range', x: ['H/2', '2H', '√2 H'] }
    ], 'Fluids: pressure, surface tension and flow in one line each.'),
    { d: 2, make(R) {
      const a = R.step(0.5, 4, 0.1), Lt = R.step(0.5, 3, 0.1), dh = Lt * a / g;
      return N(`A tank ${f(Lt)} m long, partly filled with water, accelerates horizontally along its length at ${f(a)} m/s². How much higher is the water at the back wall than at the front wall?`, dh, 'm',
        [`In the tank’s frame the surface is at right angles to g − a, so tan θ = a/g = ${s3(a / g)}`, `Δh = L tan θ = ${f(Lt)} × ${s3(a / g)}`, `= ${ans(dh, 'm')}`], 'The surface tilts so that it is at right angles to the effective gravity.');
    } },
    { d: 2, make(R) {
      const rpm = R.int(30, 200), Rb = R.step(0.05, 0.3, 0.01), w = rpm * 2 * PI / 60, dz = w * w * Rb * Rb / (2 * g);
      return N(`A cylindrical container of radius ${f(Rb)} m holding water spins steadily about its vertical axis at ${f(rpm)} revolutions per minute. How much higher is the water at the wall than at the centre?`, dz, 'm',
        [`ω = ${f(rpm)} × 2π/60 = ${s3(w)} rad/s`, `The surface is a paraboloid: Δz = ω²R²/2g = ${s3(w)}² × ${f(Rb)}² / 19.62`, `= ${ans(dz, 'm')}`], 'Rotating liquid: the surface slope is ω²r/g.');
    } },
    { d: 2, make(R) {
      const H = R.step(0.5, 3, 0.1), h = R.step(0.1, +(H - 0.1).toFixed(2), 0.05), y = H - h, x = 2 * Math.sqrt(h * y);
      return N(`A wide tank standing on level ground holds water to a depth of ${f(H)} m. A small hole is made in its side ${f(h)} m below the water surface. How far from the tank does the jet land?`, x, 'm',
        [`Speed v = √(2gh); the hole is ${s3(y)} m above the ground, so the fall time is √(2y/g)`, 'Range = v × t = 2√(hy)', `= 2√(${f(h)} × ${s3(y)}) = ${ans(x, 'm')}`], 'Range is largest when the hole is half way down.');
    } },
    { d: 2, make(R) {
      const [nm, rs] = R.pick([['steel', 7800], ['glass', 2500], ['lead', 11300], ['aluminium', 2700]]), [fl, rf, eta] = R.pick([['glycerol', 1260, 1.40], ['castor oil', 960, 0.99], ['golden syrup', 1430, 50]]), r = R.step(0.3, 1.5, 0.1), v = 2 * Math.pow(r / 1000, 2) * (rs - rf) * g / (9 * eta);
      return N(`A small ${nm} sphere (density ${f(rs)} kg/m³) of radius ${f(r)} mm falls through ${fl} (density ${f(rf)} kg/m³, viscosity ${f(eta)} Pa s). Assuming Stokes’ law, what is its terminal velocity?`, v, 'm/s',
        ['Weight − buoyancy = Stokes drag: (4/3)πr³(ρ_s − ρ_f)g = 6πηrv', `v = 2r²(ρ_s − ρ_f)g/9η = 2 × (${f(r / 1000)})² × ${f(rs - rf)} × 9.81 / (9 × ${f(eta)})`, `= ${ans(v, 'm/s')}`], 'Terminal velocity in the Stokes regime grows as the radius squared.');
    } },
    { d: 2, make(R) {
      let d1, d2, Q, v1, v2, n = 0; do { d1 = R.step(3, 10, 0.5); d2 = R.step(1, +(d1 - 1).toFixed(1), 0.5); Q = R.step(0.5, 5, 0.5); v1 = Q / 1000 / (PI * Math.pow(d1 / 200, 2)); v2 = v1 * Math.pow(d1 / d2, 2); n++; } while (v2 > 8 && n < 100);
      const dp = 0.5 * 1000 * (v2 * v2 - v1 * v1);
      return N(`Water flows at ${f(Q)} litres per second along a horizontal pipe that narrows from ${f(d1)} cm to ${f(d2)} cm in diameter. What is the pressure difference between the wide and narrow parts?`, dp, 'Pa',
        [`v₁ = Q/A₁ = ${s3(v1)} m/s; continuity gives v₂ = v₁(d₁/d₂)² = ${s3(v2)} m/s`, 'Bernoulli at one height: Δp = ½ρ(v₂² − v₁²)', `= ½ × 1000 × (${s3(v2)}² − ${s3(v1)}²) = ${ans(dp, 'Pa')}`], 'The water speeds up in the narrow part, so its pressure falls.');
    } },
    { d: 2, make(R) {
      const h = R.step(0.1, 1.5, 0.05), a = R.step(0.5, 5, 0.1), up = R.r() < 0.6, p = 1000 * (up ? g + a : g - a) * h;
      return N(`A tank of water ${f(h)} m deep is in a lift accelerating ${up ? 'upwards' : 'downwards'} at ${f(a)} m/s². What is the gauge pressure at the bottom of the tank?`, p, 'Pa',
        [`In the lift’s frame the effective gravity is g ${up ? '+' : '−'} a = ${s3(up ? g + a : g - a)} m/s²`, `p = ρg_eff h = 1000 × ${s3(up ? g + a : g - a)} × ${f(h)}`, `= ${ans(p, 'Pa')}`], 'In an accelerating container, replace g by the effective gravity.');
    } },
    { d: 3, make(R) {
      const r = R.step(0.5, 2, 0.25), [rs, rf] = R.pick([[7800, 900], [7800, 1260], [2500, 880], [11300, 960]]), v = p3(2 * Math.pow(r / 1000, 2) * (rs - rf) * g / (9 * R.step(1, 6, 0.1))), eta = 2 * Math.pow(r / 1000, 2) * (rs - rf) * g / (9 * v);
      return N(`In a falling-ball viscometer, a sphere of radius ${f(r)} mm and density ${f(rs)} kg/m³ falls through a liquid of density ${f(rf)} kg/m³ at a steady ${f(v)} m/s. Assuming Stokes’ law, what is the viscosity of the liquid?`, eta, 'Pa s',
        ['At terminal velocity: 6πηrv = (4/3)πr³(ρ_s − ρ_f)g', `η = 2r²(ρ_s − ρ_f)g/9v = 2 × (${f(r / 1000)})² × ${f(rs - rf)} × 9.81 / (9 × ${f(v)})`, `= ${ans(eta, 'Pa s')}`], 'Timing a falling ball measures viscosity, if the Reynolds number is small.');
    } },
    { d: 3, make(R) {
      const Rb = R.step(0.05, 0.3, 0.01), h0 = R.step(0.1, 0.4, 0.01), fb0 = R.step(0.03, 0.2, 0.01), fb = fb0 === h0 ? +(fb0 + 0.01).toFixed(2) : fb0, spill = fb < h0, lim = spill ? fb : h0, w = Math.sqrt(4 * g * lim) / Rb;
      return N(`An open cylinder of radius ${f(Rb)} m holds water ${f(h0)} m deep, with the rim ${f(fb)} m above the water. It is spun faster and faster about its vertical axis. At what angular speed does ${spill ? 'water first spill over the rim' : 'the centre of the bottom first become dry'}?`, w, 'rad/s',
        ['The surface is a paraboloid; the edge rises and the centre falls by the same amount, ω²R²/4g', spill ? `Spilling comes first, because ${f(fb)} m < ${f(h0)} m: ω²R²/4g = ${f(fb)}` : `The bottom dries first, because ${f(h0)} m < ${f(fb)} m: ω²R²/4g = ${f(h0)}`, `ω = √(4g × ${f(lim)}) / ${f(Rb)} = ${ans(w, 'rad/s')}`], 'The paraboloid holds half the volume of its cylinder, so the centre drops as much as the edge rises.');
    } },
    { d: 3, make(R) {
      const D = R.step(0.2, 2, 0.1), dh = R.step(0.5, 5, 0.5), H = R.step(0.3, 3, 0.1), ratio = Math.pow(D * 100 / dh, 2), t = ratio * Math.sqrt(2 * H / g);
      return N(`A cylindrical tank of diameter ${f(D)} m holds water ${f(H)} m deep. A hole of diameter ${f(dh)} cm is opened in its base. Using Torricelli’s law, how long does the tank take to empty?`, t, 's',
        [`A dh/dt = −a√(2gh); the area ratio A/a = (${f(D * 100)}/${f(dh)})² = ${s3(ratio)}`, 'Integrating: t = (A/a)√(2H/g)', `t = ${s3(ratio)} × √(2 × ${f(H)} / 9.81) = ${ans(t, 's')}`], 'The outflow slows as the level falls, so the tank takes twice as long as at the starting rate.');
    } },
    facts(3, [
      { q: 'A helium balloon on a string in a car that is turning left moves', a: 'to the left, towards the inside of the bend', x: ['to the right, outwards', 'straight forwards', 'nowhere'] },
      { q: 'A tall, thin block floating upright rolls over because', a: 'its metacentre is below its centre of mass', x: ['its centre of buoyancy is above its centre of mass', 'it displaces less than its own weight', 'surface tension pulls it sideways'] },
      { q: 'In free fall, a bubble in a bottle of water', a: 'does not rise, because the effective gravity is zero', x: ['rises faster than usual', 'sinks to the bottom', 'rises at its usual speed'] },
      { q: 'Water draining through a hole in the base of a tank: halving the depth makes the outflow speed', a: 'fall by a factor of √2', x: ['halve', 'stay the same', 'fall by a factor of 4'] },
      { q: 'When many small droplets merge into one large drop, the temperature of the water', a: 'rises slightly, because surface energy is released', x: ['falls, because energy is needed to merge them', 'does not change', 'rises a lot, enough to boil it'] },
      { q: 'The volume of a paraboloid of rotation is', a: 'half the volume of the cylinder that just contains it', x: ['a third of the cylinder', 'two thirds of the cylinder', 'the same as the cylinder'] },
      { q: 'Inside spinning water, the pressure at a fixed depth below the centre of the surface', a: 'increases with distance from the axis', x: ['decreases with distance from the axis', 'is the same at every radius', 'is zero on the axis'] },
      { q: 'A ball bearing falls through oil in the Stokes regime. If the oil is warmed and its viscosity halves, the terminal velocity', a: 'doubles', x: ['halves', 'rises by √2', 'is unchanged'] }
    ], 'Effective gravity, stability and energy ideas for olympiad fluids.')
  ]);
