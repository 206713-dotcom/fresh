(window.PB_EX = window.PB_EX || {})['oly-electrostatics'] = { sec: [
  { ex: [
    'A charge of 1.0 nC sends out a total flux of <i>Q</i>/ε₀, about 113 V m. Put it at the centre of a cube and, by symmetry, each face carries a sixth of that, about 18.8 V m, without a single integral.',
    'Now the olympiad version: put the charge at one corner of the cube. Eight such cubes would surround it, so this cube gets an eighth of the flux, all of it through the three faces that do not touch the corner, each carrying a twenty-fourth, about 4.7 V m.',
    'The three faces that meet at the corner carry no flux at all, because the field runs along them rather than through them.'
  ], leg: [
    { s: '<i>E</i>', m: 'the electric field', u: 'V/m', us: 'volts per metre' },
    { s: '<i>dA</i>', m: 'a small piece of the closed surface, pointing outwards', u: 'm²', us: 'square metres' },
    { s: '<i>Q</i><sub>enc</sub>', m: 'the total charge enclosed by the surface', u: 'C', us: 'coulombs' },
    { s: 'ε<sub>0</sub>', m: 'the permittivity of free space, 8.85 × 10⁻¹² F/m', u: 'F/m', us: 'farads per metre' }
  ] },
  { ex: [
    'A ball of radius 10 cm holding 10 nC spread evenly through it has a field of about 8990 V/m at its surface, half that at 5 cm from the centre, and a quarter of it, 2250 V/m, at 20 cm outside.',
    'Gravity works the same way. In an imaginary tunnel through a uniform Earth, <i>g</i> would fall steadily to zero at the centre, and halfway down it would be 4.9 m/s².',
    'The trap is to use Gauss’s law on a cube of charge or a short rod. The law still holds, but the field is not the same size all over any simple surface, so you cannot take <i>E</i> outside the integral.'
  ], leg: [
    { s: '<i>E</i>', m: 'the electric field at distance <i>r</i> from the centre', u: 'V/m', us: 'volts per metre' },
    { s: '<i>Q</i>', m: 'the total charge of the ball', u: 'C', us: 'coulombs' },
    { s: '<i>r</i>', m: 'the distance from the centre', u: 'm', us: 'metres' },
    { s: 'ε<sub>0</sub>', m: 'the permittivity of free space', u: 'F/m', us: 'farads per metre' },
    { s: '<i>R</i>', m: 'the radius of the ball', u: 'm', us: 'metres' }
  ] },
  { ex: [
    'Air breaks down and sparks at about 3 × 10⁶ V/m, so a surface can hold at most σ = ε₀ × 3 × 10⁶, about 2.7 × 10⁻⁵ C/m². A Van de Graaff dome of radius 15 cm can therefore reach about 450 kV before it sparks.',
    'A point of radius 1 mm reaches the same field at only 3 kV, which is why charge leaks from sharp points and why lightning conductors are pointed.',
    'A car struck by lightning keeps its passengers safe for the same reason as the empty hollow: the charge stays on the outside of the metal body.'
  ], leg: [
    { s: '<i>E</i>', m: 'the field just outside the conductor', u: 'V/m', us: 'volts per metre' },
    { s: 'σ', m: 'the surface charge density there', u: 'C/m²', us: 'coulombs per square metre' },
    { s: 'ε<sub>0</sub>', m: 'the permittivity of free space', u: 'F/m', us: 'farads per metre' }
  ] },
  { ex: [
    'That 450 kV dome holds about 7.5 microcoulombs, and the energy stored in its field is only about 1.7 J, enough for a painful spark but no more.',
    'A uniformly charged solid ball stores more than a shell of the same charge and radius: three fifths of <i>Q</i>²/(4πε₀<i>R</i>) instead of one half, because it also has field inside it.',
    'Integrating ½ε₀<i>E</i>² is often the faster route in olympiad problems, since you only need the field, not the order in which the charges were brought in.'
  ], leg: [
    { s: '<i>U</i>', m: 'the energy stored', u: 'J', us: 'joules' },
    { s: '<i>Q</i>', m: 'the charge on the sphere', u: 'C', us: 'coulombs' },
    { s: 'ε<sub>0</sub>', m: 'the permittivity of free space', u: 'F/m', us: 'farads per metre' },
    { s: '<i>R</i>', m: 'the radius of the sphere', u: 'm', us: 'metres' },
    { s: '<i>E</i>', m: 'the electric field at each point in space', u: 'V/m', us: 'volts per metre' },
    { s: '<i>dV</i>', m: 'a small volume of space', u: 'm³', us: 'cubic metres' }
  ] },
  { ex: [
    'An electron 1.0 nm above a metal surface feels an image force of about 5.8 × 10⁻¹¹ N, and pulling it right away takes about 0.36 eV. That image attraction is part of why electrons need energy to leave a metal at all.',
    'Why half the energy of two real charges? As you pull the charge away, its image retreats too, so the pull fades faster. Equally, the field fills only the space in front of the plate, so there is only half the field energy.',
    'For a charge near an earthed sphere the image is not of equal size or at the mirror point, so do not copy the plane result to curved surfaces.'
  ] },
  { ex: [
    'Take plates 10 cm square, 1.0 mm apart, at 1000 V. The capacitance is 88.5 pF, the field 10⁶ V/m, and the force ½ε₀<i>E</i>²<i>A</i> is about 0.044 N, roughly the weight of a 4.5 g coin.',
    'The trap is to write <i>F</i> = <i>QE</i> with the full field between the plates, which gives 0.089 N, twice too much. A plate cannot push itself, so it only feels the other plate’s field, which is half the total.',
    'Isolated plates pulled apart gain energy from your pull. At fixed voltage the stored energy falls as you pull, yet you still do work, because the battery takes back twice as much energy as the capacitor loses.'
  ], leg: [
    { s: '<i>U</i>', m: 'the energy stored in the capacitor', u: 'J', us: 'joules' },
    { s: '<i>Q</i>', m: 'the charge on each plate', u: 'C', us: 'coulombs' },
    { s: '<i>C</i>', m: 'the capacitance', u: 'F', us: 'farads' },
    { s: '<i>V</i>', m: 'the potential difference between the plates', u: 'V', us: 'volts' },
    { s: '<i>F</i>', m: 'the force of attraction between the plates', u: 'N', us: 'newtons' },
    { s: '½ε<sub>0</sub><i>E</i><sup>2</sup>', m: 'the energy density of the field between the plates, with ε<sub>0</sub> the permittivity of free space', u: 'J/m³', us: 'joules per cubic metre' },
    { s: '<i>A</i>', m: 'the area of each plate', u: 'm²', us: 'square metres' }
  ] }
] };
