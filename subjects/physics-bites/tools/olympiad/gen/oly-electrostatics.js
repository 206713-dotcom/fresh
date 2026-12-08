  G('oly-electrostatics', [
    // flux through one face of a cube with a charge at its centre, or through a closed surface
    { d: 1, make(R) {
      const q = R.step(0.5, 20, 0.5), face = R.r() < 0.5, phi = q * 1e-9 / e0 / (face ? 6 : 1);
      return N(face ? `A point charge of ${f(q)} nC sits at the centre of a cube. What is the electric flux through one face of the cube? Take ε₀ = 8.85 × 10⁻¹² F/m.` : `A closed surface of any shape surrounds a charge of ${f(q)} nC. What is the total electric flux out of it? Take ε₀ = 8.85 × 10⁻¹² F/m.`, phi, 'V m',
        [`Total flux = Q/ε₀ = ${f(q)} × 10⁻⁹ ÷ 8.85 × 10⁻¹² = ${s3(q * 1e-9 / e0)} V m`].concat(face ? ['By symmetry each of the six faces takes one sixth', `= ${ans(phi, 'V m')}`] : [`= ${ans(phi, 'V m')}`]), 'Gauss’s law: the flux depends only on the enclosed charge.');
    } },
    // field outside a charged sphere
    { d: 1, make(R) {
      const Q = R.step(1, 50, 1), Rs = R.step(2, 20, 1), r = Rs + R.step(1, 40, 1), E = ke * Q * 1e-9 / Math.pow(r / 100, 2);
      return N(`A metal sphere of radius ${f(Rs)} cm carries a charge of ${f(Q)} nC. What is the electric field ${f(r)} cm from its centre? Take 1/(4πε₀) = 8.99 × 10⁹ N m² C⁻².`, E, 'V/m',
        ['Outside a spherical charge, E = Q/(4πε₀r²), as if all the charge were at the centre', `= 8.99 × 10⁹ × ${f(Q)} × 10⁻⁹ ÷ ${f(r / 100)}²`, `= ${ans(E, 'V/m')}`], 'Measure r from the centre, not from the surface.');
    } },
    // field of a line charge
    { d: 1, make(R) {
      const lam = R.step(0.5, 20, 0.5), r = R.step(0.5, 30, 0.5), E = lam * 1e-9 / (2 * PI * e0 * r / 100);
      return N(`A long straight wire carries ${f(lam)} nC of charge per metre. What is the electric field ${f(r)} cm from it? Take ε₀ = 8.85 × 10⁻¹² F/m.`, E, 'V/m',
        ['A Gaussian cylinder gives E × 2πrl = λl/ε₀', `E = λ/(2πε₀r) = ${f(lam)} × 10⁻⁹ ÷ (2π × 8.85 × 10⁻¹² × ${f(r / 100)})`, `= ${ans(E, 'V/m')}`], 'The field of a line charge falls as 1/r.');
    } },
    // field inside a uniformly charged ball
    { d: 2, make(R) {
      const Q = R.step(1, 30, 1), Rb = R.step(4, 20, 1), r = R.step(1, Rb - 1, 1), E = ke * Q * 1e-9 * (r / 100) / Math.pow(Rb / 100, 3);
      return N(`An insulating ball of radius ${f(Rb)} cm carries ${f(Q)} nC spread uniformly through its volume. What is the electric field ${f(r)} cm from its centre? Take 1/(4πε₀) = 8.99 × 10⁹ N m² C⁻².`, E, 'V/m',
        [`Enclosed charge Q(r/R)³ = ${s3(Q * Math.pow(r / Rb, 3))} nC`, `E = Qr/(4πε₀R³) = 8.99 × 10⁹ × ${f(Q)} × 10⁻⁹ × ${f(r / 100)} ÷ ${f(Rb / 100)}³`, `= ${ans(E, 'V/m')}`], 'Inside a uniform ball the field rises linearly with r.');
    } },
    // surface charge density of a conductor at a given potential
    { d: 2, make(R) {
      const V = R.step(1, 100, 1), Rs = R.step(2, 50, 1), E = V * 1000 / (Rs / 100), sig = e0 * E * 1e6;
      return N(`A conducting sphere of radius ${f(Rs)} cm is charged to ${f(V)} kV. What is the surface charge density on it, in μC/m²? Take ε₀ = 8.85 × 10⁻¹² F/m.`, sig, 'μC/m²',
        [`At the surface E = V/R = ${f(V * 1000)} ÷ ${f(Rs / 100)} = ${s3(E)} V/m`, `Just outside a conductor E = σ/ε₀, so σ = ε₀E = 8.85 × 10⁻¹² × ${s3(E)}`, `= ${ans(sig, 'μC/m²')}`], 'Just outside a conductor the field is σ/ε₀, not σ/(2ε₀).');
    } },
    // image force from an earthed plane
    { d: 2, make(R) {
      const q = R.step(0.5, 20, 0.5), d = R.step(0.5, 10, 0.5), F = ke * Math.pow(q * 1e-9, 2) / Math.pow(2 * d / 100, 2);
      return N(`A small sphere carrying ${f(q)} nC is held ${f(d)} cm from a large earthed metal plate. What is the size of the force on it? Take 1/(4πε₀) = 8.99 × 10⁹ N m² C⁻².`, F, 'N',
        [`The image charge −${f(q)} nC sits ${f(d)} cm behind the plate, so the separation is ${f(2 * d)} cm`, `F = q²/(4πε₀(2d)²) = 8.99 × 10⁹ × (${f(q)} × 10⁻⁹)² ÷ ${f(2 * d / 100)}²`, `= ${ans(F, 'N')}`], 'The image is as far behind the plate as the charge is in front.');
    } },
    // capacitance with a dielectric
    { d: 2, make(R) {
      const A = R.step(10, 500, 10), d = R.step(0.1, 3, 0.1), er = R.pick([2.1, 2.5, 3.0, 3.7, 4.5, 5.6, 7.0]), C = er * e0 * A / 1e4 / (d / 1000) * 1e12;
      return N(`A capacitor has plates of area ${f(A)} cm² separated by ${f(d)} mm of a dielectric with relative permittivity ${f(er)}. What is its capacitance, in pF? Take ε₀ = 8.85 × 10⁻¹² F/m.`, C, 'pF',
        [`C = ε_rε₀A/d = ${f(er)} × 8.85 × 10⁻¹² × ${f(A / 1e4)} ÷ ${f(d / 1000)}`, `= ${ans(C, 'pF')}`], 'Convert the area to m² and the gap to m.');
    } },
    // force between capacitor plates held at a voltage
    { d: 3, make(R) {
      const A = R.step(0.01, 0.2, 0.01), d = R.step(0.5, 5, 0.5), V = R.step(100, 5000, 100), F = e0 * A * V * V / (2 * Math.pow(d / 1000, 2));
      return N(`The plates of an air-filled capacitor have area ${f(A)} m² and are ${f(d)} mm apart, with ${f(V)} V across them. What is the force of attraction between the plates? Take ε₀ = 8.85 × 10⁻¹² F/m.`, F, 'N',
        [`Each plate feels half the field: F = ½QE = ½ε₀E²A with E = V/d = ${s3(V / (d / 1000))} V/m`, `F = ε₀AV²/(2d²) = 8.85 × 10⁻¹² × ${f(A)} × ${f(V)}² ÷ (2 × ${f(d / 1000)}²)`, `= ${ans(F, 'N')}`], 'Force per unit area equals the energy density ½ε₀E².');
    } },
    // energy stored in the field of a charged sphere
    { d: 3, make(R) {
      const Q = R.step(1, 100, 1), Rs = R.step(1, 30, 1), U = Math.pow(Q * 1e-9, 2) * ke / (2 * Rs / 100);
      return N(`A conducting sphere of radius ${f(Rs)} cm carries ${f(Q)} nC. How much energy is stored in its electric field? Take 1/(4πε₀) = 8.99 × 10⁹ N m² C⁻².`, U, 'J',
        ['U = ½QV with V = Q/(4πε₀R), so U = Q²/(8πε₀R)', `= 8.99 × 10⁹ × (${f(Q)} × 10⁻⁹)² ÷ (2 × ${f(Rs / 100)})`, `= ${ans(U, 'J')}`], 'The same result comes from integrating ½ε₀E² outside the sphere.');
    } },
    // coaxial capacitance per metre
    { d: 3, make(R) {
      const a = R.step(0.2, 2, 0.1), ratio = R.step(1.5, 8, 0.5), b = a * ratio, C = 2 * PI * e0 / Math.log(ratio) * 1e12;
      return N(`A coaxial cable has an inner conductor of radius ${f(a)} mm and an outer conductor of radius ${f(b)} mm, with vacuum between them. What is its capacitance per metre, in pF/m? Take ε₀ = 8.85 × 10⁻¹² F/m.`, C, 'pF/m',
        ['E = λ/(2πε₀r), so V = (λ/2πε₀) ln(b/a)', `C per metre = 2πε₀/ln(b/a) = 2π × 8.85 × 10⁻¹² ÷ ln(${f(ratio)})`, `= ${ans(C, 'pF/m')}`], 'Only the ratio of the radii matters.');
    } },
    // electron orbiting a line charge
    { d: 3, make(R) {
      const lam = R.step(0.1, 5, 0.1), r = R.step(0.5, 10, 0.5), v = Math.sqrt(e * lam * 1e-9 / (2 * PI * e0 * me));
      return N(`A long wire carries a positive charge of ${f(lam)} nC per metre. An electron moves in a circle of radius ${f(r)} cm around it, in a plane at right angles to the wire. What is the electron’s speed? Take e = 1.60 × 10⁻¹⁹ C, m_e = 9.11 × 10⁻³¹ kg and ε₀ = 8.85 × 10⁻¹² F/m.`, v, 'm/s',
        ['eλ/(2πε₀r) = m_e v²/r, and r cancels', `v = √(eλ/(2πε₀m_e)) = √(1.60 × 10⁻¹⁹ × ${f(lam)} × 10⁻⁹ ÷ (2π × 8.85 × 10⁻¹² × 9.11 × 10⁻³¹))`, `= ${ans(v, 'm/s')}`], 'The 1/r force of a line charge makes the orbital speed the same at every radius.');
    } },
    facts(1, [
      { q: 'What is the electric field inside the metal of a conductor in electrostatic equilibrium?', a: 'Zero', x: ['σ/ε₀', 'σ/(2ε₀)', 'The same as just outside'], w: 'Any field would move the free charges until it was cancelled.' },
      { q: 'Where does the net charge on a conductor in equilibrium reside?', a: 'On its surface', x: ['Spread evenly through its volume', 'At its centre', 'Only at its sharpest point'], w: 'A Gaussian surface just inside the metal has zero field on it, so it encloses no charge.' },
      { q: 'How does the field of a large uniformly charged flat sheet vary with distance from it?', a: 'It does not change', x: ['It falls as 1/r', 'It falls as 1/r²', 'It rises as r'], w: 'E = σ/(2ε₀) at every distance, as long as the sheet looks infinite.' },
      { q: 'What is the electric field inside a uniformly charged thin spherical shell?', a: 'Zero everywhere inside', x: ['Largest at the centre', 'The same as just outside', 'Proportional to the distance from the centre'], w: 'A Gaussian sphere inside encloses no charge, and symmetry makes the field radial and uniform on it.' },
      { q: 'A charge q is near a large earthed metal plate. What is the total charge induced on the plate?', a: '−q', x: ['Zero', '+q', '−q/2'], w: 'Every field line from q ends on the plate.' },
      { q: 'At constant charge, what happens to the force between the plates of a parallel-plate capacitor as they are moved apart?', a: 'It stays the same', x: ['It falls as 1/d²', 'It rises in proportion to d', 'It falls as 1/d'], w: 'F = Q²/(2ε₀A) does not involve the separation.' },
      { q: 'What is the energy stored per unit volume in an electric field E in a vacuum?', a: '½ε₀E²', x: ['ε₀E²', '½ε₀E', 'E²/(2ε₀)'], w: 'From ½CV² divided by the volume Ad of a parallel-plate capacitor.' },
      { q: 'Why is the potential of a hollow charged conductor the same everywhere inside the hollow?', a: 'The field inside the hollow is zero', x: ['The charge inside is uniform', 'The potential is always zero inside a conductor', 'The field inside is uniform but not zero'], w: 'Zero field means zero gradient of potential.' },
      { q: 'A dielectric is slid into a capacitor that stays connected to a battery. What happens to the stored energy?', a: 'It increases', x: ['It decreases', 'It stays the same', 'It becomes zero'], w: 'V is fixed and C rises, so ½CV² rises.' }
    ])
  ]);
