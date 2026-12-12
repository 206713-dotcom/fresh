(window.PB_DEMO = window.PB_DEMO || {})['gcse-radioactivity'] = [
  { after: 2, sim: 'decay', title: 'Random decay, steady half-life', steps: [
    { do: [{ set: { 'Half-life': 4 }, secs: 0 }], say: 'Here are 400 unstable nuclei, the blue dots, with a half-life of 4 seconds. Each one has the same chance of decaying in any second, and nobody can say which will go next.', note: '400 nuclei · half-life 4 s' },
    { say: 'Predict: after 8 seconds, two half-lives, how many will be left?', note: 'Predict: N after two half-lives (8 s)' },
    { do: [{ press: 'Start' }], wait: 2, say: 'Watch. Dots flash orange as they decay, scattered at random all over the grid. Early on, with so many nuclei, lots decay every second.', note: 'Random: no pattern in which ones decay' },
    { wait: 2, say: 'Look at the graph. The blue line falls steeply at first, then more and more slowly, because fewer nuclei are left to decay. It crosses 200 close to the first vertical line, one half-life, and 100 close to the second.', note: 'About 200 after 1 half-life, about 100 after 2' },
    { say: 'So two half-lives leave a quarter, not nothing. Each half-life takes away half of what is left, not half of what you started with: 400, 200, 100, 50.', note: 'Each half-life halves what is left: 400 → 200 → 100 → 50' },
    { do: [{ set: { 'Half-life': 4 }, secs: 0 }, { press: 'Start' }], wait: 4, say: 'Run it again. Different nuclei decay, in a different order, and the blue line wobbles differently, but it still halves in about the same time.', note: 'Random every time, but the same half-life' },
    { say: 'With billions of nuclei instead of 400, the wobbles vanish completely. That is how pure chance gives one of the most precise clocks in nature.', note: 'More nuclei → smaller wobbles → a precise half-life' }
  ] },
  { after: 3, sim: 'plot', title: 'Why you must take off the background', spec: {
      x: [0, 40], y: [0, 600], xl: 'time (minutes)', yl: 'count rate (counts per minute)',
      params: [{ n: 'T', label: 'Half-life', min: 5, max: 20, step: 1, v: 10, unit: 'min' }, { n: 'B', label: 'Background', min: 0, max: 100, step: 10, v: 20, unit: 'counts per minute' }],
      curves: [{ f: '500*pow(0.5, x/T) + B', c: 'blue', label: 'what the counter reads' }, { f: '500*pow(0.5, x/T)', c: 'green', label: 'background taken off' }],
      marks: [{ y: 'B', label: 'background', c: 'yellow' }, { x: 'T', label: 'true half-life', c: 'green' }],
      read: [{ label: 'Half-life if you forget the background', f: 'T*log((500+B)/((500-B)/2))/log(2)', unit: 'min', d: 1 }] },
    steps: [
      { say: 'A source gives 500 counts per minute and has a half-life of 10 minutes. But the counter also picks up 20 counts per minute of background radiation.', note: 'Source: 500 counts/min · background: 20 counts/min' },
      { say: 'The blue line is what the counter actually reads. It never falls to zero: it levels off at the background, the yellow line.', note: 'The reading levels off at the background' },
      { say: 'The green line has the background taken off. It starts at 500 and halves to 250 at exactly 10 minutes.', note: 'Corrected: 500 → 250 in 10 min' },
      { say: 'Forget to subtract, and you would wait for the reading to fall from 520 to 260. The readout shows that takes 11.2 minutes, so your half-life comes out too long.', note: 'Uncorrected: 520 → 260 takes 11.2 min: too long' },
      { say: 'What happens to that mistake where the background is higher, say 100 counts per minute? Predict.', note: 'Predict: background 100 counts/min' },
      { do: [{ set: { 'Background': 100 } }], wait: 1, say: 'The error grows: the uncorrected half-life now comes out at 15.8 minutes instead of 10. Always measure the background first, and take it off every reading.', note: 'Background 100: 15.8 min instead of 10' }
    ] },
  { after: 4, sim: 'plot', title: 'Carbon dating', spec: {
      x: [0, 30000], y: [0, 100], xl: 'years since death', yl: 'carbon-14 left (% of the living level)',
      curves: [{ f: '100*pow(0.5, x/5730)', c: 'orange', label: 'carbon-14 left' }],
      dots: [{ x: '5730', y: '50', label: '1 half-life' }, { x: '11460', y: '25', label: '2 half-lives' }],
      trace: 0, xn: 'age', xu: 'years', yn: 'carbon-14', yu: '%' },
    steps: [
      { say: 'A living tree keeps the same level of carbon-14, because it keeps taking in fresh carbon from the air. When it dies the intake stops, and the carbon-14 decays with a half-life of 5730 years.', note: 'Alive: carbon-14 topped up · dead: it decays, half-life 5730 y' },
      { say: 'After 5730 years half is left; after 11 thousand 460 years, a quarter. Watch the yellow dot read off the curve.', note: '5730 y → 50% · 11 460 y → 25%' },
      { say: 'So a bone with a quarter of the carbon-14 of living bone died two half-lives ago, about 11 and a half thousand years.', note: '¼ left → 2 half-lives → about 11 500 years' },
      { say: 'Beyond about 50 thousand years so little is left that its count is lost in the background. That is why carbon dating cannot date dinosaurs.', note: 'Too old: too little left to measure' }
    ] }
];
