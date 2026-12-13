(window.PB_EX = window.PB_EX || {})['oly-dimensions'] = { sec: [
  { ex: [
    'Here is how to get the dimensions of <i>G</i> without memorising them: rearrange Newton’s law to <i>G</i> = <i>F</i><i>r</i>²/(<i>Mm</i>), then substitute M L T⁻² for the force, L² for <i>r</i>² and M² for the two masses, which leaves M⁻¹ L³ T⁻².',
    'Suppose your working gives the height of a thrown ball as <i>h</i> = <i>v</i>²/2<i>g</i> + <i>v</i>. The first term is a length but the second is a speed, so the answer is wrong before you have looked at a single number.',
    'The same test catches slips inside functions. If you write e to the power of minus <i>t</i> and <i>t</i> is in seconds, something is missing: the exponent must be <i>t</i> divided by a time, such as a decay time of 3 s.'
  ], leg: [
    { s: '<i>a</i>', m: 'an acceleration', u: 'm/s²', us: 'metres per second squared' },
    { s: 'L', m: 'the base dimension of length', u: 'm', us: 'metres' },
    { s: 'T', m: 'the base dimension of time', u: 's', us: 'seconds' },
    { s: '<i>p</i>', m: 'a pressure, a force per unit area', u: 'Pa', us: 'pascals' },
    { s: 'M', m: 'the base dimension of mass', u: 'kg', us: 'kilograms' },
    { s: 'η', m: 'the viscosity of a fluid', u: 'Pa s', us: 'pascal seconds' },
    { s: '<i>G</i>', m: 'the gravitational constant', u: 'N m²/kg²', us: 'newton metres squared per kilogram squared' }
  ] },
  { ex: [
    'Try the speed of waves on deep water. It could depend on the wavelength λ, on <i>g</i> and on the water’s density ρ, so write <i>v</i> = <i>C</i>λ<sup><i>a</i></sup><i>g</i><sup><i>b</i></sup>ρ<sup><i>c</i></sup>.',
    'Only ρ contains mass, so its power must be zero. Matching time gives −1 = −2<i>b</i>, so <i>b</i> is one half, and matching length then makes <i>a</i> one half as well, so <i>v</i> is proportional to the square root of <i>g</i>λ.',
    'The full theory gives <i>v</i> = √(<i>g</i>λ/2π), so the missing constant is about 0.40. Ocean swell with a wavelength of 100 m therefore travels at about 12.5 m/s, a fact the dimensions alone could never have told you.'
  ] },
  { ex: [
    'Take a tennis ball, 6.7 cm across, flying at 30 m/s through air of density 1.2 kg/m³ and viscosity 1.8 × 10⁻⁵ Pa s. Its Reynolds number is about 130 000, far into the high Re regime, so the quadratic drag law applies.',
    'With a drag coefficient of 0.5, the drag on it is about 0.95 N, nearly twice the ball’s weight of 0.57 N. That is why a hard-hit tennis ball slows so quickly and falls short of the range a vacuum calculation predicts.',
    'Two traps catch students here. The Reynolds number uses a diameter, but Stokes’ law uses the radius, and Stokes’ law only holds when Re is well below 1, so it is wrong for a raindrop, a ball or a person.'
  ], leg: [
    { s: 'ρ', m: 'the density of the fluid', u: 'kg/m³', us: 'kilograms per cubic metre' },
    { s: '<i>v</i>', m: 'the speed of the object through the fluid', u: 'm/s', us: 'metres per second' },
    { s: '<i>d</i>', m: 'the diameter of the object', u: 'm', us: 'metres' },
    { s: 'η', m: 'the viscosity of the fluid', u: 'Pa s', us: 'pascal seconds' },
    { s: '<i>F</i>', m: 'the drag force', u: 'N', us: 'newtons' },
    { s: '<i>A</i>', m: 'the cross-sectional area facing the flow', u: 'm²', us: 'square metres' },
    { s: '<i>r</i>', m: 'the radius of a slow sphere', u: 'm', us: 'metres' }
  ] },
  { ex: [
    'You can check the Planck length in three lines. ħ has dimensions M L² T⁻¹, <i>G</i> has M⁻¹ L³ T⁻², and <i>c</i> cubed has L³ T⁻³, so ħ<i>G</i> divided by <i>c</i>³ has the masses and times cancel and leaves L², whose square root is a length.',
    'The Planck length is about 10²⁰ times smaller than a proton. The Planck mass of 22 micrograms sounds ordinary, but its energy, <i>mc</i>², is about 10¹⁹ GeV, roughly a million billion times more than the Large Hadron Collider reaches.'
  ], leg: [
    { s: '<i>l</i><sub>P</sub>', m: 'the Planck length', u: 'm', us: 'metres' },
    { s: 'ħ', m: 'the reduced Planck constant, <i>h</i> divided by 2π', u: 'J s', us: 'joule seconds' },
    { s: '<i>G</i>', m: 'the gravitational constant', u: 'N m²/kg²', us: 'newton metres squared per kilogram squared' },
    { s: '<i>c</i>', m: 'the speed of light', u: 'm/s', us: 'metres per second' },
    { s: '<i>t</i><sub>P</sub>', m: 'the Planck time, the time light takes to cross one Planck length', u: 's', us: 'seconds' }
  ] },
  { ex: [
    'Put numbers to the Froude number rule. Walking turns into running when <i>v</i>²/<i>gl</i> reaches about 0.5, so an adult with legs 0.9 m long switches at about 2.1 m/s, which matches the speed at which people break into a jog.',
    'On the Moon, where <i>g</i> is 1.62 m/s², the same legs switch at only 0.85 m/s. That is why Apollo astronauts gave up walking and hopped: normal walking speed was already past the point where a leg can swing through in time.',
    'For cooling, heat is stored in the volume but lost through the surface, so a turkey twice as wide as a chicken takes roughly twice as long to cool, and in practice longer, because heat must also travel twice as far inside it.'
  ] },
  { ex: [
    'Estimate the mass of the whole atmosphere using only two anchors. Air pressure is the weight of the air above each square metre, so the mass is 10⁵ Pa times the Earth’s surface area, 4π times 6.4 × 10⁶ m squared, divided by 9.81 m/s².',
    'That gives about 5 × 10¹⁸ kg, which is the accepted value to one significant figure, from a calculation that takes less than a minute.',
    'Another quick one: a person whose body puts out a steady 100 W uses, over a year, 100 W times π × 10⁷ s, about 3 × 10⁹ J. Writing each step as a factor you can defend is what keeps an estimate honest.'
  ] }
] };
