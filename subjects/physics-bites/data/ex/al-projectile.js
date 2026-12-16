(window.PB_EX = window.PB_EX || {})['al-projectile'] = { sec: [
  { ex: [
    'A basketball thrown at 10 m/s at 50° above the horizontal starts with 6.43 m/s across and 7.66 m/s upwards.',
    'After 0.50 s its vertical velocity has fallen to 7.66 − 9.81 × 0.50 = 2.76 m/s, still rising, while it is still moving across at 6.43 m/s and is 3.21 m out and 2.60 m up.',
    'The usual slip is to multiply the full launch speed by the time to get the horizontal distance; only the horizontal component carries the ball sideways.'
  ], leg: [
    { s: '<i>x</i>', m: 'the horizontal distance from the launch point', u: 'm', us: 'metres' },
    { s: '<i>v</i><sub>0</sub>', m: 'the launch speed', u: 'm/s', us: 'metres per second' },
    { s: 'θ', m: 'the launch angle above the horizontal', u: '°', us: 'degrees' },
    { s: '<i>t</i>', m: 'the time since launch', u: 's', us: 'seconds' },
    { s: '<i>y</i>', m: 'the height above the launch point', u: 'm', us: 'metres' },
    { s: '<i>g</i>', m: 'the acceleration of free fall, 9.81 m/s²', u: 'm/s²', us: 'metres per second squared' },
    { s: '<i>v</i><sub><i>x</i></sub>, <i>v</i><sub><i>y</i></sub>', m: 'the horizontal and vertical velocity at time t', u: 'm/s', us: 'metres per second' }
  ] },
  { ex: [
    'The path equation tells you directly whether a ball clears an obstacle. For the basketball thrown at 10 m/s and 50°, at 5.0 m out the height is 5.96 − 2.97 = 2.99 m, so it would clear a 2.5 m wall there.',
    'At the top of that flight the ball still moves at 6.43 m/s, so it keeps cos² 50°, about 41%, of its launch kinetic energy. Saying the velocity is zero at the top is a common mistake: only the vertical part is.'
  ], leg: [
    { s: '<i>y</i>', m: 'the height above the launch point', u: 'm', us: 'metres' },
    { s: '<i>x</i>', m: 'the horizontal distance from the launch point', u: 'm', us: 'metres' },
    { s: 'θ', m: 'the launch angle above the horizontal', u: '°', us: 'degrees' },
    { s: '<i>g</i>', m: 'the acceleration of free fall', u: 'm/s²', us: 'metres per second squared' },
    { s: '<i>v</i><sub>0</sub>', m: 'the launch speed', u: 'm/s', us: 'metres per second' }
  ] },
  { ex: [
    'Launch a ball at 25 m/s on level ground at 30° and again at 60°. Both land 55.2 m away.',
    'The 30° shot is in the air for 2.55 s and rises only 7.96 m; the 60° shot stays up for 4.41 s and climbs to 23.9 m.',
    'These three formulas assume the ball lands at the height it was launched from; for a cliff or a raised release, go back to the component equations.'
  ], leg: [
    { s: '<i>T</i>', m: 'the time of flight', u: 's', us: 'seconds' },
    { s: '<i>v</i><sub>0</sub>', m: 'the launch speed', u: 'm/s', us: 'metres per second' },
    { s: 'θ', m: 'the launch angle above the horizontal', u: '°', us: 'degrees' },
    { s: '<i>g</i>', m: 'the acceleration of free fall', u: 'm/s²', us: 'metres per second squared' },
    { s: '<i>H</i>', m: 'the greatest height reached', u: 'm', us: 'metres' },
    { s: '<i>R</i>', m: 'the range on level ground', u: 'm', us: 'metres' }
  ] },
  { ex: [
    'A diver leaves a 10 m platform moving upwards at 3.0 m/s. She reaches the water at the square root of 3.0² + 2 × 9.81 × 10, which is 14.3 m/s, exactly as fast as if she had left moving downwards at 3.0 m/s.',
    'This works because gravity does the same work, mg times the drop, whatever the path, and the speed depends only on the kinetic energy.',
    'Watch the sign: Δy is the rise, so a fall of 10 m means Δy = −10 m, which makes the final speed larger.'
  ] },
  { ex: [
    'For a shot put released at 13 m/s from 2.0 m above the ground, the best angle comes out at 42°, giving a range of 19.1 m.',
    'Released at 45° from the same height it goes 19.0 m, so the gain from the ideal angle is small; the extra height alone, compared with 17.2 m from ground level, matters more.',
    'Real throwers choose even lower angles because their arms can push harder when the release is flatter.'
  ] }
] };
