// Olympiad: Gauss's law and conductors
const I = (s) => '<i>' + s + '</i>';
const M = (s) => '<span class="m">' + s + '</span>';
const FR = (a, b) => '<span class="fr"><span>' + a + '</span><span>' + b + '</span></span>';
const SQ = (s) => '√<span class="sq">' + s + '</span>';
const UP = (s) => '<span class="up">' + s + '</span>';
const Q2 = '<span class="q2"></span>';
const e0 = 'ε<sub>0</sub>';

module.exports = {
  index: { s: 'E', t: 'Gauss’s law and conductors', d: 'Flux and Gauss’s law for spheres, lines and sheets, conductors in equilibrium, potentials by superposition, the method of images, and the energy and forces in capacitors.' },
  data: {
    ideas: [
      {
        h: 'Flux and Gauss’s law',
        p: [
          'Think of electric field lines as a flow coming out of positive charges and going into negative ones. The flux through a surface measures how much field passes through it: for a flat area A at right angles to a uniform field E, the flux is EA, and for a tilted area it is EA cos θ.',
          'Gauss’s law says that the total flux out of any closed surface equals the charge enclosed divided by ε₀. The shape and size of the surface do not matter, and charges outside it contribute no net flux, because every field line that enters such a surface also leaves it. The law is always true, but it only gives you the field easily when symmetry makes E the same size all over a well-chosen surface.'
        ],
        f: 'Φ = ∮' + I('E') + '·' + I('dA') + ' = ' + FR(I('Q') + '<sub>' + UP('enc') + '</sub>', e0),
        x: {
          q: 'A point charge of 3.0 nC sits at the centre of a cube. What is the electric flux through one face of the cube?',
          s: [
            'The total flux out of the cube is Q/ε₀ = 3.0 × 10⁻⁹ ÷ 8.85 × 10⁻¹² = 339 V m.',
            'By symmetry the six faces share it equally, so each face has one sixth of it.',
            'The flux through one face is 339 ÷ 6 = 56.5 V m. You never needed to integrate the field over the awkward square face.'
          ],
          a: '56.5 V m'
        }
      },
      {
        h: 'Three shapes that Gauss’s law solves',
        p: [
          'For a point charge or any spherically symmetric charge, take a sphere of radius r as the surface. The field is radial and the same size all over it, so E × 4πr² = Q/ε₀, which gives Coulomb’s law. Outside a uniform sphere, the field is exactly as if all the charge were at the centre.',
          'For a long straight line with charge λ per metre, take a cylinder of radius r and length l around it. No flux leaves the flat ends, so E × 2πrl = λl/ε₀ and E = λ/(2πε₀r), falling as 1/r. For a large flat sheet with charge σ per square metre, take a short cylinder through the sheet. Flux leaves both ends, so 2EA = σA/ε₀ and E = σ/(2ε₀), the same at every distance.'
        ],
        f: I('E') + '<sub>' + UP('sphere') + '</sub> = ' + FR(I('Q'), '4π' + e0 + I('r') + '<sup>2</sup>') + Q2 + I('E') + '<sub>' + UP('line') + '</sub> = ' + FR('λ', '2π' + e0 + I('r')) + Q2 + I('E') + '<sub>' + UP('sheet') + '</sub> = ' + FR('σ', '2' + e0),
        x: {
          q: 'A long thin wire carries 2.0 nC of charge per metre. Find the electric field 5.0 cm from it.',
          s: [
            'Use a cylinder of radius 0.050 m around the wire. Only its curved side carries flux.',
            'E = λ/(2πε₀r) = 2.0 × 10⁻⁹ ÷ (2π × 8.85 × 10⁻¹² × 0.050).',
            'E = 719 V/m, pointing directly away from the wire.'
          ],
          a: '719 V/m'
        }
      },
      {
        h: 'Conductors in equilibrium',
        p: [
          'In a conductor, charges are free to move. If there were any field inside the metal, charges would flow until they had cancelled it. So once everything has settled, the field inside the metal is zero, the whole conductor is at one potential, and any net charge sits on its surface.',
          'Just outside the surface the field must be at right angles to the surface, otherwise charges would slide along it. A tiny Gaussian pillbox with one end in the metal, where E is zero, and one end just outside gives E = σ/ε₀. That is twice the field of an isolated sheet, because all the flux now leaves through one end. Charge crowds onto sharp points, where σ and the field are largest, which is why lightning conductors are pointed.'
        ],
        f: I('E') + '<sub>' + UP('inside') + '</sub> = 0' + Q2 + I('E') + '<sub>' + UP('just outside') + '</sub> = ' + FR('σ', e0),
        x: {
          q: 'A conducting sphere of radius 10.0 cm is charged to a potential of 30.0 kV. Find the field at its surface, the surface charge density and the total charge.',
          s: [
            'For a sphere V = Q/(4πε₀R) and E = Q/(4πε₀R²), so at the surface E = V/R = 30.0 × 10³ ÷ 0.100 = 3.00 × 10⁵ V/m.',
            'Just outside a conductor E = σ/ε₀, so σ = ε₀E = 8.85 × 10⁻¹² × 3.00 × 10⁵ = 2.66 × 10⁻⁶ C/m².',
            'The total charge is σ × 4πR² = 2.66 × 10⁻⁶ × 4π × 0.100² = 3.34 × 10⁻⁷ C.'
          ],
          a: '3.00 × 10⁵ V/m; 2.66 × 10⁻⁶ C/m²; 3.34 × 10⁻⁷ C'
        }
      },
      {
        h: 'Potential by superposition',
        p: [
          'Potential is a scalar, so the potential of many charges is simply the sum of Q/(4πε₀r) for each one. You do not need to worry about directions, which makes potential far easier to add up than field.',
          'This is powerful when every bit of charge is at the same distance from the point you care about. Every part of a ring of charge is the same distance from its centre, and every part of a shell is the same distance from its centre too. Remember that the field is minus the gradient of the potential: where the potential is flat, the field is zero, even if the potential itself is large.'
        ],
        f: I('V') + ' = Σ ' + FR(I('q<sub>i</sub>'), '4π' + e0 + I('r<sub>i</sub>')) + Q2 + I('E') + ' = −' + FR(I('dV'), I('dr')),
        x: {
          q: 'A thin ring of radius 0.100 m carries 5.0 nC spread around it. Find the potential at its centre, and at a point on its axis 0.100 m from the centre.',
          s: [
            'Every bit of the ring is 0.100 m from the centre, so V = Q/(4πε₀R) = 8.99 × 10⁹ × 5.0 × 10⁻⁹ ÷ 0.100 = 450 V.',
            'On the axis, every bit of the ring is √(0.100² + 0.100²) = 0.141 m away, so V = 8.99 × 10⁹ × 5.0 × 10⁻⁹ ÷ 0.141 = 318 V.',
            'At the centre the field is zero by symmetry, even though the potential is 450 V.'
          ],
          a: '450 V at the centre; 318 V on the axis'
        }
      },
      {
        h: 'The method of images',
        p: [
          'A charge q held a distance d from a large earthed metal plate pulls charge of the opposite sign onto the plate. Finding that induced charge directly is hard. The trick is to notice that a charge q and a charge −q placed at the mirror point, a distance d behind the plate, together make the potential zero everywhere on the plane where the plate is.',
          'There is only one solution with the right charges and the right boundary potentials, so in front of the plate the field is exactly that of the charge and its image. The charge is attracted to the plate as if by the image, at a distance 2d: F = q²/(16πε₀d²). The total charge induced on the plate is −q.'
        ],
        f: I('F') + ' = ' + FR(I('q') + '<sup>2</sup>', '4π' + e0 + '(2' + I('d') + ')<sup>2</sup>') + ' = ' + FR(I('q') + '<sup>2</sup>', '16π' + e0 + I('d') + '<sup>2</sup>'),
        x: {
          q: 'A small sphere carrying 2.0 nC is held 3.0 cm from a large earthed metal plate. Find the force on it, and the work needed to pull it very far away.',
          s: [
            'The image is −2.0 nC at 3.0 cm behind the plate, so the separation is 6.0 cm.',
            'F = q²/(16πε₀d²) = (2.0 × 10⁻⁹)² ÷ (16π × 8.85 × 10⁻¹² × 0.030²) = 9.99 × 10⁻⁶ N, towards the plate.',
            'The force varies as 1/d², so the work to remove the charge is the integral of q²/(16πε₀x²) from d to infinity, which is q²/(16πε₀d) = 3.00 × 10⁻⁷ J.',
            'This is only half of q²/(4πε₀ × 2d), the energy of two real charges 2d apart, because the image moves as the charge moves and the field only exists on one side of the plate.'
          ],
          a: '9.99 × 10⁻⁶ N; 3.00 × 10⁻⁷ J'
        }
      },
      {
        h: 'Capacitors: energy in the field and the force between plates',
        p: [
          'Between the plates of a parallel-plate capacitor the field is E = σ/ε₀, so V = Ed = Qd/(ε₀A) and C = ε₀A/d. Filling the gap with a dielectric of relative permittivity ε_r multiplies the capacitance by ε_r, because the polarised molecules cancel part of the field.',
          'The stored energy ½CV² can be thought of as living in the field, with energy density ½ε₀E² in a vacuum. Each plate feels the field of the other plate only, which is σ/(2ε₀), half the field between them. So the plates attract with a force F = Qσ/(2ε₀) = Q²/(2ε₀A), which is the energy density times the area.'
        ],
        f: I('C') + ' = ' + FR('ε<sub>r</sub>' + e0 + I('A'), I('d')) + Q2 + I('u') + ' = ' + FR('1', '2') + e0 + I('E') + '<sup>2</sup>' + Q2 + I('F') + ' = ' + FR(I('Q') + '<sup>2</sup>', '2' + e0 + I('A')),
        x: {
          q: 'Two plates of area 0.0400 m² are 2.00 mm apart in air and connected to a 500 V supply. Find the capacitance, the charge, and the force between the plates.',
          s: [
            'C = ε₀A/d = 8.85 × 10⁻¹² × 0.0400 ÷ 0.00200 = 1.77 × 10⁻¹⁰ F, which is 177 pF.',
            'Q = CV = 1.77 × 10⁻¹⁰ × 500 = 8.85 × 10⁻⁸ C.',
            'F = Q²/(2ε₀A) = ε₀AV²/(2d²) = 8.85 × 10⁻¹² × 0.0400 × 500² ÷ (2 × 0.00200²) = 0.0111 N.',
            'As a check, E = V/d = 2.50 × 10⁵ V/m, the energy density is ½ε₀E² = 0.277 J/m³, and that times the area gives the same 0.0111 N.'
          ],
          a: '177 pF; 8.85 × 10⁻⁸ C; 0.0111 N'
        }
      }
    ],
    qs: [
      {
        q: 'A closed surface surrounds an electric dipole: a charge +q and a charge −q a short distance apart. What is the total electric flux out of the surface?',
        o: ['Zero', 'q/ε₀', '2q/ε₀', 'It depends on the shape of the surface.'],
        a: 0,
        w: ['', 'That would be the flux if only the positive charge were inside.', 'Fluxes from opposite charges subtract, they do not add.', 'Gauss’s law says the total flux depends only on the enclosed charge.'],
        e: 'The enclosed charge is +q − q = 0, so the total flux is zero. The field is not zero on the surface: field lines leave near the positive charge and come back in near the negative one.'
      },
      {
        q: 'A hollow metal sphere carries a positive charge. Which statement about the region inside the hollow is correct?',
        o: ['The field and the potential are both zero.', 'The field is zero and the potential equals the potential of the sphere.', 'The field points outwards and the potential is zero.', 'The field is largest at the centre.'],
        a: 1,
        w: ['The field is zero, but the potential is the same as at the surface, which is not zero.', '', 'There is no enclosed charge, so there is no field inside.', 'The field is zero everywhere in the hollow.'],
        e: 'A Gaussian sphere inside the hollow encloses no charge, and by symmetry the field must be zero there. Zero field means the potential does not change, so everywhere inside it equals the potential of the sphere, Q/(4πε₀R).'
      },
      {
        q: 'A charge q is held a distance d from a large earthed metal plate. What is the size of the force on it?',
        o: ['q²/(4πε₀d²)', 'q²/(8πε₀d²)', 'q²/(16πε₀d²)', 'Zero, because the plate is earthed.'],
        a: 2,
        w: ['That uses a separation of d, but the image charge is a distance 2d away.', 'That halves the Coulomb force instead of using the image distance.', '', 'Earthing the plate lets charge flow onto it, which attracts the charge.'],
        e: 'The field in front of the plate is that of q and an image −q at a distance d behind the plate. The separation is 2d, so F = q²/(4πε₀(2d)²) = q²/(16πε₀d²).'
      },
      {
        q: 'An isolated charged capacitor has a slab of dielectric of relative permittivity 3 slid between its plates, filling the gap. What happens to the stored energy?',
        o: ['It triples.', 'It stays the same.', 'It falls to one third.', 'It falls to one ninth.'],
        a: 2,
        w: ['The energy would rise if a battery kept the voltage fixed, but here the charge is fixed.', 'The capacitance changes, so the energy must change.', '', 'The energy depends on 1/C, not on 1/C².'],
        e: 'With the charge fixed, U = Q²/(2C). The capacitance triples, so the energy falls to one third. The missing energy went into the work done pulling the slab in, because the capacitor attracts the dielectric.'
      }
    ]
  },
  lesson: {
    big: 'Gauss’s law turns field calculations that would need difficult integrals into one line, as long as you choose the right surface. Together with what conductors must do in equilibrium, it explains shielding, lightning conductors and capacitors, and the method of images solves problems with metal surfaces that look impossible at first sight.',
    sec: [
      {
        h: 'Field lines and flux',
        p: [
          'Field lines start on positive charges and end on negative ones, and their density shows the strength of the field. The flux through a small area is the component of E at right angles to the area multiplied by the area. Adding this up over a closed surface counts how many field lines leave it, minus how many enter.',
          'A point charge has a field that falls as 1/r² while the area of a sphere around it grows as r², so the flux through any sphere centred on it is the same: Q/ε₀. Any other closed surface around the charge catches the same lines, so it has the same flux. That is the content of Gauss’s law.'
        ],
        eq: '∮' + I('E') + '·' + I('dA') + ' = ' + FR(I('Q') + '<sub>' + UP('enc') + '</sub>', e0)
      },
      {
        h: 'Using Gauss’s law',
        p: [
          'Gauss’s law is always true, but it only finds a field when symmetry tells you the field’s direction and that its size is constant over parts of a surface. There are three such symmetries: spherical, cylindrical and planar. Choose a surface that matches the symmetry, write the flux as E times an area, and set it equal to the enclosed charge over ε₀.',
          'Inside a uniformly charged solid ball, a sphere of radius r encloses only the charge Q r³/R³, so the field rises linearly, E = Qr/(4πε₀R³). Inside a thin uniform shell, the enclosed charge is zero and so is the field. This is the shell theorem that Newton proved for gravity.'
        ],
        eq: I('E') + '(' + I('r') + ' < ' + I('R') + ') = ' + FR(I('Qr'), '4π' + e0 + I('R') + '<sup>3</sup>') + Q2 + I('E') + '(' + I('r') + ' > ' + I('R') + ') = ' + FR(I('Q'), '4π' + e0 + I('r') + '<sup>2</sup>'),
        box: '<b>The trick.</b> Before writing anything, ask which way the field must point and where it must be the same size. If you cannot answer, Gauss’s law will not give you the field on its own.'
      },
      {
        h: 'Conductors, shielding and cavities',
        p: [
          'Inside the metal of a conductor in equilibrium the field is zero, so a Gaussian surface drawn entirely within the metal encloses no net charge. This proves that all net charge lies on the surfaces. If a charge q is placed inside a hollow in a neutral conductor, the wall of the hollow carries −q and the outer surface carries +q.',
          'An empty hollow inside a conductor has no field at all, whatever the charges outside. This is the Faraday cage. Just outside the metal, the field is σ/ε₀ at right angles to the surface. Since a small sphere at the same potential as a large one has a larger surface field, charge and field concentrate at sharp points.'
        ],
        eq: I('E') + ' = ' + FR('σ', e0) + ' at right angles to the surface'
      },
      {
        h: 'Potential, superposition and energy',
        p: [
          'The potential of a point charge is Q/(4πε₀r), and potentials simply add. Outside a spherical distribution the potential is Q/(4πε₀r). Inside a shell it stays at the surface value. Inside a uniform solid ball it continues to rise towards the centre, where it reaches 3Q/(8πε₀R), one and a half times its surface value.',
          'The energy of a system of charges is the work needed to assemble it. For a conducting sphere this is Q²/(8πε₀R), and the same answer comes from integrating the energy density ½ε₀E² over all the space outside the sphere.'
        ],
        eq: I('U') + ' = ' + FR(I('Q') + '<sup>2</sup>', '8π' + e0 + I('R')) + ' = ∫ ' + FR('1', '2') + e0 + I('E') + '<sup>2</sup>' + I('dV')
      },
      {
        h: 'The method of images',
        p: [
          'The uniqueness theorem says that if you find any field that has the right charges in a region and the right potentials on its boundaries, it is the only one. So you may replace a metal surface by imaginary charges behind it, provided they give the surface the right potential.',
          'For a charge q at distance d from an earthed plane, one image −q at the mirror point does it. The field lines from q bend round and end on the plate at right angles, with the induced charge densest directly below q. The force on q is q²/(16πε₀d²), and the work to remove it to infinity is q²/(16πε₀d), half the value for two real charges.'
        ],
        warn: '<b>Careful.</b> The image is a calculating device. It gives the correct field only in the real region in front of the plate. Behind the plate the field is actually zero.'
      },
      {
        h: 'Capacitors, dielectrics and forces',
        p: [
          'A parallel-plate capacitor has C = ε_rε₀A/d. Energy can be stored as ½CV², Q²/(2C) or ½QV, and these are the same thing. Use Q²/(2C) when the capacitor is isolated, because Q is then fixed, and ½CV² when a battery holds V fixed.',
          'The force on a plate is found from energy. At constant charge, F = −dU/dx, and the stored energy Q²x/(2ε₀A) grows with the separation x, so the plates attract with F = Q²/(2ε₀A). At constant voltage the battery also does work: it supplies twice the change in stored energy, so F = +dU/dx. Both routes give the same force for the same arrangement.'
        ],
        eq: I('U') + ' = ' + FR(I('Q') + '<sup>2</sup>', '2' + I('C')) + ' = ' + FR('1', '2') + I('CV') + '<sup>2</sup>' + Q2 + I('F') + ' = ' + FR('1', '2') + e0 + I('E') + '<sup>2</sup>' + I('A')
      }
    ],
    derive: [
      { say: 'Take a parallel-plate capacitor with charges +Q and −Q on plates of area A. Each plate on its own is a sheet with a field of σ/(2ε₀) on both sides.', eq: I('E') + '<sub>' + UP('one plate') + '</sub> = ' + FR('σ', '2' + e0) + ',' + Q2 + 'σ = ' + FR(I('Q'), I('A')) },
      { say: 'Between the plates the two fields add, and outside they cancel. So the field in the gap is σ/ε₀.', eq: I('E') + ' = ' + FR('σ', e0) + ' = ' + FR(I('Q'), e0 + I('A')) },
      { say: 'A plate cannot push on itself. The force on the positive plate comes only from the field of the negative plate, which is half the total field.', eq: I('F') + ' = ' + I('Q') + ' × ' + FR('σ', '2' + e0) + ' = ' + FR(I('Q') + '<sup>2</sup>', '2' + e0 + I('A')), why: 'Using the full field E would give twice the right answer.' },
      { say: 'Check this with energy. With the plates a distance x apart, C = ε₀A/x, so at constant charge the stored energy grows in proportion to x.', eq: I('U') + ' = ' + FR(I('Q') + '<sup>2</sup>', '2' + I('C')) + ' = ' + FR(I('Q') + '<sup>2</sup>' + I('x'), '2' + e0 + I('A')) },
      { say: 'Pulling the plates apart by dx against the force F stores exactly the work done, F dx, so F = dU/dx, the same result.', eq: I('F') + ' = ' + FR(I('dU'), I('dx')) + ' = ' + FR(I('Q') + '<sup>2</sup>', '2' + e0 + I('A')) },
      { say: 'Divide the energy by the volume Ax of the gap to get the energy per unit volume. Written in terms of the field, it is one half of ε₀E², and the force per unit area equals this energy density.', eq: I('u') + ' = ' + FR(I('U'), I('Ax')) + ' = ' + FR(I('Q') + '<sup>2</sup>', '2' + e0 + I('A') + '<sup>2</sup>') + ' = ' + FR('1', '2') + e0 + I('E') + '<sup>2</sup>' }
    ],
    keys: [
      'Gauss’s law: the flux out of any closed surface is ' + M(I('Q') + '<sub>' + UP('enc') + '</sub>/' + e0) + '. It gives the field only when symmetry fixes its direction and size on the surface.',
      'Sphere: ' + M(I('Q') + '/(4π' + e0 + I('r') + '<sup>2</sup>)') + ' outside, zero inside a shell, ' + M(I('Qr') + '/(4π' + e0 + I('R') + '<sup>3</sup>)') + ' inside a uniform ball. Line: ' + M('λ/(2π' + e0 + I('r') + ')') + '. Sheet: ' + M('σ/(2' + e0 + ')') + '.',
      'In a conductor in equilibrium: zero field inside, one potential throughout, charge on the surface, and ' + M('σ/' + e0) + ' at right angles just outside.',
      'Potentials add as scalars. Where the potential is flat, the field is zero.',
      'A charge q at distance d from an earthed plane is attracted by its image −q at 2d: ' + M(I('F') + ' = ' + I('q') + '<sup>2</sup>/(16π' + e0 + I('d') + '<sup>2</sup>)') + '.',
      'Energy density ' + M('½' + e0 + I('E') + '<sup>2</sup>') + '. Capacitor plates attract with ' + M(I('Q') + '<sup>2</sup>/(2' + e0 + I('A') + ')') + ', because each plate feels only half the field.'
    ],
    worked: [
      {
        q: 'An insulating ball of radius 5.0 cm carries a charge of 4.0 nC spread uniformly through its volume. Find the electric field at 2.5 cm and at 10 cm from the centre, and the potential at the centre.',
        steps: [
          'Inside, a Gaussian sphere of radius r encloses Q r³/R³, so E = Qr/(4πε₀R³) = 8.99 × 10⁹ × 4.0 × 10⁻⁹ × 0.025 ÷ 0.050³ = 7.19 × 10³ V/m.',
          'Outside, all the charge is enclosed: E = Q/(4πε₀r²) = 8.99 × 10⁹ × 4.0 × 10⁻⁹ ÷ 0.10² = 3.60 × 10³ V/m.',
          'At the surface V = Q/(4πε₀R) = 8.99 × 10⁹ × 4.0 × 10⁻⁹ ÷ 0.050 = 719 V.',
          'Going in from the surface to the centre, the potential rises by the integral of E dr, which is Q/(8πε₀R), half the surface value.',
          'So the potential at the centre is 1.5 × 719 = 1.08 × 10³ V.'
        ],
        ans: '7.19 × 10³ V/m; 3.60 × 10³ V/m; 1.08 × 10³ V'
      },
      {
        q: 'A metal sphere of radius 5.0 cm sits at the centre of a thin earthed metal shell of radius 6.0 cm. The sphere carries 2.0 nC. Find the capacitance of the arrangement, the potential of the sphere, and the field just outside the sphere.',
        steps: [
          'Between the sphere and the shell, Gauss’s law gives E = Q/(4πε₀r²), as for a point charge.',
          'The potential difference is the integral of E from a to b: V = (Q/4πε₀)(1/a − 1/b) = Q(b − a)/(4πε₀ab).',
          'So C = Q/V = 4πε₀ab/(b − a) = 4π × 8.85 × 10⁻¹² × 0.050 × 0.060 ÷ 0.010 = 3.34 × 10⁻¹¹ F, which is 33.4 pF.',
          'V = Q/C = 2.0 × 10⁻⁹ ÷ 3.34 × 10⁻¹¹ = 59.9 V. The shell is earthed, so this is also the potential relative to earth.',
          'Just outside the sphere, E = Q/(4πε₀a²) = 8.99 × 10⁹ × 2.0 × 10⁻⁹ ÷ 0.050² = 7.19 × 10³ V/m.'
        ],
        ans: '33.4 pF; 59.9 V; 7.19 × 10³ V/m'
      },
      {
        q: 'A small sphere carrying +5.0 nC is 2.0 cm above a large earthed metal plate. Find the force on it, the total charge induced on the plate, and the work needed to lift it far away.',
        steps: [
          'Replace the plate by an image charge of −5.0 nC at 2.0 cm below the surface. The separation is 4.0 cm.',
          'F = q²/(16πε₀d²) = (5.0 × 10⁻⁹)² ÷ (16π × 8.85 × 10⁻¹² × 0.020²) = 1.40 × 10⁻⁴ N, towards the plate.',
          'Every field line from the charge ends on the plate, so the induced charge is −5.0 nC in total.',
          'The work to remove the charge is q²/(16πε₀d) = 1.40 × 10⁻⁴ × 0.020 = 2.81 × 10⁻⁶ J.'
        ],
        ans: '1.40 × 10⁻⁴ N; −5.0 nC; 2.81 × 10⁻⁶ J'
      }
    ],
    mistakes: [
      ['Concluding that the field is zero wherever the enclosed charge is zero.', 'Zero enclosed charge means zero total flux. The field is zero only if symmetry also forces it to be the same everywhere on the surface, as inside a uniform shell.'],
      ['Using σ/(2ε₀) for the field just outside a conductor.', 'Next to a conductor the field inside the metal is zero, so all the flux leaves one side: E = σ/ε₀.'],
      ['Finding the force on a capacitor plate as Q times the full field between the plates.', 'A plate feels only the other plate’s field, σ/(2ε₀). The force is Q²/(2ε₀A).'],
      ['Putting the image charge on the plate, or using a separation of d.', 'The image sits a distance d behind the plate, so the separation is 2d. The work to remove the charge is half of what two real charges would need.'],
      ['Assuming a dielectric always increases the stored energy.', 'It increases C. At fixed voltage the energy rises, but for an isolated capacitor with fixed charge it falls, U = Q²/(2C).']
    ],
    exam: [
      {
        q: 'A coaxial cable has an inner conductor of radius a = 0.50 mm and a thin outer conductor of radius b = 2.0 mm, with vacuum between them. The inner conductor is at +1000 V relative to the outer one. (a) Use Gauss’s law to find the field between the conductors in terms of the charge λ per unit length. (b) Show that the capacitance per unit length is 2πε₀/ln(b/a) and evaluate it. (c) Find the field at the surface of the inner conductor. (d) For fixed b and voltage, find the value of a that makes the field at the inner surface as small as possible.',
        m: 10,
        sol: [
          '(a) Take a cylinder of radius r and length l, with a < r < b. The field is radial, so E × 2πrl = λl/ε₀ and E = λ/(2πε₀r).',
          '(b) V = ∫ E dr from a to b = (λ/2πε₀) ln(b/a). So C per metre is λ/V = 2πε₀/ln(b/a) = 2π × 8.85 × 10⁻¹² ÷ ln 4 = 4.01 × 10⁻¹¹ F/m, which is 40.1 pF per metre.',
          '(c) λ = CV = 4.01 × 10⁻⁸ C/m. At r = a, E = λ/(2πε₀a) = V/(a ln(b/a)) = 1000 ÷ (5.0 × 10⁻⁴ × 1.386) = 1.44 × 10⁶ V/m.',
          '(d) E(a) = V/(a ln(b/a)) is smallest when a ln(b/a) is largest. Differentiating with respect to a gives ln(b/a) − 1 = 0, so a = b/e.',
          'With b = 2.0 mm, a = 0.74 mm and the field at the inner surface is Ve/b = 1.36 × 10⁶ V/m. Cable designers use this to make cables that resist breakdown.'
        ]
      },
      {
        q: 'Two square plates of side 0.100 m are 1.00 mm apart and held at 1000 V by a battery. A slab of dielectric with ε_r = 4.0, exactly filling the gap, is slid part of the way in. (a) Write the capacitance when the slab has been pushed in a distance x. (b) By considering the energy supplied by the battery, find the force pulling the slab in. (c) Explain why the force does not depend on x.',
        m: 8,
        sol: [
          '(a) The capacitor is two capacitors in parallel, one with the slab and one without: C(x) = ε₀w[ε_r x + (l − x)]/d, where w = l = 0.100 m. So dC/dx = ε₀w(ε_r − 1)/d.',
          '(b) If the slab moves in by dx, the capacitance grows by dC. The stored energy grows by ½V² dC, while the battery pushes extra charge V dC through V, doing work V² dC.',
          'The difference, ½V² dC, is the work done on the slab, so F = ½V² dC/dx = ε₀(ε_r − 1)wV²/(2d).',
          'F = 8.85 × 10⁻¹² × 3.0 × 0.100 × 1000² ÷ (2 × 1.00 × 10⁻³) = 1.33 × 10⁻³ N, pulling the slab in.',
          '(c) The force comes from the fringing field at the edge of the slab, and the edge looks the same wherever it is. In the energy argument, C grows at a constant rate with x, so dC/dx and the force are constant.'
        ]
      }
    ]
  },
  bank: [
    { t: 'mc', d: 1, q: 'A closed surface encloses charges of +2q and −5q. A charge of +7q lies outside it. What is the total electric flux out of the surface?', o: ['+4q/ε₀', '−3q/ε₀', '+7q/ε₀', 'Zero'], k: 1, w: 'Only enclosed charge counts: (+2q − 5q)/ε₀ = −3q/ε₀. The outside charge sends as much flux in as out.' },
    { t: 'mc', d: 2, q: 'The surface of a charged conductor has charge σ per unit area. What is the electric field just outside the surface?', o: ['σ/(2ε₀), along the surface', 'σ/ε₀, at right angles to the surface', 'σ/(2ε₀), at right angles to the surface', 'Zero'], k: 1, w: 'A pillbox with one end inside the metal (where E = 0) gives EA = σA/ε₀. The field is at right angles to the surface, otherwise charge would move along it.' },
    { t: 'mc', d: 2, q: 'The electric field 2.0 cm from a long uniformly charged wire is 900 V/m. What is the field 6.0 cm from the wire?', o: ['100 V/m', '300 V/m', '450 V/m', '900 V/m'], k: 1, w: 'For a line charge E = λ/(2πε₀r) falls as 1/r. Three times the distance gives a third of the field, 300 V/m.' },
    { t: 'mc', d: 3, q: 'A point charge +q is placed off-centre inside a cavity in an uncharged solid conducting sphere. Which statement is correct?', o: ['The field outside the sphere depends on where the charge sits in the cavity.', 'The outer surface carries +q spread uniformly, so the field outside is that of +q at the centre.', 'The wall of the cavity carries no charge.', 'The field inside the metal is q/(4πε₀r²).'], k: 1, w: 'The cavity wall carries −q, arranged to cancel the field of +q in the metal. The outer surface then carries +q, and since the metal screens it from the cavity it spreads uniformly over the sphere. Outside, the field is that of +q at the centre.' },
    { t: 'sq', d: 1, q: 'An isolated conducting sphere of radius 0.150 m carries a charge of +12.0 nC. Take 1/(4πε₀) = 8.99 × 10⁹ N m² C⁻².', p: [
      { q: 'Calculate the electric field just outside its surface.', m: 1, ms: ['A1 E = kQ/R² = 8.99 × 10⁹ × 12.0 × 10⁻⁹ ÷ 0.150² = 4.79 × 10³ V/m'], n: [4794.67], u: 'V/m' },
      { q: 'Calculate the potential of the sphere.', m: 1, ms: ['A1 V = kQ/R = 719 V'], n: [719.2], u: 'V' },
      { q: 'State the electric field and the potential at the centre of the sphere, and explain your answer.', m: 2, ms: ['B1 the field at the centre is zero because the field inside a conductor in equilibrium is zero', 'B1 the potential at the centre is 719 V, the same as the surface, because zero field means the potential does not change'] }
    ] },
    { t: 'sq', d: 2, q: 'Two large parallel sheets carry uniform charge densities of +4.0 μC/m² and −2.0 μC/m².', p: [
      { q: 'Calculate the size of the electric field in the region between the sheets.', m: 2, ms: ['M1 each sheet gives σ/(2ε₀), and between the sheets the two fields point the same way', 'A1 E = (4.0 + 2.0) × 10⁻⁶ ÷ (2 × 8.85 × 10⁻¹²) = 3.39 × 10⁵ V/m'], n: [338983], u: 'V/m' },
      { q: 'Calculate the size of the field outside the pair of sheets.', m: 2, ms: ['M1 outside, the two fields point in opposite directions', 'A1 E = (4.0 − 2.0) × 10⁻⁶ ÷ (2 × 8.85 × 10⁻¹²) = 1.13 × 10⁵ V/m'], n: [112994], u: 'V/m' }
    ] },
    { t: 'sq', d: 2, q: 'A solid insulating ball of radius 0.100 m carries 6.0 nC spread uniformly through its volume. Take 1/(4πε₀) = 8.99 × 10⁹ N m² C⁻².', p: [
      { q: 'Calculate the electric field 4.0 cm from the centre.', m: 2, ms: ['M1 the enclosed charge is Q(r/R)³, so E = kQr/R³', 'A1 E = 8.99 × 10⁹ × 6.0 × 10⁻⁹ × 0.040 ÷ 0.100³ = 2.16 × 10³ V/m'], n: [2157.6], u: 'V/m' },
      { q: 'Calculate the electric field 20 cm from the centre.', m: 1, ms: ['A1 E = kQ/r² = 1.35 × 10³ V/m'], n: [1348.5], u: 'V/m' },
      { q: 'The same charge is instead spread on a thin spherical shell of the same radius. Use Gauss’s law to explain why the field inside the shell is zero.', m: 2, ms: ['B1 a Gaussian sphere inside the shell encloses no charge, so the total flux through it is zero', 'B1 by symmetry the field is radial and the same size all over that sphere, so it must be zero'] }
    ] },
    { t: 'sq', d: 3, q: 'A small sphere carrying +3.0 nC is held 4.0 cm above a large horizontal earthed metal plate. Take 1/(4πε₀) = 8.99 × 10⁹ N m² C⁻².', p: [
      { q: 'Calculate the electrostatic force on the sphere.', m: 2, ms: ['M1 image charge −3.0 nC at 4.0 cm below the plate, so the separation is 8.0 cm', 'A1 F = kq²/(2d)² = 1.26 × 10⁻⁵ N'], n: [1.2642e-5], u: 'N' },
      { q: 'Calculate the work needed to move the sphere very far from the plate.', m: 2, ms: ['M1 W = ∫ kq²/(4x²) dx from d to infinity', 'A1 W = kq²/(4d) = 5.06 × 10⁻⁷ J'], n: [5.0569e-7], u: 'J' },
      { q: 'Explain why this work is only half of kq²/(2d), the work needed to separate two real charges +q and −q that start 2d apart.', m: 2, ms: ['B1 the image moves as the real charge moves, so the force at each stage is that of charges 2x apart with only the real charge being moved', 'B1 the field exists only in front of the plate, so the field energy is half that of two real charges'] }
    ] },
    { t: 'sq', d: 2, q: 'A capacitor has plates of area 0.0200 m², 0.500 mm apart, with the gap filled by a dielectric of relative permittivity 3.0. It is connected to a 200 V supply.', p: [
      { q: 'Calculate its capacitance.', m: 1, ms: ['A1 C = ε_rε₀A/d = 3.0 × 8.85 × 10⁻¹² × 0.0200 ÷ 5.00 × 10⁻⁴ = 1.06 × 10⁻⁹ F'], n: [1.062e-9], u: 'F' },
      { q: 'Calculate the energy stored.', m: 1, ms: ['A1 U = ½CV² = 2.12 × 10⁻⁵ J'], n: [2.124e-5], u: 'J' },
      { q: 'Calculate the energy stored per cubic metre in the dielectric.', m: 2, ms: ['M1 E = V/d = 4.0 × 10⁵ V/m and u = ½ε_rε₀E², or U divided by the volume Ad', 'A1 u = 2.12 J/m³'], n: [2.124], u: 'J/m3' }
    ] },
    { t: 'sq', d: 3, q: 'An isolated parallel-plate capacitor in air has plates of area 0.0500 m² carrying ±20.0 nC. The plates are slowly pulled apart from 1.00 mm to 3.00 mm.', p: [
      { q: 'Calculate the force between the plates.', m: 2, ms: ['M1 F = Q²/(2ε₀A), using half the field between the plates', 'A1 F = (20.0 × 10⁻⁹)² ÷ (2 × 8.85 × 10⁻¹² × 0.0500) = 4.52 × 10⁻⁴ N'], n: [4.5198e-4], u: 'N' },
      { q: 'Calculate the work done in pulling the plates apart.', m: 1, ms: ['A1 W = F × 2.00 × 10⁻³ = 9.04 × 10⁻⁷ J'], n: [9.0395e-7], u: 'J' },
      { q: 'Explain why the force stays the same as the plates separate, and state where the work done goes.', m: 2, ms: ['B1 the charge is fixed, so σ and the field σ/ε₀ between the plates do not change with separation', 'B1 the work goes into the stored energy, because the volume of field (with the same energy density) grows'] }
    ] },
    { t: 'sq', d: 3, q: 'A long straight wire carries a positive charge of 1.00 nC per metre. An electron moves in a circular orbit around the wire, in a plane at right angles to it. Take e = 1.60 × 10⁻¹⁹ C and m_e = 9.11 × 10⁻³¹ kg.', p: [
      { q: 'Calculate the speed of the electron.', m: 2, ms: ['M1 eλ/(2πε₀r) = m_e v²/r', 'A1 v = √(eλ/(2πε₀m_e)) = 1.78 × 10⁶ m/s'], n: [1.7772e6], u: 'm/s' },
      { q: 'Explain why the speed does not depend on the radius of the orbit.', m: 2, ms: ['B1 the force falls as 1/r and the centripetal force needed is mv²/r, which also goes as 1/r', 'B1 so r cancels and v² = eλ/(2πε₀m_e) for every radius'] },
      { q: 'Calculate the period of an orbit of radius 1.00 cm.', m: 1, ms: ['A1 T = 2πr/v = 3.54 × 10⁻⁸ s'], n: [3.5354e-8], u: 's' }
    ] }
  ]
};
