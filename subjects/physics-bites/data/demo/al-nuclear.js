(window.PB_DEMO = window.PB_DEMO || {})['al-nuclear'] = [
  { after: 2, sim: 'plot', title: 'Climbing the binding-energy curve releases energy', spec: {
      x: [0, 270], y: [0, 12], xl: 'nucleon number A', yl: 'binding energy per nucleon (MeV)',
      params: [{ n: 'A', label: 'Nucleon number A', min: 4, max: 238, step: 1, v: 56 }],
      curves: [{ f: '15.8 - 18.3/cbrt(x) - 0.714*(x/(1.98 + 0.0155*pow(x, 2/3)))*(x/(1.98 + 0.0155*pow(x, 2/3)) - 1)/(x*cbrt(x)) - 23.2*pow(x - 2*x/(1.98 + 0.0155*pow(x, 2/3)), 2)/(x*x)', c: 'blue', label: 'liquid-drop model' }],
      marks: [{ x: 'A' }],
      dots: [{ x: '2', y: '1.11', label: 'H-2', c: 'orange' }, { x: '4', y: '7.07', label: 'He-4', c: 'orange' }, { x: '56', y: '8.79', label: 'Fe-56', c: 'orange' }, { x: '235', y: '7.59', label: 'U-235', c: 'orange' }],
      read: [{ label: 'Model B/A at A', f: '15.8 - 18.3/cbrt(A) - 0.714*(A/(1.98 + 0.0155*pow(A, 2/3)))*(A/(1.98 + 0.0155*pow(A, 2/3)) - 1)/(A*cbrt(A)) - 23.2*pow(A - 2*A/(1.98 + 0.0155*pow(A, 2/3)), 2)/(A*A)', unit: 'MeV', d: 2 },
             { label: 'Total B', f: 'A*(15.8 - 18.3/cbrt(A) - 0.714*(A/(1.98 + 0.0155*pow(A, 2/3)))*(A/(1.98 + 0.0155*pow(A, 2/3)) - 1)/(A*cbrt(A)) - 23.2*pow(A - 2*A/(1.98 + 0.0155*pow(A, 2/3)), 2)/(A*A))', unit: 'MeV', d: 0 }] },
    steps: [
      { say: 'Binding energy per nucleon against nucleon number. The orange dots are real nuclei; the curve is a model of them. Higher means more tightly bound: more energy is needed, per nucleon, to pull the nucleus apart.', note: 'Higher on the curve = more tightly bound' },
      { say: 'The curve climbs steeply at the left, peaks near iron at about 8.8 mega electronvolts, and falls slowly to about 7.6 for uranium.', note: 'Peak ≈ 8.8 MeV near iron; uranium ≈ 7.6 MeV' },
      { say: 'Predict: which way must nuclei move along this curve to give out energy?', note: 'Predict: which way releases energy?' },
      { say: 'Uphill, towards the peak. When the nucleons end up more tightly bound, the extra binding energy is released, and the products have less mass than what you started with.', note: 'Towards the peak: ΣB rises, Q = ΣB<sub>after</sub> − ΣB<sub>before</sub>' },
      { do: [{ set: { 'Nucleon number': 235 } }], wait: 1, say: 'Uranium-235, on the slowly falling right-hand side: the model gives 7.62 per nucleon, a total of about 1790 mega electronvolts.', note: 'A = 235: B/A = 7.62 MeV, total ≈ 1790 MeV' },
      { do: [{ set: { 'Nucleon number': 118 } }], wait: 1, say: 'Split it into two nuclei of about 118 nucleons each, and each nucleon is now bound by about 8.5. A gain of about 0.9 per nucleon, times 235 nucleons, is roughly 200 mega electronvolts from every fission.', note: 'Fission: 7.6 → 8.5 MeV per nucleon: ≈ 0.9 × 235 ≈ 200 MeV' },
      { say: 'At the far left the curve is steepest: deuterium at 1.11 and helium-4 at 7.07. Joining light nuclei climbs that steep side, so fusion releases even more energy per nucleon than fission.', note: 'Fusion climbs the steep left side: even more per nucleon' }
    ] },
  { after: 4, sim: 'plot', title: 'Building the curve from the liquid-drop model', spec: {
      x: [0, 240], y: [0, 18], xl: 'nucleon number A', yl: 'binding energy per nucleon (MeV)',
      params: [{ n: 'A', label: 'Nucleon number A', min: 4, max: 238, step: 1, v: 56 }],
      curves: [
        { f: '15.8', c: 'green', dash: true, label: 'volume term only' },
        { f: '15.8 - 18.3/cbrt(x)', c: 'orange', label: '− surface' },
        { f: '15.8 - 18.3/cbrt(x) - 0.714*(x/(1.98 + 0.0155*pow(x, 2/3)))*(x/(1.98 + 0.0155*pow(x, 2/3)) - 1)/(x*cbrt(x))', c: 'purple', label: '− Coulomb' },
        { f: '15.8 - 18.3/cbrt(x) - 0.714*(x/(1.98 + 0.0155*pow(x, 2/3)))*(x/(1.98 + 0.0155*pow(x, 2/3)) - 1)/(x*cbrt(x)) - 23.2*pow(x - 2*x/(1.98 + 0.0155*pow(x, 2/3)), 2)/(x*x)', c: 'blue', label: '− asymmetry: the full curve' }],
      marks: [{ x: 'A' }],
      read: [{ label: 'Surface costs', f: '18.3/cbrt(A)', unit: 'MeV', d: 2 }, { label: 'Coulomb costs', f: '0.714*(A/(1.98 + 0.0155*pow(A, 2/3)))*(A/(1.98 + 0.0155*pow(A, 2/3)) - 1)/(A*cbrt(A))', unit: 'MeV', d: 2 }, { label: 'Asymmetry costs', f: '23.2*pow(A - 2*A/(1.98 + 0.0155*pow(A, 2/3)), 2)/(A*A)', unit: 'MeV', d: 2 }] },
    steps: [
      { say: 'The liquid-drop model, one term at a time. The dashed green line is the volume term: if every nucleon were surrounded by neighbours, each would be bound by about 15.8 mega electronvolts, whatever the size of the nucleus.', note: 'Volume term: 15.8 MeV per nucleon' },
      { say: 'Orange subtracts the surface. Nucleons on the surface have fewer neighbours to hold them, and a small nucleus is nearly all surface, so the light end is pulled right down.', note: 'Surface term hurts small nuclei most' },
      { say: 'Purple also subtracts the electric repulsion of the protons. Every proton repels every other one, so this cost grows roughly as Z squared and drags the heavy end down.', note: 'Coulomb term ∝ Z(Z − 1): hurts large nuclei' },
      { say: 'Blue adds the cost of unequal numbers of protons and neutrons, which heavy nuclei need to dilute the repulsion. The result rises, peaks and slowly falls: the real binding-energy curve.', note: 'Asymmetry term: N ≠ Z costs energy' },
      { say: 'At iron-56, the dashed line, the readout shows the surface costing 4.78 mega electronvolts per nucleon and the Coulomb repulsion 2.06. Neither is large: that is why the curve peaks here.', note: 'A = 56: surface 4.78, Coulomb 2.06 MeV' },
      { say: 'Predict: at uranium, which cost will be the bigger, surface or Coulomb?', note: 'Predict: at A = 235?' },
      { do: [{ set: { 'Nucleon number': 235 } }], wait: 1, say: 'Coulomb, by far. The surface cost has fallen to 2.97, but the repulsion of 92 protons has risen to 4.07, and the asymmetry adds 1.14. Heavy nuclei are held less tightly, so they can release energy by splitting.', note: 'A = 235: surface 2.97, Coulomb 4.07, asymmetry 1.14 MeV' }
    ] }
];
