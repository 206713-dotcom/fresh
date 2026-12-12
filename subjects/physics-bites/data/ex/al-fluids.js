(window.PB_EX = window.PB_EX || {})['al-fluids'] = { sec: [
  { ex: [
    'A thumb pushing a drawing pin with 20 N spreads the force over a 1.0 cm² head, a pressure of 2.0 × 10⁵ Pa, but concentrates it on a point of 0.10 mm², a pressure of 2.0 × 10⁸ Pa, enough to go into wood.',
    'Convert areas to square metres first: 1 cm² is 10⁻⁴ m² and 1 mm² is 10⁻⁶ m².',
    'Density converts the same way: water is 1.0 g/cm³, which is 1000 kg/m³.'
  ] },
  { ex: [
    'A diver 30 m down in sea water of density 1025 kg/m³ feels an extra 1025 × 9.81 × 30 = 302 kPa, so the total pressure is about 400 kPa, roughly four times what it is at the surface.',
    'Only the depth matters, not the amount of water: a narrow tube filled with water 2.0 m above a barrel adds 19.6 kPa inside it, however thin the tube is.',
    'The same idea explains why the blood pressure in your feet is about 17 kPa higher than in your head when you stand up.'
  ], leg: [
    { s: 'Δ<i>p</i>', m: 'the difference in pressure', u: 'Pa', us: 'pascals' },
    { s: 'ρ', m: 'the density of the fluid', u: 'kg/m³', us: 'kilograms per cubic metre' },
    { s: '<i>g</i>', m: 'the acceleration of free fall', u: 'm/s²', us: 'metres per second squared' },
    { s: 'Δ<i>h</i>', m: 'the difference in depth', u: 'm', us: 'metres' }
  ] },
  { ex: [
    'A 1.0 kg block of aluminium, density 2700 kg/m³, has a volume of 3.70 × 10⁻⁴ m³. Hung under water it feels an upthrust of 1000 × 9.81 × 3.70 × 10⁻⁴ = 3.63 N, so a spring balance reads 9.81 − 3.63 = 6.18 N.',
    'Use the density of the fluid, not of the object, and the volume of fluid pushed aside.',
    'Lowering the block deeper changes nothing, because both the top and bottom pressures rise by the same amount.'
  ], leg: [
    { s: '<i>F</i><sub><span class="up">up</span></sub>', m: 'the upthrust', u: 'N', us: 'newtons' },
    { s: 'ρ<sub><span class="up">fluid</span></sub>', m: 'the density of the fluid', u: 'kg/m³', us: 'kilograms per cubic metre' },
    { s: '<i>g</i>', m: 'the acceleration of free fall', u: 'm/s²', us: 'metres per second squared' },
    { s: '<i>V</i><sub><span class="up">displaced</span></sub>', m: 'the volume of fluid pushed aside', u: 'm³', us: 'cubic metres' }
  ] },
  { ex: [
    'A ship of mass 50 000 tonnes must displace 50 000 tonnes of water. In sea water of 1025 kg/m³ that is about 48 800 m³, but in fresh water it is 50 000 m³, so the ship sits lower when it sails up a river.',
    'That is why ships carry load lines painted on the hull, with a separate mark for fresh water.',
    'A block of wood of density 600 kg/m³ floats in fresh water with 60% of its volume under the surface.'
  ] },
  { ex: [
    'A mercury column of 0.760 m gives 13 600 × 9.81 × 0.760 = 101 kPa, which is atmospheric pressure. A barometer filled with water would need a column about 10.3 m tall, which is why mercury is used.',
    'In a manometer the liquid is pushed down on the side with the higher pressure, so if the level is lower on the gas side, the gas is above atmospheric pressure.'
  ] }
] };
