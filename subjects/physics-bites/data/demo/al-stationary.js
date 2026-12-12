(window.PB_DEMO = window.PB_DEMO || {})['al-stationary'] = [
  { after: 0, sim: 'plot', title: 'Two opposite waves make a stationary wave', spec: {
      x: [0, 4], y: [-2.4, 2.4], xl: 'position along the string (m)', yl: 'displacement (cm)',
      params: [{ n: 'lam', label: 'Wavelength λ', min: 1, max: 4, step: 0.5, v: 2, unit: 'm' }],
      curves: [{ f: 'sin(2*PI*x/lam - PI/2*t)', c: 'blue', dash: true, label: 'wave going right' },
               { f: 'sin(2*PI*x/lam + PI/2*t)', c: 'orange', dash: true, label: 'reflected wave going left' },
               { f: 'sin(2*PI*x/lam - PI/2*t) + sin(2*PI*x/lam + PI/2*t)', c: 'green', label: 'their sum' }],
      time: true,
      marks: [{ x: 'lam/2', label: 'node', c: 'yellow' }, { x: 'lam', label: 'node', c: 'yellow' }, { x: '3*lam/2', label: 'node', c: 'yellow' }],
      read: [{ label: 'Node to node', f: 'lam/2', unit: 'm', d: 2 }] },
    steps: [
      { say: 'Two waves of the same size and frequency travel along a string in opposite directions: the blue one to the right, and the orange one, its reflection, to the left. The green line is their sum.', note: 'Blue → right, orange ← left, green = their sum' },
      { wait: 3, say: 'Watch the points marked node. There, the two waves always arrive exactly opposite: whenever one is up, the other is down by the same amount, so the green line never moves.', note: 'Nodes: the two waves always cancel' },
      { wait: 2, say: 'Halfway between the nodes the two waves are always in step, so the green line swings with twice the amplitude of either one. These points are the antinodes.', note: 'Antinodes: always in step, double the amplitude' },
      { wait: 2, say: 'Notice that the green pattern does not travel along the string. It grows, flattens and flips over in the same place, which is why it is called a stationary wave. It stores energy instead of carrying it along.', note: 'The sum does not travel: a stationary wave' },
      { say: 'Predict: with a longer wavelength, will the nodes be closer together or further apart?', note: 'Predict: double the wavelength' },
      { do: [{ set: { 'Wavelength': 4 } }], wait: 2, say: 'Further apart. With a 4 metre wavelength the nodes are 2 metres apart; with 2 metres they were 1 metre apart. Neighbouring nodes are always half a wavelength apart.', note: 'λ = 4 m: nodes 2.00 m apart. Node to node = λ/2' }
    ] },
  { after: 2, sim: 'waves', title: 'Harmonics on a string fixed at both ends', steps: [
    { do: [{ choose: 's' }, { set: { 'Frequency': 0.5 } }], say: 'Now a string 2 metres long, fixed at both ends, on which waves travel at 2 metres per second. The ends cannot move, so they must be nodes.', note: 'L = 2.0 m, both ends fixed → nodes at both ends' },
    { say: 'The simplest pattern fits half a wavelength on the string: one loop. So the wavelength is 4 metres, and the frequency is the speed divided by that, 0.5 hertz. This is the fundamental.', note: 'L = λ/2 → λ = 4.00 m, f₁ = v/2L = 0.5 Hz' },
    { say: 'Predict: what is the next frequency at which this string can vibrate in a steady pattern?', note: 'Predict: the next frequency' },
    { do: [{ set: { 'Frequency': 1 } }], wait: 2, say: '1 hertz: two loops, one whole wavelength of 2 metres, with a node in the middle. Twice the fundamental frequency.', note: 'f₂ = 1.0 Hz: two loops, λ = 2.00 m' },
    { do: [{ set: { 'Frequency': 1.5 } }], wait: 2, say: '1.5 hertz: three loops. Only a whole number of half wavelengths fits between two fixed ends, so the frequencies are whole-number multiples of 0.5 hertz.', note: 'f₃ = 1.5 Hz = 3f₁. Only fₙ = nv/2L' },
    { wait: 2, say: 'Watch one loop: every point in it moves up and down together, in phase. The points in the next loop move the opposite way: across a node, the phase jumps by 180 degrees.', note: 'Within a loop: in phase. Across a node: antiphase' },
    { say: 'On a real string the wave speed is the square root of the tension over the mass per unit length. Tighten the string and every one of these frequencies rises together, which is how a guitar is tuned.', note: 'v = √(T/μ): tighter → every harmonic rises' }
  ] },
  { after: 3, sim: 'plot', title: 'A pipe closed at one end: only odd harmonics', spec: {
      x: [0, 0.85], y: [-1.3, 1.3], xl: 'distance from the closed end (m)', yl: 'displacement of the air (relative)',
      params: [{ n: 'm', label: 'Resonance number', min: 1, max: 3, step: 1, v: 1 }],
      curves: [{ f: 'sin((2*m - 1)*PI*x/(2*0.85))*cos(2*PI*0.4*t)', c: 'blue', label: 'air displacement' },
               { f: 'sin((2*m - 1)*PI*x/(2*0.85))', c: 'teal', dash: true, label: 'largest swing' },
               { f: '-sin((2*m - 1)*PI*x/(2*0.85))', c: 'teal', dash: true }],
      time: true,
      read: [{ label: 'Harmonic', f: '2*m - 1', d: 0 }, { label: 'Wavelength', f: '4*0.85/(2*m - 1)', unit: 'm', d: 2 }, { label: 'Frequency', f: '(2*m - 1)*340/(4*0.85)', unit: 'Hz', d: 0 }] },
    steps: [
      { say: 'A tube 0.85 metres long is closed at the left end and open at the right. The graph shows how far the air moves back and forth at each point along it.', note: 'Pipe: closed at 0, open at 0.85 m' },
      { wait: 2, say: 'At the closed end the air cannot move, so there is always a node. At the open end the air moves most freely: an antinode.', note: 'Closed end: node. Open end: antinode' },
      { say: 'The simplest fit is a quarter of a wavelength, node to antinode. So the wavelength is 4 times 0.85, which is 3.4 metres, and with sound at 340 metres per second the frequency is 100 hertz.', note: 'L = λ/4 → λ = 3.40 m, f = 340 ÷ 3.40 = 100 Hz' },
      { say: 'Predict the next resonance. Will it be at 200 hertz?', note: 'Predict: the next resonance' },
      { do: [{ set: { 'Resonance number': 2 } }], wait: 2, say: 'No: 300 hertz. To keep a node at one end and an antinode at the other, the pattern can only grow by half a wavelength at a time, so now three quarters of a wavelength fit in the tube.', note: 'L = 3λ/4 → λ = 1.13 m, f = 300 Hz (3rd harmonic)' },
      { do: [{ set: { 'Resonance number': 3 } }], wait: 2, say: 'Next comes five quarters of a wavelength, at 500 hertz. A pipe closed at one end gives only the odd harmonics, 1, 3 and 5 times the fundamental. A pipe open at both ends has antinodes at both ends, and gives all of them.', note: 'L = 5λ/4 → 500 Hz. Closed pipe: odd harmonics only' }
    ] }
];
