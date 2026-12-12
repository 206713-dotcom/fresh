(window.PB_EX = window.PB_EX || {})['oly-circuits'] = { sec: [
  { ex: [
    'A 12 V battery with 1 Ω inside and a 9 V battery with 2 Ω inside are both joined across a 6 Ω lamp. Call the top junction <i>V</i>: then (12 − <i>V</i>)/1 + (9 − <i>V</i>)/2 = <i>V</i>/6, so <i>V</i> = 9.9 V, one equation instead of two loops.',
    'The surprise is in the answer: the 9 V battery’s current is (9 − 9.9)/2, which is −0.45 A. It is being charged by the 12 V battery, while the lamp takes 1.65 A.',
    'A negative current is not a mistake; it just means the current flows opposite to the way you guessed, so guess freely and let the sign tell you.'
  ], leg: [
    { s: '<i>V<sub>j</sub></i>', m: 'the voltage at a neighbouring junction <i>j</i>', u: 'V', us: 'volts' },
    { s: '<i>V<sub>i</sub></i>', m: 'the voltage at junction <i>i</i>', u: 'V', us: 'volts' },
    { s: 'ℰ<sub><i>ij</i></sub>', m: 'the EMF of any battery in the branch, counted positive if it pushes current towards <i>i</i>', u: 'V', us: 'volts' },
    { s: '<i>R<sub>ij</sub></i>', m: 'the resistance of the branch from <i>j</i> to <i>i</i>', u: 'Ω', us: 'ohms' }
  ] },
  { ex: [
    'Take a cube of twelve 12 Ω resistors and feed 1 A in at one corner and out at the opposite corner. By symmetry it splits into three currents of one third of an ampere, then into six of one sixth, then joins back into three of one third.',
    'Follow any one route: 4 V across the first resistor, 2 V across the second and 4 V across the third, 10 V in all. So the resistance is 10 Ω, which is 5<i>R</i>/6.',
    'The usual mistake is to join two points by a wire because they look alike, when the symmetry that swaps them also moves the input or output terminal. Check the terminals stay put before you join anything.'
  ] },
  { ex: [
    'For a ladder with every resistor 1 Ω, the self-similar equation gives <i>R</i><sub>eq</sub> = (1 + √5)/2, about 1.618 Ω, the golden ratio. Each section passes on only about 38% of the voltage it receives, so a few sections in, the signal has all but gone.',
    'For a grid of 1 kΩ resistors, two neighbouring nodes are only 500 Ω apart, because current can find countless other routes between them.',
    'The step people get wrong is to stop after the first half, see <i>I</i>/4 in the shared resistor and answer <i>R</i>/4. The second half sends another <i>I</i>/4 through it in the same direction, so the current is <i>I</i>/2 and the answer is <i>R</i>/2.'
  ], leg: [
    { s: '<i>R</i><sub>adjacent</sub>', m: 'the resistance between two neighbouring nodes of the grid', u: 'Ω', us: 'ohms' },
    { s: '<i>R</i>', m: 'the resistance of each resistor in the grid', u: 'Ω', us: 'ohms' }
  ] },
  { ex: [
    'A 12 V battery feeds a divider of 4 kΩ on top and 8 kΩ below, and you take the output across the 8 kΩ. The open-circuit voltage is 8 V, and with the battery replaced by a wire the two resistors are in parallel, so <i>R</i><sub>th</sub> is about 2.67 kΩ.',
    'Now any load is one line of work. A 2.67 kΩ load gets the most power, 4 V across it and 6.0 mW. A 10 kΩ load gets 6.3 V but only 4.0 mW.',
    'The slip is to leave the battery in place when finding <i>R</i><sub>th</sub>. An ideal battery holds its voltage whatever the current, so it behaves like a plain wire for changes.'
  ], leg: [
    { s: '<i>V</i><sub>th</sub>', m: 'the Thevenin EMF, the voltage across the open terminals', u: 'V', us: 'volts' },
    { s: '<i>R</i><sub>th</sub>', m: 'the Thevenin resistance, seen between the terminals', u: 'Ω', us: 'ohms' }
  ] },
  { ex: [
    'Two 100 kΩ resistors in series across 10 V should share 5 V each. Put a 200 kΩ voltmeter across one and it forms 66.7 kΩ with that resistor, so the meter reads only 4.0 V. A 10 MΩ digital meter reads 4.98 V, much closer.',
    'For a 1 Ω resistor measured with an ammeter of 0.5 Ω, putting the voltmeter across both gives 1.5 Ω, an error of 50%. Put the voltmeter across the resistor alone and the error is tiny, because the voltmeter takes almost no current.'
  ] },
  { ex: [
    'With 100 kΩ and 47 μF, <i>RC</i> is 4.7 s. A 9.0 V supply brings the capacitor to 5.0 V after <i>RC</i> ln(9/4), about 3.8 s, which is how simple timer circuits set a delay.',
    'The slip is to think the capacitor is half charged after one time constant. Half charge takes <i>RC</i> ln 2, about 0.69 <i>RC</i>; after one full <i>RC</i> it is already 63% charged.',
    'Check the start too: at <i>t</i> = 0 the empty capacitor has no voltage across it, so the whole EMF is across <i>R</i> and the current jumps straight to <i>E</i>/<i>R</i>.'
  ], leg: [
    { s: '<i>V<sub>C</sub></i>', m: 'the voltage across the capacitor', u: 'V', us: 'volts' },
    { s: '<i>E</i>', m: 'the EMF of the battery', u: 'V', us: 'volts' },
    { s: '<i>t</i>', m: 'the time since the switch closed', u: 's', us: 'seconds' },
    { s: '<i>R</i>', m: 'the resistance in series', u: 'Ω', us: 'ohms' },
    { s: '<i>C</i>', m: 'the capacitance', u: 'F', us: 'farads' },
    { s: '<i>I</i>', m: 'the current', u: 'A', us: 'amperes' }
  ] },
  { ex: [
    'A 100 μF capacitor at 10 V is joined to an identical empty one. Charge is shared, so both end at 5 V, but the stored energy falls from 5.0 mJ to 2.5 mJ: exactly half is lost, whether the wire is thick or thin.',
    'Charge an empty 100 μF capacitor to 10 V in one go and 5.0 mJ becomes heat. Do it in ten steps of 1 V each and the heat is only a tenth of that, 0.5 mJ, because each step loses ½<i>C</i> times the small step squared.'
  ] }
] };
