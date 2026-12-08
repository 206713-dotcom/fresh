  G('oly-magnetism', [
    // radius of a charged particle's circle
    { d: 1, make(R) {
      const [name, m, q] = R.pick([['A proton', mp, e], ['An electron', me, e], ['An alpha particle', 4 * amu, 2 * e]]),
        big = m > 1e-28, v = big ? R.step(0.5, 9, 0.5) * 1e6 : R.step(1, 9, 0.5) * 1e6, B = big ? R.step(0.1, 2, 0.1) : R.step(1, 50, 1) / 1000, r = m * v / (q * B);
      return N(`${name} (mass ${s3(m)} kg, charge ${s3(q)} C) moves at ${f(v)} m/s at right angles to a uniform magnetic field of ${f(B)} T. What is the radius of its path?`, r, 'm',
        ['qvB = mv²/r, so r = mv/qB', `= ${s3(m)} × ${f(v)} ÷ (${s3(q)} × ${f(B)})`, `= ${ans(r, 'm')}`], 'The magnetic force provides the centripetal force.');
    } },
    // cyclotron frequency
    { d: 1, make(R) {
      const [name, m, q] = R.pick([['a proton', mp, e], ['a deuteron', 2 * amu, e], ['an alpha particle', 4 * amu, 2 * e]]), B = R.step(0.2, 3, 0.1), fr = q * B / (2 * PI * m);
      return N(`What is the frequency of rotation of ${name} (mass ${s3(m)} kg, charge ${s3(q)} C) in a uniform magnetic field of ${f(B)} T?`, fr, 'Hz',
        ['The period 2πm/qB does not depend on the speed', `f = qB/2πm = ${s3(q)} × ${f(B)} ÷ (2π × ${s3(m)})`, `= ${ans(fr, 'Hz')}`], 'Cyclotron frequency: independent of speed and radius.');
    } },
    // field of a long straight wire
    { d: 1, make(R) {
      const I = R.step(0.5, 50, 0.5), r = R.step(0.5, 20, 0.5), B = mu0 * I / (2 * PI * r / 100) * 1e6;
      return N(`A long straight wire carries a current of ${f(I)} A. What is the magnetic field ${f(r)} cm from it, in μT? Take μ₀ = 4π × 10⁻⁷ T m A⁻¹.`, B, 'μT',
        ['Ampère’s law round a circle of radius r: B × 2πr = μ₀I', `B = μ₀I/2πr = 4π × 10⁻⁷ × ${f(I)} ÷ (2π × ${f(r / 100)})`, `= ${ans(B, 'μT')}`], 'The field of a long wire falls as 1/r.');
    } },
    // field in a solenoid
    { d: 2, make(R) {
      const N0 = R.step(100, 5000, 100), L = R.step(0.1, 1, 0.05), I = R.step(0.5, 10, 0.5), B = mu0 * N0 / L * I * 1000;
      return N(`A long solenoid is ${f(L)} m long, has ${f(N0)} turns and carries ${f(I)} A. What is the field inside it, in mT? Take μ₀ = 4π × 10⁻⁷ T m A⁻¹.`, B, 'mT',
        [`n = ${f(N0)} ÷ ${f(L)} = ${f(N0 / L)} turns per metre`, `B = μ₀nI = 4π × 10⁻⁷ × ${f(N0 / L)} × ${f(I)}`, `= ${ans(B, 'mT')}`], 'Ampère’s law with a rectangle half inside the solenoid.');
    } },
    // force between parallel wires
    { d: 2, make(R) {
      const I1 = R.step(1, 50, 1), I2 = R.step(1, 50, 1), d = R.step(0.5, 20, 0.5), l = R.step(0.5, 5, 0.5), F = mu0 * I1 * I2 * l / (2 * PI * d / 100);
      return N(`Two long parallel wires ${f(d)} cm apart carry ${f(I1)} A and ${f(I2)} A. What is the size of the force on ${aN(l)} m length of either wire? Take μ₀ = 4π × 10⁻⁷ T m A⁻¹.`, F, 'N',
        [`Field of one wire at the other: μ₀I₁/2πd = ${s3(mu0 * I1 / (2 * PI * d / 100))} T`, `F = BI₂l = μ₀I₁I₂l/2πd = 4π × 10⁻⁷ × ${f(I1)} × ${f(I2)} × ${f(l)} ÷ (2π × ${f(d / 100)})`, `= ${ans(F, 'N')}`], 'Newton’s third law: both wires feel the same force.');
    } },
    // motional EMF
    { d: 2, make(R) {
      const B = R.step(0.05, 1.5, 0.05), l = R.step(0.1, 2, 0.1), v = R.step(0.5, 20, 0.5), Rr = R.step(0.5, 20, 0.5), I = B * l * v / Rr;
      return N(`A metal rod ${f(l)} m long slides at ${f(v)} m/s along two parallel rails joined by ${aN(Rr)} Ω resistor. A uniform field of ${f(B)} T acts at right angles to the plane of the rails. What current flows in the resistor?`, I, 'A',
        [`ℰ = Blv = ${f(B)} × ${f(l)} × ${f(v)} = ${s3(B * l * v)} V`, `I = ℰ/R = ${s3(B * l * v)} ÷ ${f(Rr)}`, `= ${ans(I, 'A')}`], 'The rod sweeps out area lv each second.');
    } },
    // terminal speed of a rod on rails
    { d: 3, make(R) {
      const m = R.step(0.01, 0.2, 0.01), l = R.step(0.1, 1, 0.05), B = R.step(0.2, 1.5, 0.1), Rr = R.step(0.2, 5, 0.1), th = R.pick([90, 90, 15, 20, 25, 30, 40, 45]),
        v = m * g * Rr * sin(th) / (B * B * l * l);
      const where = th === 90 ? 'down two vertical rails' : `down two rails inclined at ${th}° to the horizontal`;
      return N(`A rod of mass ${f(m)} kg and length ${f(l)} m slides without friction ${where}. The rails are joined by ${aN(Rr)} Ω resistor, and a field of ${f(B)} T acts at right angles to the plane of the rails. What is the terminal speed of the rod? Take g = 9.81 m/s².`, v, 'm/s',
        ['At terminal speed the braking force B²l²v/R balances the driving force mg sin θ', `v = mgR sin θ/(B²l²) = ${f(m)} × 9.81 × ${f(Rr)} × ${s3(sin(th))} ÷ (${f(B)}² × ${f(l)}²)`, `= ${ans(v, 'm/s')}`], 'The braking force is proportional to the speed.');
    } },
    // LR circuit: current after a time
    { d: 3, make(R) {
      const L = R.step(0.1, 5, 0.1), Rr = R.step(1, 50, 1), E = R.step(1.5, 24, 0.5), tau = L / Rr, t = +(tau * R.step(0.2, 3, 0.1)).toPrecision(2), I = E / Rr * (1 - Math.exp(-t / tau));
      return N(`A coil of inductance ${f(L)} H and resistance ${f(Rr)} Ω is connected to ${aN(E)} V battery at t = 0. What is the current at t = ${f(t)} s?`, I, 'A',
        [`τ = L/R = ${s3(tau)} s, final current E/R = ${s3(E / Rr)} A`, `I = (E/R)(1 − e^(−t/τ)) = ${s3(E / Rr)} × (1 − e^(−${f(t)}/${s3(tau)}))`, `= ${ans(I, 'A')}`], 'The back EMF stops the current jumping: it grows exponentially.');
    } },
    // energy in an inductor or a solenoid's field
    { d: 2, make(R) {
      const L = R.step(0.05, 5, 0.05), I = R.step(0.5, 10, 0.5), U = 0.5 * L * I * I;
      return N(`How much energy is stored in an inductor of ${f(L)} H carrying a steady current of ${f(I)} A?`, U, 'J',
        ['U = ½LI²', `= ½ × ${f(L)} × ${f(I)}²`, `= ${ans(U, 'J')}`], 'The energy is stored in the magnetic field.');
    } },
    // rotating rod EMF
    { d: 3, make(R) {
      const l = R.step(0.1, 1.5, 0.05), rps = R.step(1, 60, 1), B = R.step(0.05, 1.5, 0.05), w = 2 * PI * rps, E = 0.5 * B * w * l * l;
      return N(`A metal rod ${f(l)} m long spins at ${f(rps)} revolutions per second about an axis through one end, at right angles to a uniform field of ${f(B)} T. What is the EMF between its ends?`, E, 'V',
        [`ω = 2π × ${f(rps)} = ${s3(w)} rad/s`, 'The rod sweeps area at a rate ½l²ω, so ℰ = ½Bωl²', `ℰ = ½ × ${f(B)} × ${s3(w)} × ${f(l)}² = ${ans(E, 'V')}`], 'The average speed along the rod is half the speed of its tip.');
    } },
    // velocity selector
    { d: 2, make(R) {
      const V = R.step(100, 5000, 100), d = R.step(0.5, 5, 0.5), B = R.step(0.01, 0.5, 0.01), E = V / (d / 100), v = E / B;
      return N(`In a velocity selector, two parallel plates ${f(d)} cm apart have ${f(V)} V across them, and a magnetic field of ${f(B)} T acts at right angles to both the electric field and the beam. What speed do particles need to pass straight through?`, v, 'm/s',
        [`E = V/d = ${f(V)} ÷ ${f(d / 100)} = ${s3(E)} V/m`, 'qE = qvB, so v = E/B', `v = ${s3(E)} ÷ ${f(B)} = ${ans(v, 'm/s')}`], 'The charge and mass cancel.');
    } },
    // pitch of a helix
    { d: 3, make(R) {
      const v = R.step(1, 9, 0.5) * 1e6, th = R.pick([10, 15, 20, 30, 40, 45, 50, 60, 70, 75]), B = R.step(0.05, 1, 0.05), T = 2 * PI * mp / (e * B), p = v * cos(th) * T;
      return N(`A proton (mass 1.67 × 10⁻²⁷ kg, charge 1.60 × 10⁻¹⁹ C) moves at ${f(v)} m/s at ${th}° to a uniform field of ${f(B)} T. What is the pitch of its helical path, the distance it moves along the field in one turn?`, p, 'm',
        [`Period T = 2πm/eB = ${s3(T)} s`, `Speed along the field: v cos ${th}° = ${s3(v * cos(th))} m/s`, `pitch = ${s3(v * cos(th))} × ${s3(T)} = ${ans(p, 'm')}`], 'Only the part of the velocity across B goes round; the part along B carries on.');
    } },
    facts(1, [
      { q: 'How much work does a magnetic field do on a moving charged particle?', a: 'None', x: ['qvB times the distance moved', 'Half its kinetic energy', 'It depends on the angle'], w: 'The magnetic force is always at right angles to the velocity.' },
      { q: 'What does the period of a charged particle circling in a uniform magnetic field depend on?', a: 'The field and its charge to mass ratio', x: ['Its speed', 'The radius of its path', 'Its kinetic energy'], w: 'T = 2πm/qB.' },
      { q: 'Two parallel wires carry currents in the same direction. What do they do?', a: 'Attract each other', x: ['Repel each other', 'Feel no force', 'Twist to become perpendicular'], w: 'Same direction attracts, opposite directions repel.' },
      { q: 'Lenz’s law is a consequence of the conservation of', a: 'energy', x: ['charge', 'momentum', 'mass'], w: 'If the induced current helped the change, energy would appear from nothing.' },
      { q: 'What is the magnetic field inside a long ideal solenoid?', a: 'Uniform and along the axis', x: ['Zero', 'Largest near the windings', 'In circles around the axis'], w: 'Ampère’s law gives B = μ₀nI throughout the inside.' },
      { q: 'A rod falls at terminal speed on vertical rails in a magnetic field, with a resistor joining the rails. If the field is doubled, the terminal speed becomes', a: 'one quarter as large', x: ['twice as large', 'half as large', 'four times as large'], w: 'v = mgR/B²l².' },
      { q: 'Just after a switch closes in a circuit with an inductor and a resistor, the inductor behaves like', a: 'a break in the circuit', x: ['a plain wire', 'a charged capacitor', 'a battery helping the current'], w: 'The current cannot change instantly, so it starts at zero.' },
      { q: 'What is the energy stored per unit volume in a magnetic field B?', a: 'B²/2μ₀', x: ['μ₀B²/2', 'B/2μ₀', '½μ₀B'], w: 'From ½LI² for a solenoid divided by its volume.' },
      { q: 'A velocity selector passes particles at speed', a: 'E/B, whatever their charge and mass', x: ['B/E', 'qE/m', 'E/B only for protons'], w: 'qE = qvB and q cancels.' }
    ])
  ]);
