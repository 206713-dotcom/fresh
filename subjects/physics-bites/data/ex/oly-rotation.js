(window.PB_EX = window.PB_EX || {})['oly-rotation'] = { sec: [
  { ex: [
    'A 1.0 m rod of mass 0.60 kg has a moment of inertia of 0.050 kg m² about its middle but 0.20 kg m² about one end. That factor of four is why a bat swung from the very end of the handle feels so much heavier than the same bat twirled from its middle.',
    'Pick the right formula for the shape, not the name of the object. A basketball or a tennis ball is a thin shell, so it has two thirds <i>MR</i>², not the two fifths of a solid ball; using the wrong one is a favourite olympiad trap.',
    'A bicycle wheel is close to a hoop, because nearly all its mass is in the rim and tyre, while a solid cylinder such as a roller is half that for the same mass and radius.'
  ], leg: [
    { s: '<i>M</i>', m: 'the mass of the body', u: 'kg', us: 'kilograms' },
    { s: '<i>R</i>', m: 'the radius of the hoop, disc or sphere', u: 'm', us: 'metres' },
    { s: '<i>L</i>', m: 'the length of the rod', u: 'm', us: 'metres' }
  ] },
  { ex: [
    'A disc turning about a point on its rim, with the axis perpendicular to the disc, has ½<i>MR</i>² + <i>MR</i>², which is three halves <i>MR</i>². About a diameter it has a quarter of <i>MR</i>², since two equal diameters must add up to the ½<i>MR</i>² about the central axis.',
    'Now the slip the notes warn about. A rod of length <i>L</i> has <i>ML</i>²/3 about one end; to find it about an axis a quarter of the way in, students subtract <i>M</i>(<i>L</i>/4)² and get 13/48 <i>ML</i>².',
    'The right route goes through the centre: subtract <i>M</i>(<i>L</i>/2)² to get <i>ML</i>²/12, then add <i>M</i>(<i>L</i>/4)², giving 7/48 <i>ML</i>².'
  ], leg: [
    { s: '<i>I</i>', m: 'the moment of inertia about the new axis', u: 'kg m²', us: 'kilogram metres squared' },
    { s: '<i>I</i><sub>cm</sub>', m: 'the moment of inertia about a parallel axis through the centre of mass', u: 'kg m²', us: 'kilogram metres squared' },
    { s: '<i>M</i>', m: 'the mass of the body', u: 'kg', us: 'kilograms' },
    { s: '<i>d</i>', m: 'the distance between the two axes', u: 'm', us: 'metres' },
    { s: '<i>I</i><sub><i>z</i></sub>', m: 'the moment of inertia about the axis perpendicular to the flat body', u: 'kg m²', us: 'kilogram metres squared' },
    { s: '<i>I</i><sub><i>x</i></sub>', m: 'the moment of inertia about one axis in the plane', u: 'kg m²', us: 'kilogram metres squared' },
    { s: '<i>I</i><sub><i>y</i></sub>', m: 'the moment of inertia about the perpendicular axis in the plane', u: 'kg m²', us: 'kilogram metres squared' }
  ] },
  { ex: [
    'A yo-yo, treated as a disc of mass 0.15 kg, falls as its string unwinds. For the centre, <i>mg</i> − <i>T</i> = <i>ma</i>; for the spin about the centre, <i>Tr</i> = ½<i>mr</i>²α; and the string gives <i>a</i> = α<i>r</i>.',
    'Solving gives <i>a</i> = 2<i>g</i>/3, which is 6.54 m/s², and a tension of <i>mg</i>/3, about 0.49 N. The radius cancels, so a fat yo-yo and a thin one of the same shape fall together.',
    'The common slip is to take torques about the point where the string leaves the yo-yo, which is accelerating. Stick to the centre of mass or a fixed axis and τ = <i>I</i>α is safe.'
  ], leg: [
    { s: '<i>F</i><sub>ext</sub>', m: 'the total external force on the body', u: 'N', us: 'newtons' },
    { s: '<i>M</i>', m: 'the mass of the body', u: 'kg', us: 'kilograms' },
    { s: '<i>a</i><sub>cm</sub>', m: 'the acceleration of the centre of mass', u: 'm/s²', us: 'metres per second squared' },
    { s: 'τ<sub>cm</sub>', m: 'the total torque about the centre of mass', u: 'N m', us: 'newton metres' },
    { s: '<i>I</i><sub>cm</sub>', m: 'the moment of inertia about the centre of mass', u: 'kg m²', us: 'kilogram metres squared' },
    { s: 'α', m: 'the angular acceleration', u: 'rad/s²', us: 'radians per second squared' }
  ] },
  { ex: [
    'A 0.10 kg lump of clay moving at 5.0 m/s hits the free end of a 1.0 m rod of mass 0.90 kg, pivoted at its other end, and sticks. About the pivot, the clay brings 0.10 × 5.0 × 1.0 = 0.50 kg m²/s of angular momentum.',
    'The rod and clay together have <i>I</i> = 0.90/3 + 0.10 × 1.0², which is 0.40 kg m², so they turn at 1.25 rad/s. The kinetic energy drops from 1.25 J to 0.31 J, so three quarters is lost to the squash of the clay.',
    'Linear momentum is not conserved here, because the pivot pushes on the rod during the impact; choosing the pivot as the reference point is exactly what removes that unknown force.'
  ], leg: [
    { s: '<i>L</i>', m: 'the angular momentum', u: 'kg m²/s', us: 'kilogram metres squared per second' },
    { s: '<i>I</i>', m: 'the moment of inertia about the axis', u: 'kg m²', us: 'kilogram metres squared' },
    { s: 'ω', m: 'the angular velocity', u: 'rad/s', us: 'radians per second' },
    { s: '<i>m</i>', m: 'the mass of a particle', u: 'kg', us: 'kilograms' },
    { s: '<i>v</i>', m: 'the speed of the particle', u: 'm/s', us: 'metres per second' },
    { s: '<i>r</i><sub>⊥</sub>', m: 'the perpendicular distance from the axis to the particle’s line of motion', u: 'm', us: 'metres' },
    { s: 'τ<sub>ext</sub>', m: 'the total external torque', u: 'N m', us: 'newton metres' }
  ] },
  { ex: [
    'Race four objects down a slope 1.0 m high. A frictionless sliding block reaches the bottom at 4.43 m/s, a solid ball at 3.74 m/s, a solid cylinder at 3.62 m/s and a hoop at only 3.13 m/s, whatever their masses and sizes.',
    'For the loop, the ball must still be moving at the square root of <i>gR</i> at the top. Energy then needs <i>mg</i>(<i>h</i> − 2<i>R</i>) = ½<i>mgR</i> × 1.4, so <i>h</i> = 2.7<i>R</i>; the 1.4 is the 1 + <i>k</i> for a solid ball.',
    'Students often use 1 + <i>k</i> but forget to check the friction. On an icy slope the friction needed for rolling is not available, the ball slides as well as spins, and the energy method no longer holds.'
  ], leg: [
    { s: '<i>m</i>', m: 'the mass of the rolling body', u: 'kg', us: 'kilograms' },
    { s: '<i>v</i>', m: 'the speed of its centre, called <i>v</i><sub>bottom</sub> at the foot of the slope', u: 'm/s', us: 'metres per second' },
    { s: '<i>I</i>', m: 'the moment of inertia about the centre', u: 'kg m²', us: 'kilogram metres squared' },
    { s: 'ω', m: 'the angular velocity of the spin', u: 'rad/s', us: 'radians per second' },
    { s: '<i>g</i>', m: 'the gravitational field strength', u: 'm/s²', us: 'metres per second squared' },
    { s: '<i>h</i>', m: 'the height dropped', u: 'm', us: 'metres' },
    { s: '<i>k</i>', m: 'the ratio <i>I</i>/<i>mr</i>², a pure number fixed by the shape', u: '', us: '' }
  ] },
  { ex: [
    'Throw a hoop forwards at 3.0 m/s with so much backspin that its rim moves at 5.0 m/s. For a hoop <i>k</i> is 1, so the final rolling speed is (3.0 − 5.0) ÷ 2, which is −1.0 m/s, and the hoop rolls back towards you.',
    'For a solid ball, with <i>k</i> = 0.4, the ball stops dead if the rim speed of the backspin is 2.5 times the launch speed. That is the stun shot in snooker, where the cue ball stops on contact.',
    'The trick is the choice of point. About the centre, friction exerts a torque that you would have to follow through time; about a point on the ground its torque is zero, so one line of algebra replaces the whole calculation.'
  ], leg: [
    { s: '<i>m</i>', m: 'the mass of the ball', u: 'kg', us: 'kilograms' },
    { s: '<i>v</i><sub>0</sub>', m: 'the launch speed of the centre', u: 'm/s', us: 'metres per second' },
    { s: '<i>r</i>', m: 'the radius of the ball', u: 'm', us: 'metres' },
    { s: '<i>I</i>', m: 'the moment of inertia about the centre', u: 'kg m²', us: 'kilogram metres squared' },
    { s: 'ω<sub>0</sub>', m: 'the starting backspin', u: 'rad/s', us: 'radians per second' },
    { s: '<i>v</i>', m: 'the final speed once it rolls without slipping', u: 'm/s', us: 'metres per second' },
    { s: '<i>k</i>', m: 'the ratio <i>I</i>/<i>mr</i>² for the ball', u: '', us: '' }
  ] },
  { ex: [
    'Hold a uniform 0.90 m rod at one end, so the centre of mass is 0.45 m from your hand. Then <i>b</i> = <i>I</i><sub>cm</sub>/(<i>Mh</i>) = (0.90² ÷ 12) ÷ 0.45, which is 0.15 m, and the sweet spot is 0.60 m from your hand.',
    'Hit it at the far end instead, 0.45 m beyond the centre. The spin then moves your end backwards three times as fast as the centre moves forwards, so the handle is jerked back at twice the centre’s speed, and that is the sting in your hands.',
    'Strike too near the hand and the handle is shoved forwards instead. Only at the sweet spot do the two motions cancel.'
  ], leg: [
    { s: '<i>h</i>', m: 'the distance from the pivot, or hand, to the centre of mass', u: 'm', us: 'metres' },
    { s: '<i>b</i>', m: 'the distance from the centre of mass to the point struck', u: 'm', us: 'metres' },
    { s: '<i>I</i><sub>cm</sub>', m: 'the moment of inertia about the centre of mass', u: 'kg m²', us: 'kilogram metres squared' },
    { s: '<i>M</i>', m: 'the mass of the rod', u: 'kg', us: 'kilograms' },
    { s: '<i>I</i><sub>pivot</sub>', m: 'the moment of inertia about the pivot', u: 'kg m²', us: 'kilogram metres squared' }
  ] }
] };
