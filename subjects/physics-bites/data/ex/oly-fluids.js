(window.PB_EX = window.PB_EX || {})['oly-fluids'] = { sec: [
  { ex: [
    'Every 10 m of water adds 1000 × 9.81 × 10, which is 98 100 Pa, almost one atmosphere. So a diver at 10 m feels about twice the surface pressure, and already at 3 m the extra 29 kPa is enough to hurt the ears.',
    'Shape does not matter, which surprises people. Fit a thin tube 10 m tall to the lid of a full barrel and fill the tube with a jug of water: the pressure inside the barrel rises by nearly an atmosphere and can split it.',
    'For the same reason, the force on a dam depends on the depth of the water at the dam, not on how far the lake stretches behind it.'
  ], leg: [
    { s: '<i>p</i>', m: 'the pressure at depth <i>h</i>', u: 'Pa', us: 'pascals' },
    { s: '<i>p</i><sub>0</sub>', m: 'the pressure at the surface', u: 'Pa', us: 'pascals' },
    { s: 'ρ', m: 'the density of the fluid', u: 'kg/m³', us: 'kilograms per cubic metre' },
    { s: '<i>g</i>', m: 'the gravitational field strength', u: 'm/s²', us: 'metres per second squared' },
    { s: '<i>h</i>', m: 'the depth below the surface', u: 'm', us: 'metres' },
    { s: '∇<i>p</i>', m: 'the pressure gradient, how fast pressure rises with distance', u: 'Pa/m', us: 'pascals per metre' },
    { s: '<b><i>g</i></b><sub>eff</sub>', m: 'the effective gravity in the fluid’s frame', u: 'm/s²', us: 'metres per second squared' }
  ] },
  { ex: [
    'A tanker lorry carrying water in a tank 4.0 m long accelerates at 2.0 m/s². The surface tilts by 11.5°, so the water at the back stands 0.82 m higher than at the front, which is why tankers have baffles inside.',
    'In a lift accelerating upwards at 2.0 m/s², the pressure 1.0 m below the surface of a tank is 11 810 Pa above the surface pressure instead of 9810 Pa.',
    'Here is a neat trick: a boat floating in that tank sits at exactly the same depth as before. Its weight and the buoyancy both grow with <i>g</i><sub>eff</sub>, so the extra pressure cancels out.'
  ] },
  { ex: [
    'Spin a bucket of radius 15 cm at 2 turns per second, so ω is 12.6 rad/s. The edge then stands 18 cm above the centre: the middle drops 9 cm below the original level and the rim rises 9 cm above it.',
    'A liquid mirror with a focal length of 3.0 m needs ω² = <i>g</i>/2<i>f</i>, about 1.28 rad/s, only 12 turns a minute. A paraboloid <i>z</i> = <i>r</i>²/4<i>f</i> focuses parallel light perfectly, and the spin makes exactly that shape.',
    'The equal drop and rise come from fixed volume: the paraboloid below the old level holds exactly the water pushed up near the rim.'
  ], leg: [
    { s: '<i>z</i>', m: 'the height of the surface above its lowest point', u: 'm', us: 'metres' },
    { s: 'ω', m: 'the angular velocity of the container', u: 'rad/s', us: 'radians per second' },
    { s: '<i>r</i>', m: 'the distance from the axis', u: 'm', us: 'metres' },
    { s: '<i>g</i>', m: 'the gravitational field strength', u: 'm/s²', us: 'metres per second squared' },
    { s: 'Δ<i>h</i>', m: 'how far the centre falls, and the edge rises, from the level at rest', u: 'm', us: 'metres' },
    { s: '<i>R</i>', m: 'the radius of the container', u: 'm', us: 'metres' }
  ] },
  { ex: [
    'A box-shaped barge 30 m long and 10 m wide floats 2.0 m deep. Its waterline has <i>I</i> = 30 × 10³ ÷ 12 = 2500 m⁴ about the long axis and its submerged volume is 600 m³, so <i>BM</i> is 4.2 m.',
    'B is halfway down the submerged part, 1.0 m above the keel, so the metacentre is about 5.2 m above the keel. Load the barge so that its centre of mass stays below that and it is stable.',
    'Width matters as the cube, which is why a narrow canoe feels so tippy and why stacking containers high on a narrow ship is dangerous: the centre of mass rises while <i>BM</i> stays small.'
  ], leg: [
    { s: '<i>BM</i>', m: 'the height of the metacentre above the centre of buoyancy', u: 'm', us: 'metres' },
    { s: '<i>I</i>', m: 'the second moment of area of the waterline shape about the tilt axis', u: 'm⁴', us: 'metres to the fourth' },
    { s: '<i>V</i>', m: 'the submerged volume', u: 'm³', us: 'cubic metres' },
    { s: '<i>GM</i>', m: 'the height of the metacentre above the centre of mass', u: 'm', us: 'metres' },
    { s: '<i>BG</i>', m: 'the height of the centre of mass above the centre of buoyancy', u: 'm', us: 'metres' }
  ] },
  { ex: [
    'Water flowing at 1.5 m/s in a pipe 4.0 cm across enters a throat 2.0 cm across. The area is a quarter, so the speed is 6.0 m/s, and Bernoulli gives a pressure drop of ½ × 1000 × (6.0² − 1.5²), about 16.9 kPa.',
    'From a tank 2.0 m deep, Torricelli gives a jet speed of 6.3 m/s. Solving <i>A</i> d<i>h</i>/d<i>t</i> = −<i>a</i>√(2<i>gh</i>) shows the time to empty goes as the square root of the depth.',
    'So the last quarter of the depth takes as long to drain as the first three quarters, because the flow slows as the depth falls.'
  ], leg: [
    { s: '<i>A</i><sub>1</sub>, <i>A</i><sub>2</sub>', m: 'the cross-sectional areas at points 1 and 2', u: 'm²', us: 'square metres' },
    { s: '<i>v</i><sub>1</sub>, <i>v</i><sub>2</sub>', m: 'the flow speeds at points 1 and 2', u: 'm/s', us: 'metres per second' },
    { s: '<i>p</i><sub>1</sub>, <i>p</i><sub>2</sub>', m: 'the pressures at points 1 and 2', u: 'Pa', us: 'pascals' },
    { s: 'ρ', m: 'the density of the liquid', u: 'kg/m³', us: 'kilograms per cubic metre' },
    { s: '<i>g</i>', m: 'the gravitational field strength', u: 'm/s²', us: 'metres per second squared' },
    { s: '<i>h</i><sub>1</sub>, <i>h</i><sub>2</sub>', m: 'the heights of points 1 and 2', u: 'm', us: 'metres' }
  ] },
  { ex: [
    'For water, γ is 0.072 N/m. A drop of radius 1.0 mm has an excess pressure of 144 Pa, and in a clean glass tube of radius 0.50 mm, with θ close to zero, water climbs about 2.9 cm.',
    'Join a small soap bubble to a big one with a tube and the small one shrinks, blowing up the big one. Its smaller radius gives it the higher pressure, which is the opposite of what most people guess.',
    'A soap bubble 2.0 cm in radius, with γ about 0.025 N/m, has an excess pressure of 4γ/<i>r</i>, only 5 Pa, which is why bubbles are so easily distorted by a breath of air.'
  ], leg: [
    { s: 'Δ<i>p</i>', m: 'the excess pressure inside a drop', u: 'Pa', us: 'pascals' },
    { s: 'γ', m: 'the surface tension of the liquid', u: 'N/m', us: 'newtons per metre' },
    { s: '<i>r</i>', m: 'the radius of the drop or of the tube', u: 'm', us: 'metres' },
    { s: '<i>h</i>', m: 'the capillary rise', u: 'm', us: 'metres' },
    { s: 'θ', m: 'the contact angle between the liquid and the wall', u: '°', us: 'degrees' },
    { s: 'ρ', m: 'the density of the liquid', u: 'kg/m³', us: 'kilograms per cubic metre' },
    { s: '<i>g</i>', m: 'the gravitational field strength', u: 'm/s²', us: 'metres per second squared' }
  ] },
  { ex: [
    'A steel ball of radius 1.0 mm, density 7800 kg/m³, falls through glycerol of density 1260 kg/m³ and viscosity 1.41 Pa s. Stokes gives a terminal speed of about 1.0 cm/s, and the Reynolds number is then about 0.02, so the law is trustworthy.',
    'Try the same formula on a raindrop of radius 1.0 mm in air and it predicts about 120 m/s. The Reynolds number would be in the thousands, so Stokes’ law fails completely; real drops of that size fall at about 6.5 m/s.',
    'So always find the terminal speed, then check the Reynolds number with it, before you believe the answer.'
  ], leg: [
    { s: '<i>v</i><sub>t</sub>', m: 'the terminal velocity', u: 'm/s', us: 'metres per second' },
    { s: '<i>r</i>', m: 'the radius of the sphere', u: 'm', us: 'metres' },
    { s: 'ρ<sub>s</sub>', m: 'the density of the sphere', u: 'kg/m³', us: 'kilograms per cubic metre' },
    { s: 'ρ<sub>f</sub>', m: 'the density of the fluid', u: 'kg/m³', us: 'kilograms per cubic metre' },
    { s: '<i>g</i>', m: 'the gravitational field strength', u: 'm/s²', us: 'metres per second squared' },
    { s: 'η', m: 'the viscosity of the fluid', u: 'Pa s', us: 'pascal seconds' },
    { s: '<i>d</i>', m: 'the diameter of the sphere, twice <i>r</i>', u: 'm', us: 'metres' }
  ] }
] };
