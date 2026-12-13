  G('oly-circuits', [
    // maximum power from a source
    { d: 1, make(R) {
      const E = R.step(1.5, 24, 0.5), r = R.step(0.2, 10, 0.1), P = E * E / (4 * r);
      return N(`A battery has an EMF of ${f(E)} V and an internal resistance of ${f(r)} Ω. What is the greatest power it can deliver to an external resistor?`, P, 'W',
        [`Maximum power when the load equals the internal resistance, ${f(r)} Ω`, `P = E²/(4r) = ${f(E)}² ÷ (4 × ${f(r)})`, `= ${ans(P, 'W')}`], 'Maximum power transfer: load resistance = internal resistance.');
    } },
    // the resistor cube
    { d: 1, make(R) {
      const Rr = R.step(1, 60, 1), [where, k, why] = R.pick([['between opposite corners of the cube (across a body diagonal)', 5 / 6, '5R/6'], ['between opposite corners of one face (across a face diagonal)', 3 / 4, '3R/4'], ['between the two ends of one edge', 7 / 12, '7R/12']]), Req = k * Rr;
      return N(`Twelve ${f(Rr)} Ω resistors form the edges of a cube. What is the resistance ${where}?`, Req, 'Ω',
        ['Symmetry makes some corners equipotential, so the current splits equally between identical paths', `R_eq = ${why} = ${why.replace('R', ' × ' + f(Rr))}`, `= ${ans(Req, 'Ω')}`], 'Body diagonal 5R/6, face diagonal 3R/4, edge 7R/12.');
    } },
    // infinite ladder
    { d: 2, make(R) {
      const r = R.step(0.5, 20, 0.5), Rs = R.step(1, 50, 1), Req = (r + Math.sqrt(r * r + 4 * r * Rs)) / 2;
      return N(`An infinite ladder network has ${aN(r)} Ω resistor in series and ${aN(Rs)} Ω resistor across in every section. What is its input resistance?`, Req, 'Ω',
        [`The ladder contains itself: R_eq = ${f(r)} + ${f(Rs)}R_eq/(${f(Rs)} + R_eq)`, `R_eq² − ${r === 1 ? '' : f(r)}R_eq − ${f(r * Rs)} = 0`, `R_eq = (${f(r)} + √(${f(r * r)} + ${f(4 * r * Rs)}))/2 = ${ans(Req, 'Ω')}`], 'Take the positive root.');
    } },
    // voltmeter loading
    { d: 2, make(R) {
      const V = R.step(3, 30, 0.5), R1 = R.pick([10, 22, 47, 100, 220, 470]), Rv = R.pick([100, 200, 500, 1000, 2000]), Rp = R1 * Rv / (R1 + Rv), Vr = V * Rp / (R1 + Rp);
      return N(`Two ${f(R1)} kΩ resistors are in series across ${aN(V)} V supply. A voltmeter of resistance ${f(Rv)} kΩ is connected across one of them. What does it read?`, Vr, 'V',
        [`Meter in parallel with ${f(R1)} kΩ: ${f(R1)} × ${f(Rv)} ÷ ${f(R1 + Rv)} = ${s3(Rp)} kΩ`, `V = ${f(V)} × ${s3(Rp)} ÷ (${f(R1)} + ${s3(Rp)})`, `= ${ans(Vr, 'V')}`], 'A real voltmeter lowers the voltage it measures.');
    } },
    // RC: time to reach a voltage
    { d: 2, make(R) {
      const C = R.pick([10, 22, 47, 100, 220, 470, 1000]), Rk = R.pick([1, 2.2, 4.7, 10, 22, 47, 100]), E = R.step(3, 24, 1), V = R.step(0.5, E - 0.5, 0.5), tau = C * 1e-6 * Rk * 1e3, t = tau * Math.log(E / (E - V));
      return N(`An uncharged ${f(C)} μF capacitor is connected through ${aN(Rk)} kΩ resistor to ${aN(E)} V battery. How long does it take for the capacitor voltage to reach ${f(V)} V?`, t, 's',
        [`RC = ${f(Rk * 1000)} × ${f(C)} × 10⁻⁶ = ${s3(tau)} s`, `${f(V)} = ${f(E)}(1 − e^(−t/RC)), so t = RC ln(${f(E)}/${f(E - V)})`, `= ${ans(t, 's')}`], 'Charging: V = E(1 − e^(−t/RC)).');
    } },
    // Thevenin of a potential divider and maximum power
    { d: 2, make(R) {
      const V = R.step(3, 30, 1), R1 = R.step(1, 20, 1), R2 = R.step(1, 20, 1), Vth = V * R2 / (R1 + R2), Rth = R1 * R2 / (R1 + R2), P = Vth * Vth / (4 * Rth);
      return N(`${AN(V)} V supply of negligible internal resistance is connected across ${aN(R1)} Ω resistor in series with ${aN(R2)} Ω resistor. A load is connected across the ${f(R2)} Ω resistor. What is the greatest power the load can receive?`, P, 'W',
        [`V_th = ${f(V)} × ${f(R2)} ÷ ${f(R1 + R2)} = ${s3(Vth)} V`, `R_th = ${f(R1)} × ${f(R2)} ÷ ${f(R1 + R2)} = ${s3(Rth)} Ω`, `P_max = V_th²/(4R_th) = ${ans(P, 'W')}`], 'Replace the network by its Thevenin equivalent, then match the load.');
    } },
    // energy lost when capacitors share charge
    { d: 3, make(R) {
      const C1 = R.pick([10, 22, 47, 68, 100, 220]), C2 = R.pick([10, 22, 33, 47, 100, 150]), V0 = R.step(5, 50, 1), lost = 0.5 * C1 * C2 / (C1 + C2) * 1e-6 * V0 * V0 * 1000;
      return N(`${AN(C1)} μF capacitor charged to ${f(V0)} V is connected to an uncharged ${f(C2)} μF capacitor. How much energy is lost, in mJ?`, lost, 'mJ',
        [`Charge is conserved: V = ${f(C1)} × ${f(V0)} ÷ ${f(C1 + C2)} = ${s3(C1 * V0 / (C1 + C2))} V`, `Lost = ½ × C₁C₂/(C₁ + C₂) × V₀² = ½ × ${s3(C1 * C2 / (C1 + C2))} × 10⁻⁶ × ${f(V0)}²`, `= ${ans(lost, 'mJ')}`], 'Conserve charge, not energy.');
    } },
    // two batteries in parallel driving a load
    { d: 3, make(R) {
      const E1 = R.step(6, 15, 0.5), E2 = R.step(3, E1 - 0.5, 0.5), r1 = R.step(0.5, 3, 0.5), r2 = R.step(0.5, 3, 0.5), RL = R.step(2, 20, 1),
        V = (E1 / r1 + E2 / r2) / (1 / r1 + 1 / r2 + 1 / RL), I = V / RL;
      return N(`${AN(E1)} V battery of internal resistance ${f(r1)} Ω and ${aN(E2)} V battery of internal resistance ${f(r2)} Ω are connected in parallel, positive to positive, across ${aN(RL)} Ω resistor. What is the current in the resistor?`, I, 'A',
        ['Call the voltage across the resistor V and use the junction law', `(${f(E1)} − V)/${f(r1)} + (${f(E2)} − V)/${f(r2)} = V/${f(RL)}, so V = ${s3(V)} V`, `I = V/${f(RL)} = ${ans(I, 'A')}`], 'One node voltage, one equation.');
    } },
    // heat produced while charging a capacitor
    { d: 1, make(R) {
      const C = R.pick([10, 22, 47, 100, 220, 470, 1000, 2200]), E = R.step(3, 50, 1), Rr = R.pick([10, 100, 470, 1000, 4700]), H = 0.5 * C * 1e-6 * E * E * 1000;
      return N(`An uncharged ${f(C)} μF capacitor is charged fully through ${aN(Rr)} Ω resistor from ${aN(E)} V battery. How much heat is produced in the resistor, in mJ?`, H, 'mJ',
        ['The battery supplies CE²; the capacitor stores ½CE²; the rest is heat', `Heat = ½CE² = ½ × ${f(C)} × 10⁻⁶ × ${f(E)}²`, `= ${ans(H, 'mJ')}`], 'The heat does not depend on the resistance.');
    } },
    // voltage after n sections of an infinite ladder
    { d: 3, make(R) {
      const [r, Rs] = R.pick([[1, 2], [1, 6], [1, 12], [2, 4], [2, 12], [3, 6], [1, 20], [2, 24], [3, 18], [4, 8]]), Req = (r + Math.sqrt(r * r + 4 * r * Rs)) / 2, k = (Req - r) / Req, n = R.int(2, 5), V0 = R.step(5, 50, 1), Vn = V0 * Math.pow(k, n);
      return N(`An infinite ladder has ${aN(r)} Ω resistor in series and ${aN(Rs)} Ω resistor across in every section. ${AN(V0)} V supply is connected to its input. What is the voltage across the input of the ladder after the first ${n} sections?`, Vn, 'V',
        [`R_eq = (${f(r)} + √(${f(r * r)} + ${f(4 * r * Rs)}))/2 = ${s3(Req)} Ω`, `Each section passes on (R_eq − r)/R_eq = ${s3(k)} of the voltage`, `V = ${f(V0)} × ${s3(k)}^${n} = ${ans(Vn, 'V')}`], 'Each section is a potential divider of r and R_eq − r, so the voltage falls by the same factor every section.');
    } },
    facts(2, [
      { q: 'At maximum power transfer, what is the efficiency of the source?', a: '50 %', x: ['100 %', '25 %', '75 %'], w: 'The load and the internal resistance carry the same current and have equal resistance, so they share the power equally.' },
      { q: 'What is the resistance between neighbouring nodes of an infinite square grid of resistors R?', a: 'R/2', x: ['R', 'R/4', '2R'], w: 'By superposition of feeding current in at one node and out at the other, the link carries I/2.' },
      { q: 'Six equal resistors R form the edges of a tetrahedron. What is the resistance between two corners?', a: 'R/2', x: ['R', '2R/3', 'R/3'], w: 'The edge between the other two corners carries no current by symmetry, leaving R in parallel with two paths of 2R.' },
      { q: 'A capacitor charges through a resistor from a battery. What fraction of the energy supplied by the battery ends up stored?', a: 'One half', x: ['All of it', 'One quarter', 'It depends on the resistance'], w: 'The battery supplies CE² and the capacitor stores ½CE².' },
      { q: 'How is the Thevenin resistance of a network of ideal batteries and resistors found?', a: 'Replace each battery by a wire and find the resistance between the terminals', x: ['Short the terminals and measure the current', 'Add all the resistances in the network', 'Remove every resistor and measure the voltage'], w: 'Ideal batteries have no internal resistance.' },
      { q: 'After one time constant, what fraction of its final voltage has a charging capacitor reached?', a: 'About 63 %', x: ['About 37 %', '50 %', 'About 95 %'], w: '1 − e⁻¹ = 0.632.' },
      { q: 'A real voltmeter is connected across a large resistor. Compared with the true voltage, its reading is', a: 'lower', x: ['higher', 'exactly the same', 'zero'], w: 'The meter in parallel lowers the resistance of that part of the circuit, so it takes a smaller share of the voltage.' },
      { q: 'Two points in a network are at the same potential. What happens if they are joined by a resistor?', a: 'No current flows in it and nothing else changes', x: ['The total resistance doubles', 'A current flows that depends on the value of the resistor', 'The total resistance falls to zero'], w: 'With no potential difference there is no current.' },
      { q: 'Kirchhoff’s loop law is a statement of the conservation of', a: 'energy', x: ['charge', 'momentum', 'current'], w: 'A charge going round a loop returns to the same potential, so the energy gained equals the energy given out.' }
    ])
  ]);
