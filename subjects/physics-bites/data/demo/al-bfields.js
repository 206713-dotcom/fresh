(window.PB_DEMO = window.PB_DEMO || {})['al-bfields'] = [
  { after: 0, sim: 'motor', title: 'The force on a current: F = BIL', steps: [
      { do: [{ set: { 'Current': 3, 'Field B': 0.5 } }], say: 'A wire 10 centimetres long, seen end on, between the poles of a magnet. The field runs from north to south, left to right, at 0.5 tesla, and 3 amps flow out of the page towards you.', note: 'B = 0.5 T, I = 3 A out of the page, L = 0.10 m' },
      { wait: 1, say: 'The force is 0.15 newtons, straight up: B times I times L, 0.5 times 3 times 0.1.', note: 'F = BIL = 0.5 × 3 × 0.10 = 0.15 N' },
      { say: 'Why up? The current makes its own circular field around the wire. Below the wire it points the same way as the magnet’s field and adds to it; above, it points the other way and cancels part of it. The wire is pushed from the stronger field towards the weaker.', note: 'Fields add below, cancel above: pushed upwards' },
      { say: 'Predict: what happens to the force if I reverse the current?', note: 'Predict: reverse I?' },
      { do: [{ set: { 'Current': -3 } }], wait: 1, say: 'Same size, now downwards. Reverse either the current or the field and the force reverses; Fleming’s left-hand rule keeps track of which way.', note: 'I reversed → F reversed: 0.15 N down' },
      { do: [{ set: { 'Field B': 1 } }], wait: 1, say: 'Double the field to 1 tesla and the force doubles, to 0.30 newtons. So 1 tesla is the field in which each metre of wire carrying 1 amp at right angles feels 1 newton.', note: 'B × 2 → F × 2 = 0.30 N. 1 T = 1 N per A per m' },
      { do: [{ set: { 'Current': 0 } }], wait: 1, say: 'Switch off the current and the force vanishes, however strong the magnet. The field pushes only on moving charges, and now none are flowing.', note: 'I = 0 → F = 0' }
    ] },
  { after: 2, sim: 'plot', title: 'A mass spectrometer: radius r = mv/BQ', spec: {
      x: [0, 100], y: [0, 50], xl: 'distance across the detector (cm)', yl: 'path of the ions (cm)',
      params: [{ n: 'v', label: 'Ion speed', min: 0.5, max: 2, step: 0.1, v: 1, unit: '× 10⁵ m/s' }, { n: 'B', label: 'Field B', min: 0.05, max: 0.3, step: 0.05, v: 0.1, unit: 'T' }],
      curves: [{ f: '(x <= 2*2.073*v/B) ? sqrt(max(0, pow(2.073*v/B, 2) - pow(x - 2.073*v/B, 2))) : 0', c: 'blue', label: 'neon-20' }, { f: '(x <= 2*2.280*v/B) ? sqrt(max(0, pow(2.280*v/B, 2) - pow(x - 2.280*v/B, 2))) : 0', c: 'orange', label: 'neon-22' }],
      read: [{ label: 'r for neon-20', f: '2.073*v/B', unit: 'cm', d: 1 }, { label: 'r for neon-22', f: '2.280*v/B', unit: 'cm', d: 1 }, { label: 'They land apart by', f: '2*(2.280 - 2.073)*v/B', unit: 'cm', d: 1 }] },
    steps: [
      { say: 'Neon ions, all with one positive charge and the same speed, 100 kilometres per second, enter a 0.1 tesla field at the bottom left, moving straight up. The field points out of the page.', note: 'Ne⁺ ions at 1.0 × 10⁵ m/s into B = 0.10 T' },
      { say: 'The magnetic force is always at right angles to the motion, so it can never speed an ion up or slow it down. It only turns it, and a force of fixed size that keeps turning with the motion gives a circle.', note: 'F ⊥ v: speed unchanged, path a circle' },
      { say: 'Neon-20, blue, curves round a half circle of radius 20.7 centimetres. Neon-22, orange, is 10 percent heavier and makes a wider circle, 22.8 centimetres.', note: 'r(²⁰Ne) = 20.7 cm, r(²²Ne) = 22.8 cm' },
      { say: 'From B Q v equals m v squared over r, the radius is m v over B Q. With the same speed and charge, the radius is simply proportional to the mass, so the two isotopes land 4.1 centimetres apart.', note: 'BQv = mv²/r → r = mv/BQ ∝ m' },
      { say: 'Predict what doubling the field will do to the circles.', note: 'Predict: B doubled?' },
      { do: [{ set: { 'Field B': 0.2 } }], wait: 1, say: 'They shrink to half the size: twice the force bends the ions twice as sharply. The landing points are now only 2.1 centimetres apart.', note: 'B × 2 → r ÷ 2: 10.4 cm and 11.4 cm' },
      { do: [{ set: { 'Ion speed': 2 } }], wait: 1, say: 'Double the speed as well and we are back to the start: a faster ion needs more force to turn it, so it swings wider. That is why ions first pass through a velocity selector, so they all arrive at one speed.', note: 'v × 2 → r × 2: back to 20.7 cm' }
    ] }
];
