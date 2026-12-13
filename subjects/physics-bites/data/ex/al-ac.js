(window.PB_EX = window.PB_EX || {})['al-ac'] = { sec: [
  { ex: [
    'At 50 Hz one cycle takes 20 ms, so the current changes direction 100 times every second, and ω is 314 rad/s.',
    'Starting from zero, after 2.5 ms, an eighth of a cycle, the current is I₀ sin(π/4), about 71% of its peak.',
    'The angle ωt is in radians, so a calculator left in degrees gives nonsense here.'
  ], leg: [
    { s: '<i>I</i>', m: 'the current at time t', u: 'A', us: 'amperes' },
    { s: '<i>I</i><sub>0</sub>', m: 'the peak current', u: 'A', us: 'amperes' },
    { s: 'ω', m: 'the angular frequency', u: 'rad/s', us: 'radians per second' },
    { s: '<i>t</i>', m: 'the time', u: 's', us: 'seconds' },
    { s: '<i>f</i>', m: 'the frequency', u: 'Hz', us: 'hertz' }
  ] },
  { ex: [
    'A 60 W lamp on 230 V mains draws an r.m.s. current of 0.26 A, but the current actually peaks at 0.37 A and the power peaks at 120 W, a hundred times a second.',
    'In North America the mains is 120 V r.m.s., so its peak is about 170 V.',
    'Using the peak voltage and peak current in P = IV gives twice the true mean power, which is the most common slip.'
  ], leg: [
    { s: '<i>I</i><sub>rms</sub>', m: 'the root-mean-square current', u: 'A', us: 'amperes' },
    { s: '<i>I</i><sub>0</sub>', m: 'the peak current', u: 'A', us: 'amperes' },
    { s: '<i>V</i><sub>rms</sub>', m: 'the root-mean-square voltage', u: 'V', us: 'volts' },
    { s: '<i>V</i><sub>0</sub>', m: 'the peak voltage', u: 'V', us: 'volts' },
    { s: '⟨<i>P</i>⟩', m: 'the mean power', u: 'W', us: 'watts' }
  ] },
  { ex: [
    'Take a sine wave at four moments, at 0, a quarter, a half and three quarters of a cycle: the values 0, 1, 0 and −1 average to zero.',
    'Square them first and you get 0, 1, 0 and 1, which average to one half, and the square root of one half is 0.707: that is the r.m.s. value.',
    'A heater does not care which way the current flows, so heating follows the mean of I², never the mean of I.'
  ] },
  { ex: [
    'With half-wave rectification the load gets a 10 ms pulse, then nothing for 10 ms, so a resistor receives only half the mean power it would get from the full a.c.',
    'In a bridge rectifier, on each half-cycle two diodes conduct in series with the load while the other two are reverse-biased, and the roles swap every 10 ms.',
    'A 12 V r.m.s. supply peaks at about 17.0 V, so after the 1.4 V drop of a bridge the output pulses peak at about 15.6 V.'
  ] },
  { ex: [
    'A half-wave supply has gaps of 20 ms; with a 1000 μF capacitor and a 500 Ω load, RC is 0.50 s, and the output falls by only about 4% before the next pulse tops it up.',
    'The capacitor goes in parallel with the load, not in series with it, so that it can supply the load while the diodes are off.',
    'A bigger capacitor gives less ripple, but it is topped up in shorter, sharper bursts of current, which strains the diodes.'
  ] }
] };
