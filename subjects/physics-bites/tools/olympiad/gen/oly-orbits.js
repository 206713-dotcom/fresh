  /* ---------- Olympiad: orbits and the effective potential ---------- */
  {
  const ORB_PL = [['the Earth', 5.97e24, 6.37e6], ['Mars', 6.42e23, 3.39e6], ['the Moon', 7.35e22, 1.74e6], ['Venus', 4.87e24, 6.05e6], ['Mercury', 3.30e23, 2.44e6], ['Jupiter', 1.90e27, 6.99e7]];
  const GME = 3.98e14, GMS = 1.33e20, AU = 1.50e11;
  G('oly-orbits', [
    { d: 1, make(R) {
      const [nm, Mp, Rp] = R.pick(ORB_PL), hk = R.step(100, 2000, 50), r = Rp + hk * 1000, v = Math.sqrt(Gc * Mp / r);
      return N(`A satellite orbits ${nm} (mass ${f(Mp)} kg, radius ${f(Rp)} m) in a circular orbit ${f(hk)} km above the surface. What is its orbital speed? (G = 6.67 × 10⁻¹¹ N m² kg⁻²)`, v, 'm/s',
        [`r = R + h = ${f(Rp)} + ${f(hk * 1000)} = ${s3(r)} m`, `v = √(GM/r) = √(6.67 × 10⁻¹¹ × ${f(Mp)} / ${s3(r)})`, `= ${ans(v, 'm/s')}`], 'Gravity provides the centripetal force; measure r from the centre.');
    } },
    { d: 1, make(R) {
      const [nm, Mp, Rp] = R.pick(ORB_PL), hk = R.pick([0, 0, 200, 500, 1000, 5000]), r = Rp + hk * 1000, v = Math.sqrt(2 * Gc * Mp / r);
      return N(`What is the escape speed from ${hk ? 'a point ' + f(hk) + ' km above the surface of ' : 'the surface of '}${nm} (mass ${f(Mp)} kg, radius ${f(Rp)} m)? (G = 6.67 × 10⁻¹¹ N m² kg⁻²)`, v, 'm/s',
        [`Escape needs zero total energy: ½v² = GM/r`, `r = ${s3(r)} m, so v = √(2 × 6.67 × 10⁻¹¹ × ${f(Mp)} / ${s3(r)})`, `= ${ans(v, 'm/s')}`], 'Escape speed is √2 times the circular orbit speed at the same distance.');
    } },
    { d: 1, make(R) {
      const hk = R.step(200, 3000, 100), r = 6.37e6 + hk * 1000, T = 2 * PI * Math.sqrt(r * r * r / GME);
      return N(`A satellite is in a circular orbit ${f(hk)} km above the Earth’s surface. Taking GM for the Earth as 3.98 × 10¹⁴ m³ s⁻² and the Earth’s radius as 6.37 × 10⁶ m, what is its period?`, T, 's',
        [`r = 6.37 × 10⁶ + ${f(hk * 1000)} = ${s3(r)} m`, `T = 2π√(r³/GM) = 2π√((${s3(r)})³ / 3.98 × 10¹⁴)`, `= ${ans(T, 's')} (${s3(T / 60)} minutes)`], 'Kepler’s third law: T² = 4π²r³/GM.');
    } },
    facts(1, [
      { q: 'Kepler’s second law, equal areas in equal times, is a consequence of', a: 'conservation of angular momentum, because gravity exerts no torque about the Sun', x: ['conservation of energy', 'the inverse-square law in particular', 'the Sun being much heavier than the planet'] },
      { q: 'A planet moves fastest when it is', a: 'nearest to the Sun', x: ['furthest from the Sun', 'at the ends of the short axis of the ellipse', 'moving at the same speed everywhere'] },
      { q: 'Two satellites of different masses orbit the Earth on the same circle. Their periods are', a: 'the same, because the satellite’s mass cancels', x: ['longer for the heavier one', 'shorter for the heavier one', 'in the ratio of their masses'] },
      { q: 'The total energy of a bound orbit is', a: 'negative, and depends only on the semi-major axis', x: ['positive', 'zero', 'negative, and depends on how stretched the ellipse is'] },
      { q: 'A body has exactly zero total energy in the Sun’s gravity. Its path is', a: 'a parabola, and it just escapes', x: ['a circle', 'an ellipse', 'a straight line into the Sun'] },
      { q: 'In Kepler’s third law for an elliptical orbit, the length that appears is', a: 'the semi-major axis, half the longest diameter', x: ['the nearest distance', 'the furthest distance', 'the semi-minor axis'] },
      { q: 'A geostationary satellite must orbit', a: 'above the equator, in the direction the Earth turns, with a period of one sidereal day', x: ['above the poles', 'at any inclination, with a period of 24 hours', 'just above the atmosphere'] },
      { q: 'The centrifugal term L²/2mr² in the effective potential', a: 'stops a body with angular momentum from falling straight into the centre', x: ['is the gravitational potential energy', 'is zero for elliptical orbits', 'makes the orbit escape'] }
    ], 'Orbits: angular momentum and energy are conserved, and the energy depends only on the semi-major axis.'),
    { d: 2, make(R) {
      const a = R.step(0.3, 40, 0.1), Ms = R.pick([0.5, 0.8, 1, 1, 1.5, 2, 3]), T = Math.sqrt(a * a * a / Ms);
      return N(`A planet orbits a star of ${f(Ms)} solar mass${Ms === 1 ? '' : 'es'} with a semi-major axis of ${f(a)} AU. What is its period in years?`, T, 'years',
        ['In AU, years and solar masses, T² = a³/M', `T = √(${f(a)}³ / ${f(Ms)})`, `= ${ans(T, 'years')}`], 'Kepler’s third law with the units chosen so the constants cancel.');
    } },
    { d: 2, make(R) {
      const rp = R.step(6.6, 10, 0.1) * 1e6, ra = R.step(12, 50, 1) * 1e6, a = (rp + ra) / 2, r = R.step(rp / 1e6 + 0.5, ra / 1e6 - 0.5, 0.5) * 1e6, v = Math.sqrt(GME * (2 / r - 1 / a));
      return N(`A satellite’s orbit takes it between ${f(rp)} m and ${f(ra)} m from the Earth’s centre. Taking GM = 3.98 × 10¹⁴ m³ s⁻², what is its speed when it is ${f(r)} m from the centre?`, v, 'm/s',
        [`a = (r_p + r_a)/2 = ${s3(a)} m`, `Vis-viva: v² = GM(2/r − 1/a) = 3.98 × 10¹⁴ × (2/${f(r)} − 1/${s3(a)})`, `v = ${ans(v, 'm/s')}`], 'The vis-viva equation needs only the distance and the semi-major axis.');
    } },
    { d: 2, make(R) {
      const rp = R.step(6.6, 12, 0.1) * 1e6, ra = R.step(15, 60, 1) * 1e6, vp = Math.sqrt(2 * GME * ra / (rp * (rp + ra))), far = R.r() < 0.4, v = far ? vp * rp / ra : vp;
      return N(`A satellite moves between ${f(rp)} m and ${f(ra)} m from the Earth’s centre. Taking GM = 3.98 × 10¹⁴ m³ s⁻², what is its speed at its ${far ? 'furthest' : 'nearest'} point?`, v, 'm/s',
        ['Angular momentum: r_p v_p = r_a v_a; energy: ½v_p² − GM/r_p = ½v_a² − GM/r_a', `v_p = √(2GM r_a / (r_p(r_p + r_a))) = ${s3(vp)} m/s`, far ? `v_a = v_p r_p / r_a = ${ans(v, 'm/s')}` : `v_p = ${ans(v, 'm/s')}`], 'At both ends of the orbit the velocity is at right angles to the radius.');
    } },
    { d: 2, make(R) {
      const a = R.step(0.5, 40, 0.5), T = p3(Math.sqrt(a * a * a / R.step(0.5, 20, 0.1))), M = a * a * a / (T * T);
      return N(`Two stars orbit each other with a separation (semi-major axis) of ${f(a)} AU and a period of ${f(T)} years. What is their total mass, in solar masses?`, M, '',
        ['In AU, years and solar masses, T² = a³/(m₁ + m₂)', `M = a³/T² = ${f(a)}³ / ${f(T)}²`, `= ${ans(M, '')} solar masses`], 'Binary stars weigh themselves: the period gives the total mass.');
    } },
    { d: 2, make(R) {
      const [nm, Mp] = R.pick(ORB_PL.filter((p) => p[0] !== 'the Moon')), Th = R.step(8, 40, 0.1), T = Th * 3600, r = Math.cbrt(Gc * Mp * T * T / (4 * PI * PI));
      return N(`A planet with the mass of ${nm} (${f(Mp)} kg) turns once every ${f(Th)} hours. At what distance from its centre does a satellite stay above one point on its equator? (G = 6.67 × 10⁻¹¹ N m² kg⁻²)`, r, 'm',
        [`T = ${f(Th)} × 3600 = ${s3(T)} s`, `r³ = GMT²/4π² = 6.67 × 10⁻¹¹ × ${f(Mp)} × ${s3(T)}² / 4π²`, `r = ${ans(r, 'm')}`], 'A synchronous orbit has the same period as the planet’s spin.');
    } },
    { d: 3, make(R) {
      const r1 = R.step(0.4, 2, 0.05); let r2 = R.step(0.4, 10, 0.1); if (Math.abs(r1 - r2) < 0.2) r2 = +(r1 + 1).toFixed(2);
      const v1 = Math.sqrt(GMS / (r1 * AU)), dv = Math.abs(v1 * (Math.sqrt(2 * r2 / (r1 + r2)) - 1));
      return N(`A craft moves by a Hohmann transfer from a circular orbit of radius ${f(r1)} AU around the Sun to one of radius ${f(r2)} AU. Taking GM for the Sun as 1.33 × 10²⁰ m³ s⁻² and 1 AU = 1.50 × 10¹¹ m, what is the size of the first speed change?`, dv, 'm/s',
        [`Circular speed at r₁: √(GM/r₁) = ${s3(v1)} m/s`, `Transfer ellipse a = ${s3((r1 + r2) / 2)} AU; vis-viva at r₁ gives ${s3(v1 * Math.sqrt(2 * r2 / (r1 + r2)))} m/s`, `|Δv₁| = ${ans(dv, 'm/s')}, ${r2 > r1 ? 'speeding up' : 'slowing down'}`], 'Δv₁ is the vis-viva speed on the transfer ellipse minus the circular speed.');
    } },
    { d: 3, make(R) {
      const r1 = R.step(0.4, 2, 0.05); let r2 = R.step(0.4, 10, 0.1); if (Math.abs(r1 - r2) < 0.2) r2 = +(r1 + 1).toFixed(2);
      const a = (r1 + r2) / 2 * AU, t = PI * Math.sqrt(a * a * a / GMS) / 86400;
      return N(`How long, in days, does a Hohmann transfer take between circular orbits of radius ${f(r1)} AU and ${f(r2)} AU around the Sun? (GM = 1.33 × 10²⁰ m³ s⁻², 1 AU = 1.50 × 10¹¹ m)`, t, 'days',
        [`Transfer ellipse: a = (r₁ + r₂)/2 = ${s3((r1 + r2) / 2)} AU = ${s3(a)} m`, `t = half a period = π√(a³/GM) = ${s3(t * 86400)} s`, `= ${ans(t, 'days')}`], 'The craft coasts half way round the transfer ellipse.');
    } },
    { d: 3, make(R) {
      const r = R.step(6.6, 12, 0.1) * 1e6, vc = Math.sqrt(GME / r), dv = R.step(100, 2000, 50), v = vc + dv, a = 1 / (2 / r - v * v / GME), ra = 2 * a - r;
      return N(`A satellite is in a circular orbit ${f(r)} m from the Earth’s centre. It fires its engine forwards briefly and gains ${f(dv)} m/s. How far from the Earth’s centre does it reach on its new orbit? (GM = 3.98 × 10¹⁴ m³ s⁻²)`, ra, 'm',
        [`Circular speed: √(GM/r) = ${s3(vc)} m/s, so now v = ${s3(v)} m/s`, `Vis-viva: 1/a = 2/r − v²/GM, so a = ${s3(a)} m`, `The burn point is the nearest point, so r_max = 2a − r = ${ans(ra, 'm')}`], 'A forward burn turns the circle into an ellipse with the burn point as periapsis.');
    } },
    { d: 3, make(R) {
      let r0, v0, th, rmin, rmax, h, eps, n = 0;
      do { r0 = R.step(8, 20, 1) * 1e6; v0 = p3(Math.sqrt(GME / r0) * R.step(0.85, 1.3, 0.05)); th = R.step(10, 40, 5); h = r0 * v0 * cos(th); eps = v0 * v0 / 2 - GME / r0; const D = Math.sqrt(GME * GME + 2 * eps * h * h); rmin = (-GME + D) / (2 * eps); rmax = (-GME - D) / (2 * eps); n++; } while ((rmin < 6.6e6 || eps >= 0) && n < 50);
      return N(`A probe is ${f(r0)} m from the Earth’s centre, moving at ${f(v0)} m/s in a direction ${f(th)}° above the local horizontal. Taking GM = 3.98 × 10¹⁴ m³ s⁻², what is its nearest distance to the Earth’s centre on this orbit?`, rmin, 'm',
        [`L/m = r v cos ${f(th)}° = ${s3(h)} m²/s; E/m = ½v² − GM/r = −${s3(-eps)} J/kg`, 'At a turning point ṙ = 0: (E/m)r² + GMr − (L/m)²/2 = 0', `The roots are ${s3(rmin)} m and ${s3(rmax)} m, so r_min = ${ans(rmin, 'm')}`], 'Effective potential: the turning points are where the energy equals L²/2mr² − GMm/r.');
    } },
    facts(3, [
      { q: 'A Hohmann transfer from the Earth’s orbit to an inner planet needs', a: 'two burns that both slow the craft down', x: ['two burns that both speed it up', 'one burn to speed up and one to slow down', 'only one burn'] },
      { q: 'In a binary star, the star with the smaller mass', a: 'moves on the larger orbit, at the higher speed', x: ['moves on the smaller orbit', 'stays still at the centre', 'has the longer period'] },
      { q: 'A satellite’s circular orbit is very slightly disturbed. Its distance from the planet', a: 'oscillates once per orbit, so the orbit stays closed', x: ['oscillates twice per orbit', 'drifts steadily outwards', 'oscillates with a period unrelated to the orbit'] },
      { q: 'Gravity makes the Earth’s cross-section for capturing slow meteoroids', a: 'larger than its geometric cross-section, by the factor 1 + v_esc²/v∞²', x: ['smaller than its geometric cross-section', 'exactly equal to πR²', 'independent of the meteoroid speed'] },
      { q: 'For a fixed angular momentum, the lowest point of the effective potential corresponds to', a: 'a circular orbit', x: ['an escape orbit', 'a parabola', 'the most stretched ellipse'] },
      { q: 'The reduced mass of two bodies of equal mass m is', a: 'm/2', x: ['2m', 'm', 'm²'] },
      { q: 'A satellite fires its engine at the far point of an ellipse to make the orbit circular. It must', a: 'speed up, because it is moving slower than circular speed there', x: ['slow down', 'fire towards the planet', 'fire away from the planet'] },
      { q: 'If the Sun suddenly lost half its mass, the Earth, moving at its old speed, would', a: 'just escape, because its kinetic energy would equal the new binding energy', x: ['fall into the Sun', 'stay on the same circle', 'move to a smaller ellipse'] }
    ], 'The effective potential, the reduced mass and orbit transfers all come from energy and angular momentum.')
  ]);
  }
