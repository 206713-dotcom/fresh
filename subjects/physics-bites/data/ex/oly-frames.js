(window.PB_EX = window.PB_EX || {})['oly-frames'] = { sec: [
  { ex: [
    'Rain falls straight down at 8 m/s and you drive at 20 m/s. Relative to the car, the rain’s velocity is its own velocity minus the car’s, so it has 20 m/s backwards and 8 m/s down, a speed of 21.5 m/s at 68° from the vertical.',
    'That is why raindrops streak almost sideways across a side window. The common slip is to add the car’s velocity instead of subtracting it, which would send the streaks the wrong way.',
    'Read the subscripts like dominoes: the inner letters must match and cancel, so rain relative to ground plus ground relative to car gives rain relative to car.'
  ], leg: [
    { s: '<b>v</b><sub>A,C</sub>', m: 'the velocity of A relative to C', u: 'm/s', us: 'metres per second' },
    { s: '<b>v</b><sub>A,B</sub>', m: 'the velocity of A relative to B', u: 'm/s', us: 'metres per second' },
    { s: '<b>v</b><sub>B,C</sub>', m: 'the velocity of B relative to C', u: 'm/s', us: 'metres per second' }
  ] },
  { ex: [
    'A tennis ball arrives at 20 m/s and the racket head swings into it at 30 m/s. In the racket’s frame the ball comes in at 50 m/s and, in the ideal case of a heavy, perfectly elastic racket, leaves at 50 m/s.',
    'Adding the racket’s 30 m/s back on gives 80 m/s in the ground frame, which is the 20 + 2 × 30 of the notes. A real racket gives less, because it is not infinitely heavy and the strings lose some energy.',
    'The ball’s kinetic energy grows sixteen times in the ground frame but not at all in the racket’s frame. Energy is still conserved in both: in the ground frame the extra energy is work done by the arm pushing the moving racket.'
  ], leg: [
    { s: '<i>x</i>′', m: 'the position measured in the moving frame', u: 'm', us: 'metres' },
    { s: '<i>x</i>', m: 'the position measured in the ground frame', u: 'm', us: 'metres' },
    { s: '<i>V</i>', m: 'the velocity of the moving frame relative to the ground frame', u: 'm/s', us: 'metres per second' },
    { s: '<i>t</i>', m: 'the time, the same in both frames', u: 's', us: 'seconds' },
    { s: '<i>v</i>′', m: 'a velocity measured in the moving frame', u: 'm/s', us: 'metres per second' },
    { s: '<i>v</i>', m: 'the same velocity measured in the ground frame', u: 'm/s', us: 'metres per second' },
    { s: '<i>a</i>′, <i>a</i>', m: 'the acceleration in the two frames, which is the same', u: 'm/s²', us: 'metres per second squared' }
  ] },
  { ex: [
    'A car accelerates forwards at 3.0 m/s². Inside it, the effective gravity is 10.26 m/s², tipped backwards by 17° from the vertical, so a hanging air freshener swings back to 17° and the surface of a cup of coffee tilts by the same 17°.',
    'A pendulum in that car swings about 2% faster, because its period goes as one over the square root of <i>g</i><sub>eff</sub>.',
    'The same idea works vertically. In a lift accelerating upwards at 2.0 m/s², <i>g</i><sub>eff</sub> is 11.81 m/s², so a 70 kg person standing on scales reads about 827 N instead of 687 N.'
  ], leg: [
    { s: '<b>F</b><sub>pseudo</sub>', m: 'the pseudo-force seen in the accelerating frame', u: 'N', us: 'newtons' },
    { s: '<i>m</i>', m: 'the mass of the body', u: 'kg', us: 'kilograms' },
    { s: '<b>A</b>', m: 'the acceleration of the frame', u: 'm/s²', us: 'metres per second squared' },
    { s: '<i>g</i><sub>eff</sub>', m: 'the size of the effective gravitational field in the frame', u: 'm/s²', us: 'metres per second squared' },
    { s: '<i>g</i>', m: 'the gravitational field strength, 9.81 m/s² at the Earth’s surface', u: 'm/s²', us: 'metres per second squared' }
  ] },
  { ex: [
    'A space station of radius 100 m gives 1 <i>g</i> at the rim if it turns at 0.313 rad/s, once every 20 s. Walk along the rim at 1.5 m/s in the direction of spin and the Coriolis term adds 2ω<i>v</i> = 0.94 m/s², so you feel almost 10% heavier; walk the other way and you feel lighter.',
    'On the Earth, a ball thrown at 30 m/s for 2 s at the North Pole is deflected by under a centimetre. A shell flying for a minute at about 800 m/s there is deflected by roughly 200 m, which is why gunners must correct for it.',
    'The centrifugal term needs only where you are, but the Coriolis term needs how you move relative to the rotating frame, so a body at rest in that frame feels only the centrifugal force.'
  ], leg: [
    { s: '<i>m</i>', m: 'the mass of the body', u: 'kg', us: 'kilograms' },
    { s: '<b>a</b>′', m: 'the acceleration measured in the rotating frame', u: 'm/s²', us: 'metres per second squared' },
    { s: '<b>F</b>', m: 'the sum of the real forces on the body', u: 'N', us: 'newtons' },
    { s: '<b>ω</b>', m: 'the angular velocity of the rotating frame', u: 'rad/s', us: 'radians per second' },
    { s: '<b>v</b>′', m: 'the velocity measured in the rotating frame', u: 'm/s', us: 'metres per second' },
    { s: '<b>r</b>', m: 'the position measured from a point on the axis', u: 'm', us: 'metres' }
  ] },
  { ex: [
    'Put in numbers: a 1.0 kg block on a 3.0 kg wedge with a 30° slope. The wedge slides back at 1.31 m/s², the block slides down the slope relative to the wedge at 6.04 m/s², and the normal force is 7.84 N.',
    'On a fixed slope the normal force would be <i>mg</i> cos θ, which is 8.50 N, and the block would slide at only 4.91 m/s². The wedge moving away lets the block press less and fall faster.',
    'The usual slip is to write <i>N</i> = <i>mg</i> cos θ at the start out of habit. That equation is only true when the surface is not accelerating, so here it gives the wrong answer for everything that follows.'
  ], leg: [
    { s: '<i>A</i>', m: 'the acceleration of the wedge along the table', u: 'm/s²', us: 'metres per second squared' },
    { s: '<i>m</i>', m: 'the mass of the block', u: 'kg', us: 'kilograms' },
    { s: '<i>g</i>', m: 'the gravitational field strength', u: 'm/s²', us: 'metres per second squared' },
    { s: 'θ', m: 'the angle of the slope', u: '°', us: 'degrees' },
    { s: '<i>M</i>', m: 'the mass of the wedge', u: 'kg', us: 'kilograms' },
    { s: '<i>a</i><sub>rel</sub>', m: 'the acceleration of the block down the slope, relative to the wedge', u: 'm/s²', us: 'metres per second squared' },
    { s: '<i>N</i>', m: 'the normal force between block and wedge', u: 'N', us: 'newtons' }
  ] },
  { ex: [
    'A rower going upstream drops a hat in the river, keeps rowing for 10 minutes, then turns round and catches the hat 1.0 km downstream of where it fell. What is the speed of the current?',
    'In the ground frame this is a mess of upstream and downstream speeds. In the water’s frame the hat sits still, so the boat rows away for 10 minutes and back for 10 minutes at the same speed.',
    'So the hat drifted 1.0 km in 20 minutes, and the current is 1000 m divided by 1200 s, about 0.83 m/s, without ever needing the speed of the boat.'
  ] }
] };
