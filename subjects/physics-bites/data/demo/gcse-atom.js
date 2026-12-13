(window.PB_DEMO = window.PB_DEMO || {})['gcse-atom'] = [
  { after: 1, sim: 'plot', title: 'Why only a few alphas bounce back', spec: {
      x: [0, 50], y: [0, 180], xl: 'how far the alpha\'s path would miss the centre (× 10⁻¹⁴ m)', yl: 'angle it is turned through (degrees)',
      params: [{ n: 'W', label: 'Alpha energy', min: 2, max: 10, step: 1, v: 5, unit: 'MeV' }],
      curves: [{ f: '2*atan(11.25/(W*x))*180/PI', c: 'orange', label: 'tiny nucleus (Rutherford)' }, { f: '0*x', c: 'purple', dash: true, label: 'plum pudding: charge spread out' }],
      trace: 0, ghost: true, xn: 'miss', xu: '× 10⁻¹⁴ m', yn: 'turned', yu: '°' },
    steps: [
      { say: 'Each point on this graph is an alpha particle fired at a gold nucleus. Along the bottom is how far its path would pass from the centre of the nucleus; up the side, how much it is turned.', note: 'Across: how close the alpha passes · up: how far it is turned' },
      { say: 'Aim it dead centre and it comes straight back, turned through 180 degrees. The positive nucleus repels the positive alpha so strongly that it stops and reverses.', note: 'Head-on → turned straight back, 180°' },
      { say: 'Miss the centre by 10 of these units, which is 10 to the minus 13 metres, and it is turned only about 25 degrees. At the right-hand edge it is turned just 5 degrees.', note: 'Miss by 10 units → about 25° · by 50 → about 5°' },
      { say: 'And this whole graph is less than a five-hundredth of the width of a gold atom. Almost every alpha passes much further from any nucleus than this, which is why nearly all of them go straight through the foil.', note: 'The whole graph < 1/500 of an atom: most alphas pass far away' },
      { say: 'The dashed line is the plum pudding model, with the positive charge spread through the whole atom. Spread that thin, it can never push hard enough to turn an alpha by more than a tiny fraction of a degree.', note: 'Spread-out charge: almost no deflection, ever' },
      { say: 'Predict: will a faster alpha, with twice the energy, be turned more or less?', note: 'Predict: twice the energy' },
      { do: [{ set: { 'Alpha energy': 10 } }], wait: 1, say: 'Less. It gets twice as close before the repulsion stops it, so to be turned back it has to be aimed even closer to the centre. Every point on the curve drops.', note: 'Faster alpha: turned less at every distance' }
    ] },
  { after: 3, sim: 'plot', title: 'A chain reaction: steady or runaway', spec: {
      x: [0, 10], y: [0, 2000], xl: 'generations of fission', yl: 'fissions in that generation',
      params: [{ n: 'k', label: 'Neutrons that go on to split another nucleus', min: 0.5, max: 2, step: 0.1, v: 1, unit: 'each' }],
      curves: [{ f: '100*pow(k,x)', c: 'orange', label: 'fissions' }],
      trace: 0, ghost: true, xn: 'generation', xu: '', yn: 'fissions', yu: '',
      read: [{ label: 'After 10 generations', f: '100*pow(k,10)', unit: 'fissions', d: 0 }] },
    steps: [
      { say: 'Start with 100 uranium nuclei splitting. Each fission frees two or three neutrons. What matters is how many of them, on average, go on to split another nucleus.', note: '100 fissions to start · each frees 2 or 3 neutrons' },
      { say: 'In a reactor, control rods soak up the spare neutrons so that, on average, exactly one goes on. Every generation has 100 fissions: the line is flat and the power is steady.', note: 'Exactly 1 goes on → steady: 100 every generation' },
      { say: 'What if, on average, two neutrons went on from each fission? Predict.', note: 'Predict: 2 neutrons go on from each fission' },
      { do: [{ set: { 'Neutrons that go on': 2 } }], wait: 2, say: 'Then the number doubles every generation: 200, 400, 800, and off the top of the graph after four. After ten generations it is over a hundred thousand. Each generation takes a tiny fraction of a second: this is a bomb.', note: '2 go on → doubles each generation: 102 400 after 10' },
      { do: [{ set: { 'Neutrons that go on': 0.8 } }], wait: 1, say: 'Push the control rods further in, so only 0.8 of a neutron goes on, on average. Each generation is smaller than the last, and the reaction dies away. That is how a reactor is shut down.', note: 'Fewer than 1 go on → the reaction dies away' }
    ] }
];
