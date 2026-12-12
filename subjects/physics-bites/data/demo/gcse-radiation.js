(window.PB_DEMO = window.PB_DEMO || {})['gcse-radiation'] = [
  { after: 2, sim: 'plot', title: 'How far alpha, beta and gamma get', spec: {
      x: [0, 50], y: [0, 100], xl: 'thickness of the absorber (mm)', yl: 'radiation getting through (%)',
      curves: [{ f: 'x < 0.1 ? 100 : 0', c: 'red', label: 'alpha, through paper' }, { f: '100*max(0, 1 - x/3)', c: 'blue', label: 'beta, through aluminium' }, { f: '100*pow(0.5, x/10)', c: 'orange', label: 'gamma, through lead' }],
      trace: 2, xn: 'thickness', xu: 'mm', yn: 'gamma through', yu: '%' },
    steps: [
      { say: 'This graph shows how much of each radiation gets through absorbers of different thickness: paper for alpha, aluminium for beta and lead for gamma.', note: 'Alpha: paper · beta: aluminium · gamma: lead' },
      { say: 'Alpha, in red, is stopped almost at once, by a sheet of paper. It is a heavy particle with a double charge, so it tears electrons off every atom it passes and uses up its energy in a very short distance.', note: 'Alpha: most ionising → loses its energy fastest → stopped by paper' },
      { say: 'Beta, in blue, is a fast electron with half the charge and far less mass. It ionises less, so it lasts longer: it takes about 3 millimetres of aluminium to stop it.', note: 'Beta: about 3 mm of aluminium' },
      { say: 'Gamma has no charge and ionises least, so it goes furthest. Watch the yellow dot: every centimetre of lead halves it, and after 5 centimetres about 3 percent still gets through. Never exactly zero.', note: 'Gamma: halved by every 10 mm of lead · 50 mm → about 3%' },
      { say: 'The pattern is the same for all three: the more strongly a radiation ionises, the faster it gives up its energy, and the less far it gets.', note: 'Strongly ionising ↔ short range' }
    ] },
  { after: 3, sim: 'plot', title: 'Alpha, beta and gamma between charged plates', spec: {
      x: [0, 10], y: [-6, 6], xl: 'distance into the plates (cm)', yl: 'sideways movement (cm)',
      params: [{ n: 'V', label: 'Voltage across the plates', min: 0, max: 10, step: 1, v: 5, unit: 'kV' }],
      curves: [{ f: '0*x', c: 'green', label: 'gamma (no charge)' }, { f: '-0.005*V*x*x', c: 'red', label: 'alpha (+)' }, { f: '0.1*V*x*x', c: 'blue', label: 'beta (−)' }],
      marks: [{ y: '5', label: '+ plate', c: 'red' }, { y: '-5', label: '− plate', c: 'blue' }] },
    steps: [
      { say: 'Alpha, beta and gamma enter the gap between two charged plates from the left. The top plate is positive and the bottom one negative.', note: 'Top plate +, bottom plate −' },
      { say: 'Gamma, in green, goes straight through. It has no charge, so the field cannot push it.', note: 'Gamma: no charge → straight on' },
      { say: 'Alpha, which is positive, curves gently down towards the negative plate. Beta, which is negative, curves the opposite way, up towards the positive plate, and far more sharply: it hits the plate within about 3 centimetres.', note: 'Alpha → − plate, gently · beta → + plate, sharply' },
      { say: 'Why is beta bent so much more, when its charge is only half as big? Its mass is about 7000 times smaller, so the push changes its direction far more easily.', note: 'Beta: half the charge, but about 1/7000 of the mass' },
      { say: 'What will happen to all three paths if I turn the voltage off? Predict.', note: 'Predict: voltage off' },
      { do: [{ set: { 'Voltage across the plates': 0 } }], wait: 1, say: 'All three go straight. No field, no force, so the charged particles carry straight on, just like gamma.', note: 'No field → no deflection' },
      { do: [{ set: { 'Voltage across the plates': 10 } }], wait: 1, say: 'Now turn it up to 10 kilovolts, twice where we started. The field is twice as strong, so alpha and beta are both bent more. Gamma still does not notice.', note: '10 kV: stronger field → alpha and beta bend more' }
    ] },
  { after: 4, sim: 'plot', title: 'Distance is protection', spec: {
      x: [1, 30], y: [0, 100], xl: 'distance from the source (cm)', yl: 'gamma intensity (% of the value at 1 cm)',
      curves: [{ f: '100/(x*x)', c: 'orange', label: 'intensity' }],
      dots: [{ x: '2', y: '25', label: '2 cm: 25%' }, { x: '10', y: '1', label: '10 cm: 1%' }],
      trace: 0, xn: 'distance', xu: 'cm', yn: 'intensity', yu: '%' },
    steps: [
      { say: 'Gamma rays spread out in all directions from a small source. This graph shows how strong they are at different distances, compared with 1 centimetre away.', note: 'Gamma intensity against distance from the source' },
      { say: 'Move from 1 centimetre to 2, and the intensity drops to a quarter. The same rays are now spread over an area four times as big.', note: 'Twice as far → ¼: the same rays over 4 times the area' },
      { say: 'At 10 centimetres it is only 1 percent. At 30 centimetres, the length of a pair of tongs, it is a nine-hundredth: 900 times less than holding the source in your fingers.', note: '30 cm tongs: 1 ÷ 30² = 1/900' },
      { say: 'So less time near a source, more distance from it, and lead or concrete in between all cut the dose you get.', note: 'Time, distance, shielding' },
      { say: 'Alpha is different: a few centimetres of air stop it, so outside the body it cannot reach you. Breathed in or swallowed, though, nothing stands in its way, and it is the most dangerous of the three.', note: 'Alpha: harmless outside, most dangerous inside' }
    ] }
];
