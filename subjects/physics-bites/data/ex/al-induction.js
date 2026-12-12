(window.PB_EX = window.PB_EX || {})['al-induction'] = { sec: [
  { ex: [
    'A coil of area 0.010 m² facing a 0.50 T field head-on has a flux of 5.0 mWb through it; tilt it by 60° and the flux halves to 2.5 mWb; turn it edge-on and the flux is zero.',
    'θ is the angle between the field and the normal to the coil, a line sticking straight out of its face, not the angle between the field and the plane of the coil.',
    'Flux linkage multiplies by the number of turns because the same flux threads every turn, so 200 turns link 200 times as much.'
  ], leg: [
    { s: 'Φ', m: 'the magnetic flux', u: 'Wb', us: 'webers' },
    { s: '<i>B</i>', m: 'the magnetic flux density', u: 'T', us: 'teslas' },
    { s: '<i>A</i>', m: 'the area of the coil', u: 'm²', us: 'square metres' },
    { s: 'θ', m: 'the angle between the field and the normal to the coil', u: '°', us: 'degrees' },
    { s: '<i>N</i>', m: 'the number of turns', u: '', us: '' }
  ] },
  { ex: [
    'If the field through a 500-turn coil of area 4.0 cm² rises from zero to 0.20 T in 0.10 s, the average e.m.f. is 500 × 4.0 × 10⁻⁴ × 0.20 ÷ 0.10 = 0.40 V.',
    'Drop a magnet through a coil and you see two pulses of opposite sign: the second is taller and narrower because the magnet is moving faster as it leaves.',
    'On a graph of flux linkage against time, the e.m.f. is the gradient, so it is largest where the graph is steepest and zero at its peaks.'
  ], leg: [
    { s: 'ε', m: 'the induced e.m.f.', u: 'V', us: 'volts' },
    { s: '<i>N</i>', m: 'the number of turns', u: '', us: '' },
    { s: 'Φ', m: 'the magnetic flux through each turn', u: 'Wb', us: 'webers' },
    { s: '<i>t</i>', m: 'the time', u: 's', us: 'seconds' }
  ] },
  { ex: [
    'A strong magnet dropped down a copper pipe 1 m long takes several seconds to come out, instead of the 0.45 s of free fall: currents induced in the pipe make fields that oppose its motion.',
    'A bicycle dynamo becomes noticeably harder to pedal when the lamp is switched on, because the induced current now flows and its force opposes the turning.',
    'To find the direction, first ask what change is happening, then make the induced current create a field that fights that change.'
  ] },
  { ex: [
    'A 0.50 m rod pushed along rails at 4.0 m/s through a 0.20 T field gives 0.40 V; with a 2.0 Ω circuit, 0.20 A flows.',
    'That current feels a backward force BIL of 0.020 N, so you must push with 0.020 N, a power of 0.080 W, exactly equal to the electrical power of 0.40 V times 0.20 A.',
    'If the circuit is broken there is still an e.m.f. across the ends of the rod, but no current, no backward force, and no energy taken.'
  ], leg: [
    { s: 'ε', m: 'the induced e.m.f.', u: 'V', us: 'volts' },
    { s: '<i>B</i>', m: 'the magnetic flux density', u: 'T', us: 'teslas' },
    { s: '<i>L</i>', m: 'the length of the conductor', u: 'm', us: 'metres' },
    { s: '<i>v</i>', m: 'its speed across the field', u: 'm/s', us: 'metres per second' }
  ] },
  { ex: [
    'A 50-turn coil of area 0.020 m² turning at 50 revolutions per second in a 0.10 T field has ω = 314 rad/s and a peak e.m.f. of about 31 V.',
    'Turning it twice as fast doubles both the peak e.m.f. and the frequency of the alternating output.',
    'The e.m.f. is largest when the coil is edge-on to the field, which feels wrong at first: there the flux is zero, but it is changing fastest.'
  ], leg: [
    { s: 'ε', m: 'the e.m.f. at time t', u: 'V', us: 'volts' },
    { s: '<i>N</i>', m: 'the number of turns', u: '', us: '' },
    { s: '<i>B</i>', m: 'the magnetic flux density', u: 'T', us: 'teslas' },
    { s: '<i>A</i>', m: 'the area of the coil', u: 'm²', us: 'square metres' },
    { s: 'ω', m: 'the angular speed of the coil', u: 'rad/s', us: 'radians per second' },
    { s: '<i>t</i>', m: 'the time', u: 's', us: 'seconds' },
    { s: 'ε<sub>0</sub>', m: 'the peak e.m.f.', u: 'V', us: 'volts' }
  ] },
  { ex: [
    'To run a 12 V lamp from 230 V mains, a transformer needs about 19 turns on the primary for every turn on the secondary.',
    'If the 24 W lamp draws 2.0 A from the secondary, an ideal transformer takes only about 0.10 A from the mains.',
    'A transformer does nothing with steady d.c.: a constant current makes a constant flux, and a flux that does not change induces no voltage.'
  ], leg: [
    { s: '<i>V</i><sub><i>s</i></sub>', m: 'the secondary voltage', u: 'V', us: 'volts' },
    { s: '<i>V</i><sub><i>p</i></sub>', m: 'the primary voltage', u: 'V', us: 'volts' },
    { s: '<i>N</i><sub><i>s</i></sub>', m: 'the number of turns on the secondary coil', u: '', us: '' },
    { s: '<i>N</i><sub><i>p</i></sub>', m: 'the number of turns on the primary coil', u: '', us: '' },
    { s: '<i>I</i><sub><i>p</i></sub>', m: 'the primary current', u: 'A', us: 'amperes' },
    { s: '<i>I</i><sub><i>s</i></sub>', m: 'the secondary current', u: 'A', us: 'amperes' }
  ] }
] };
