// The force–extension curve of a ductile metal wire: straight (k = 50 N/mm) up to 1 mm, then plastic
(function () {
const F = (x) => `(${x} <= 1 ? 50*(${x}) : 50 + 30*(1 - exp(-((${x}) - 1)/2)))`;
(window.PB_DEMO = window.PB_DEMO || {})['al-materials'] = [
  { after: 0, sim: 'spring', title: 'Hooke\'s law, and springs in series and parallel', steps: [
    { do: [{ set: { 'Damping': 1 } }], say: 'This spring has a spring constant of 20 newtons per metre, and a 0.5 kilogram mass hangs from it. Ignore the bouncing and look at the readout: the extension at rest is 24.5 centimetres.', note: 'k = 20 N/m, m = 0.5 kg: extension 24.5 cm' },
    { say: 'At rest, the spring\'s pull balances the weight: k x equals m g. So x is 4.9 newtons divided by 20 newtons per metre, which is 0.245 metres.', note: 'kx = mg → x = 4.9 N ÷ 20 N/m = 0.245 m' },
    { say: 'Predict: what will the extension be with twice the mass?', note: 'Predict: double the load' },
    { do: [{ set: { 'Mass': 1 } }], wait: 1, say: '49 centimetres: double the load, double the extension. That is Hooke\'s law, which holds up to the limit of proportionality.', note: 'm = 1.0 kg: extension 49.0 cm, proportional' },
    { do: [{ set: { 'Spring constant': 10 } }], wait: 1, say: 'Now imagine two of these springs hung end to end. Each carries the full load and stretches 49 centimetres, so together they stretch 98: the pair acts like one spring of 10 newtons per metre.', note: 'Series: 1/k = 1/20 + 1/20 → k = 10 N/m, extension 98.0 cm' },
    { do: [{ set: { 'Spring constant': 40 } }], wait: 1, say: 'Side by side, the two springs share the load, each carrying half, so each stretches half as far. Together they act like one spring of 40 newtons per metre, stretching 24.5 centimetres.', note: 'Parallel: k = 20 + 20 = 40 N/m, extension 24.5 cm' }
  ] },
  { after: 3, sim: 'plot', title: 'Loading past the elastic limit', spec: {
      x: [0, 10], y: [0, 100], xl: 'extension x (mm)', yl: 'force F (N)',
      params: [{ n: 's', label: 'Stretched to', min: 0.5, max: 9, step: 0.5, v: 0.5, unit: 'mm' }],
      curves: [{ f: F('x'), c: 'blue', label: 'loading' }, { f: `min(${F('x')}, max(0, ${F('s')} - 50*(s - x)))`, c: 'orange', dash: true, label: 'unloading from the furthest stretch' }],
      marks: [{ x: '1', label: 'elastic limit', c: 'green' }],
      dots: [{ x: 's', y: F('s'), label: 'stretched to here' }, { x: `max(0, s - ${F('s')}/50)`, y: '0', label: 'permanent stretch', c: 'red' }],
      read: [{ label: 'Force', f: F('s'), unit: 'N', d: 1 }, { label: 'Permanent extension', f: `max(0, s - ${F('s')}/50)`, unit: 'mm', d: 2 }] },
    steps: [
      { say: 'A ductile metal wire is loaded, and its force is plotted against its extension. Up to 1 millimetre the line is straight: this is the elastic region.', note: 'Straight up to 1 mm: elastic' },
      { say: 'It has been stretched to 0.5 millimetres. Remove the load, and the orange unloading line runs straight back to zero: no permanent change. The bonds between the atoms were stretched, not broken.', note: 'Stretched to 0.5 mm: unloads back to zero' },
      { say: 'Predict: if it is stretched well past the elastic limit and then unloaded, where will the unloading line end?', note: 'Predict: unload after passing the elastic limit' },
      { do: [{ set: { 'Stretched to': 6 }, secs: 2.5 }], wait: 1, say: 'Stretched to 6 millimetres, the wire needs 77.5 newtons. When unloaded, the orange line comes down parallel to the first straight part, and reaches zero force at 4.45 millimetres. That is a permanent extension.', note: 'Stretched to 6 mm: permanent extension 4.45 mm' },
      { say: 'Why parallel? In plastic flow, layers of atoms slip past one another. When the load is removed the slipped layers stay where they are; only the springy stretch of the bonds comes back, with the same stiffness as before.', note: 'Slipped layers stay; only the elastic stretch returns' },
      { say: 'The area between the loading and unloading lines is the work that went into the slipping, and it ends up as heat. Only the thin triangle under the orange line is given back.', note: 'Area between the lines = energy dissipated as heat' }
    ] },
  { after: 4, sim: 'plot', title: 'Strain energy is the area under F–x', spec: {
      x: [0, 0.2], y: [0, 50], xl: 'extension x (m)', yl: 'force F (N)',
      params: [{ n: 'k', label: 'Spring constant k', min: 100, max: 250, step: 50, v: 100, unit: 'N/m' },
               { n: 'e', label: 'Extension', min: 0.02, max: 0.2, step: 0.02, v: 0.1, unit: 'm' }],
      curves: [{ f: 'x <= e ? k*x : 0', c: 'blue', label: 'stretched so far' }, { f: 'k*x', c: 'purple', dash: true, label: 'F = kx' }],
      area: 0,
      read: [{ label: 'Force', f: 'k*e', unit: 'N', d: 1 }, { label: 'Energy stored ½Fx', f: '0.5*k*e*e', unit: 'J', d: 2 }] },
    steps: [
      { say: 'A spring of 100 newtons per metre is stretched by 0.1 metres. As it stretches, the force rises steadily from zero to 10 newtons.', note: 'k = 100 N/m, stretched 0.10 m: F rises 0 → 10 N' },
      { say: 'Work done is force times distance, but the force was not constant. The work done is the area under the force extension graph, and here that is a triangle.', note: 'Work done = area under the F–x graph' },
      { say: 'Half of 0.1 times 10 is 0.5 joules, stored as elastic potential energy.', note: '½ × 0.10 m × 10.0 N = 0.50 J' },
      { say: 'Predict: if it is stretched twice as far, how much more energy is stored?', note: 'Predict: double the extension' },
      { do: [{ set: { 'Extension': 0.2 } }], say: 'Four times as much, 2 joules. Both the base and the height of the triangle have doubled, which is why the energy goes as the extension squared: one half k x squared.', note: 'x = 0.20 m: E = ½kx² = 2.00 J, 4 × as much' },
      { do: [{ set: { 'Spring constant': 200, 'Extension': 0.1 } }], say: 'A spring twice as stiff, stretched 0.1 metres, stores 1 joule: twice the energy for the same stretch, because you had to pull twice as hard.', note: 'k = 200 N/m, x = 0.10 m: E = 1.00 J' }
    ] }
];
})();
