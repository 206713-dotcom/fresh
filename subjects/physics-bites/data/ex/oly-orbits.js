(window.PB_EX = window.PB_EX || {})['oly-orbits'] = { sec: [
  { ex: [
    'For the Space Station, 420 km up, <i>r</i> is 6.79 × 10⁶ m, so with <i>GM</i> = 3.99 × 10¹⁴ m³/s² it moves at 7.66 km/s and goes round in about 93 minutes, which is why the crew see sixteen sunrises a day.',
    'A classic slip in the geostationary problem is to use 86 400 s, the solar day. That puts the orbit about 77 km too high, and a satellite there would slowly drift westwards across the sky.',
    'The solar day is longer because the Earth also moves round the Sun, so it must turn a little more than once to bring the Sun back overhead.'
  ], leg: [
    { s: '<i>r</i><sub>geo</sub>', m: 'the radius of the geostationary orbit, from the Earth’s centre', u: 'm', us: 'metres' },
    { s: '<i>G</i>', m: 'the gravitational constant', u: 'N m²/kg²', us: 'newton metres squared per kilogram squared' },
    { s: '<i>M</i>', m: 'the mass of the Earth', u: 'kg', us: 'kilograms' },
    { s: '<i>T</i>', m: 'the orbital period, one sidereal day', u: 's', us: 'seconds' }
  ] },
  { ex: [
    'At perihelion the Earth is 1.471 × 10¹¹ m from the Sun and at aphelion 1.521 × 10¹¹ m. At those two points the velocity is at right angles to the radius, so <i>rv</i> is the same, and the Earth moves at 30.3 km/s in January but only 29.3 km/s in July.',
    'That is why the northern winter half of the year, between the September and March equinoxes, is about a week shorter than the summer half.',
    'For Halley’s comet the two distances differ by a factor of about 60, so its speed does too: it whips past the Sun in a few months and then crawls for decades near its far end.'
  ], leg: [
    { s: '<i>A</i>', m: 'the area swept out by the line from the Sun to the planet', u: 'm²', us: 'square metres' },
    { s: '<i>t</i>', m: 'the time', u: 's', us: 'seconds' },
    { s: '<i>L</i>', m: 'the angular momentum of the planet about the Sun', u: 'kg m²/s', us: 'kilogram metres squared per second' },
    { s: '<i>m</i>', m: 'the mass of the planet', u: 'kg', us: 'kilograms' }
  ] },
  { ex: [
    'Halley’s comet has <i>a</i> = 17.8 AU and comes within 0.586 AU of the Sun. Vis-viva gives its speed there as about 54.6 km/s, and at its far end, about 35 AU out, only 0.92 km/s, slower than a rifle bullet.',
    'The drag paradox in numbers: if air drag lowers the Space Station from 420 km to 410 km, its speed rises by about 5.6 m/s. Drag removes energy, but gravity does more work on the way down than drag takes away, so the station speeds up.',
    'A slip to avoid: <i>r</i> is the distance from the centre of the Sun or planet, not the height above its surface.'
  ], leg: [
    { s: '<i>v</i>', m: 'the orbital speed at distance <i>r</i>', u: 'm/s', us: 'metres per second' },
    { s: '<i>G</i>', m: 'the gravitational constant', u: 'N m²/kg²', us: 'newton metres squared per kilogram squared' },
    { s: '<i>M</i>', m: 'the mass of the central body', u: 'kg', us: 'kilograms' },
    { s: '<i>r</i>', m: 'the distance from the centre of the central body', u: 'm', us: 'metres' },
    { s: '<i>a</i>', m: 'the semi-major axis of the orbit', u: 'm', us: 'metres' }
  ] },
  { ex: [
    'Fire a projectile horizontally at 9.0 km/s from the Earth’s surface, ignoring air. That is more than the circular speed of 7.91 km/s but less than the escape speed of 11.19 km/s, so the energy line sits below zero and crosses the effective potential twice.',
    'One crossing is the launch point itself, the perigee. Solving the quadratic for the other gives an apogee 1.17 × 10⁷ m from the centre, about 5300 km above the ground.',
    'The barrier term is what keeps a comet from simply falling into the Sun: as <i>r</i> shrinks, keeping <i>L</i> fixed forces the sideways speed up so fast that the energy runs out before <i>r</i> reaches zero.'
  ], leg: [
    { s: '<i>E</i>', m: 'the total energy of the orbit', u: 'J', us: 'joules' },
    { s: '<i>m</i>', m: 'the mass of the orbiting body', u: 'kg', us: 'kilograms' },
    { s: '<i>ṙ</i>', m: 'the rate at which the distance changes, the radial speed', u: 'm/s', us: 'metres per second' },
    { s: '<i>L</i>', m: 'the angular momentum', u: 'kg m²/s', us: 'kilogram metres squared per second' },
    { s: '<i>r</i>', m: 'the distance from the central body', u: 'm', us: 'metres' },
    { s: '<i>G</i>', m: 'the gravitational constant', u: 'N m²/kg²', us: 'newton metres squared per kilogram squared' },
    { s: '<i>M</i>', m: 'the mass of the central body', u: 'kg', us: 'kilograms' }
  ] },
  { ex: [
    'From the Earth’s orbit at 1.0 AU to Mars at 1.524 AU, the transfer ellipse has <i>a</i> = 1.262 AU. The Earth moves at 29.8 km/s, but the ellipse needs 32.7 km/s at its inner end, so the first burn adds 2.9 km/s.',
    'At Mars the craft arrives at only 21.5 km/s while Mars moves at 24.1 km/s, so a second burn adds 2.6 km/s. The coast is half the transfer period, about 259 days.',
    'In that time Mars covers 136° of its orbit, so at launch it must already be about 44° ahead of the Earth. That geometry comes round only every 26 months, which is the Mars launch window.'
  ] },
  { ex: [
    'For the Sun and Jupiter, the mass ratio is about 1 to 1050 and the separation 7.8 × 10¹¹ m, so the Sun circles a point 7.4 × 10⁸ m from its centre, just outside its own surface.',
    'The Sun moves round that point at about 12.4 m/s, once every 12 years. Astronomers measure exactly this kind of wobble in the light of other stars, through the Doppler shift, to discover planets and weigh them.',
    'Students often forget that <i>a</i> in Kepler’s law is the separation of the two bodies, not either body’s distance from the centre of mass.'
  ], leg: [
    { s: '<i>m</i><sub>1</sub>', m: 'the mass of the first body', u: 'kg', us: 'kilograms' },
    { s: '<i>r</i><sub>1</sub>', m: 'the distance of the first body from the centre of mass', u: 'm', us: 'metres' },
    { s: '<i>m</i><sub>2</sub>', m: 'the mass of the second body', u: 'kg', us: 'kilograms' },
    { s: '<i>r</i><sub>2</sub>', m: 'the distance of the second body from the centre of mass', u: 'm', us: 'metres' },
    { s: '<i>T</i>', m: 'the orbital period', u: 's', us: 'seconds' },
    { s: '<i>a</i>', m: 'the semi-major axis of the separation', u: 'm', us: 'metres' },
    { s: '<i>G</i>', m: 'the gravitational constant', u: 'N m²/kg²', us: 'newton metres squared per kilogram squared' }
  ] }
] };
