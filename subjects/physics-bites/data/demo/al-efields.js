(window.PB_DEMO = window.PB_DEMO || {})['al-efields'] = [
  { after: 2, sim: 'plot', title: 'An electron between parallel plates', spec: {
      x: [0, 5], y: [0, 15], xl: 'distance along the plates (cm)', yl: 'sideways deflection towards + plate (mm)',
      params: [{ n: 'V', label: 'Voltage across the plates', min: 100, max: 800, step: 100, v: 400, unit: 'V' }, { n: 'd', label: 'Plate separation d', min: 2, max: 8, step: 1, v: 4, unit: 'cm' }],
      curves: [{ f: '1000*0.5*1.76e11*(V/(d/100))*pow((x/100)/2e7, 2)', c: 'blue', label: 'path of the electron' }],
      ghost: true,
      read: [{ label: 'Field E = V/d', f: 'V/(d/100)', unit: 'V/m', d: 0 }, { label: 'Force eE', f: '1.6e-4*V/(d/100)', unit: '× 10⁻¹⁵ N', d: 2 }, { label: 'Deflection at the end', f: '1000*0.5*1.76e11*(V/(d/100))*pow(0.05/2e7, 2)', unit: 'mm', d: 2 }] },
    steps: [
      { say: 'An electron enters between two parallel plates at 20 million metres per second, along the bottom of the graph. The plates are 5 centimetres long and 4 centimetres apart, with 400 volts across them.', note: 'v = 2.0 × 10⁷ m/s; plates 5 cm long, 4 cm apart, 400 V' },
      { say: 'Between the plates the field is uniform: 400 volts over 0.04 metres is 10 000 volts per metre, the same everywhere. So the force on the electron is constant, 1.6 times ten to the minus 15 newtons, towards the positive plate.', note: 'E = V/d = 400/0.04 = 10 000 V/m; F = eE = 1.6 × 10⁻¹⁵ N' },
      { say: 'Its speed along the plates is untouched, while the field accelerates it steadily sideways. That is exactly a projectile under gravity, so the path is a parabola, and by the far end it has moved 5.5 millimetres.', note: 'Steady along, accelerating sideways: a parabola, 5.50 mm' },
      { say: 'Predict what doubling the voltage will do to that deflection.', note: 'Predict: 800 V?' },
      { do: [{ set: { 'Voltage': 800 } }], wait: 1, say: 'It doubles, to 11 millimetres: twice the field, twice the force and twice the acceleration, over the same time between the plates.', note: '2 × V → 2 × E → 2 × the deflection = 11.0 mm' },
      { do: [{ set: { 'Plate separation': 8 } }], wait: 1, say: 'Now pull the plates twice as far apart, still at 800 volts. The path drops back onto the first one: the field depends on volts per metre, not on the voltage alone.', note: 'd doubled too: E = 800/0.08 = 10 000 V/m again' },
      { say: 'And gravity? The electric force is about 10 to the 14 times the electron’s weight, so on this scale gravity would not move it by the width of an atom.', note: 'eE ≫ mg: gravity is negligible' }
    ] },
  { after: 4, sim: 'efield', title: 'Fields from two charges add as arrows', steps: [
      { do: [{ choose: 'pm' }], say: 'Two point charges of 5 nanocoulombs, positive on the left and negative on the right. Each small arrow shows the direction of the field where it sits; the brighter the arrow, the stronger the field.', note: '+5 nC and −5 nC; arrows show the field direction' },
      { say: 'The field points away from the positive charge and into the negative one: the way a small positive charge would be pushed.', note: 'Away from +, towards −' },
      { say: 'The small circle is a positive test charge above the middle. The orange arrow, the force on it, points straight to the right, parallel to the line joining the charges. The field there is 3600 newtons per coulomb.', note: 'At the test charge: E = 3600 N/C, to the right' },
      { say: 'Why sideways? The positive charge pushes it up and to the right; the negative charge pulls it down and to the right. The up and down parts cancel, and the sideways parts add.', note: 'Vertical parts cancel, horizontal parts add' },
      { say: 'Before I make the right-hand charge positive too, predict which way the orange arrow will point.', note: 'Predict: + and + ?' },
      { do: [{ choose: 'pp' }], wait: 1, say: 'Straight up. Now both charges push it away, so the sideways parts cancel and the upward parts add: 3800 newtons per coulomb.', note: 'Horizontal parts cancel, vertical parts add: 3800 N/C up' },
      { say: 'Look between the two charges: the arrows point towards each other and flip over halfway. At the exact middle the two fields cancel, yet the potential there is not zero, because potentials add as plain numbers.', note: 'Midpoint: E = 0, but V = V₁ + V₂ ≠ 0' }
    ] }
];
