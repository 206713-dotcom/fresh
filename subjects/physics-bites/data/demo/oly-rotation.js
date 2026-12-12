(window.PB_DEMO = window.PB_DEMO || {})['oly-rotation'] = [
  { after: 4, sim: 'plot', title: 'The rolling race: shape beats mass', spec: {
      x: [0, 5], y: [0, 6], xl: 'time (s)', yl: 'distance down the slope (m)',
      params: [{ n: 'th', label: 'Slope angle θ', min: 5, max: 40, step: 1, v: 15, unit: '°' }],
      curves: [
        { f: 'min(5, 0.5*9.8*sin(th*PI/180)*x*x)', c: 'red', label: 'block sliding, no friction (k = 0)' },
        { f: 'min(5, 0.5*9.8*sin(th*PI/180)/1.4*x*x)', c: 'blue', label: 'solid sphere, k = 2/5' },
        { f: 'min(5, 0.5*9.8*sin(th*PI/180)/1.5*x*x)', c: 'green', label: 'disc, k = 1/2' },
        { f: 'min(5, 0.5*9.8*sin(th*PI/180)/2*x*x)', c: 'orange', label: 'hoop, k = 1' }],
      time: true,
      marks: [{ y: '5', label: 'finish, 5 m', c: 'teal' }],
      dots: [
        { x: 't%6', y: 'min(5, 0.5*9.8*sin(th*PI/180)*pow(t%6,2))', c: 'red' },
        { x: 't%6', y: 'min(5, 0.5*9.8*sin(th*PI/180)/1.4*pow(t%6,2))', c: 'blue' },
        { x: 't%6', y: 'min(5, 0.5*9.8*sin(th*PI/180)/1.5*pow(t%6,2))', c: 'green' },
        { x: 't%6', y: 'min(5, 0.5*9.8*sin(th*PI/180)/2*pow(t%6,2))', c: 'orange' }],
      read: [{ label: 'Finish times: block', f: 'sqrt(10/(9.8*sin(th*PI/180)))', unit: 's', d: 2 }, { label: 'sphere', f: 'sqrt(14/(9.8*sin(th*PI/180)))', unit: 's', d: 2 }, { label: 'disc', f: 'sqrt(15/(9.8*sin(th*PI/180)))', unit: 's', d: 2 }, { label: 'hoop', f: 'sqrt(20/(9.8*sin(th*PI/180)))', unit: 's', d: 2 }] },
    steps: [
      { say: 'Four objects start together down a 5 metre slope at 15 degrees: a block sliding without friction, and a solid sphere, a disc and a hoop that roll without slipping. The dots run the race on a graph of distance against time.', note: '5 m slope at 15°: block, sphere, disc, hoop' },
      { say: 'Predict the order. Would a heavy hoop beat a light sphere?', note: 'Predict the order of finishing' },
      { wait: 3, say: 'The block wins in 1.99 seconds, then the sphere in 2.35, then the disc, and the hoop comes last in 2.81.', note: 'Block 1.99 s, sphere 2.35 s, disc 2.43 s, hoop 2.81 s' },
      { say: 'Energy explains it. All four lose the same potential energy per kilogram. The block puts all of it into moving forwards. A rolling body must also spin: the hoop, with all its mass at the rim, spends half its energy on spin, the sphere only two sevenths.', note: 'Share in spin = k/(1 + k): hoop ½, disc ⅓, sphere 2/7' },
      { say: 'Mass and radius cancel completely. The acceleration is g sine theta divided by 1 plus k, and k, the moment of inertia over m r squared, is just a number fixed by the shape. Any solid sphere beats any hoop.', note: 'a = g sin θ/(1 + k), k = I/mr²: no m, no r' },
      { do: [{ set: { 'Slope angle': 30 } }], wait: 3, say: 'Steepen the slope to 30 degrees. Everyone is faster, but the order cannot change: the hoop always takes root 2 times as long as the block, now 2.02 seconds against 1.43.', note: '30°: block 1.43 s, hoop 2.02 s. Ratio √(1 + k) = √2 always' },
      { say: 'One condition: static friction must supply the spin. At 30 degrees the hoop needs a friction coefficient of at least 0.29, the sphere only 0.17. Static friction does no work, so no energy is lost.', note: 'Rolling needs μ ≥ tan θ · k/(1 + k): hoop 0.29, sphere 0.17' }
    ] },
  { after: 5, sim: 'plot', title: 'Backspin: when does the ball come back?', spec: {
      x: [0, 4], y: [-12, 8], xl: 'time (s)', yl: 'speed (m/s), forwards positive',
      params: [{ n: 'v', label: 'Launch speed v₀', min: 1, max: 8, step: 0.5, v: 5, unit: 'm/s' },
               { n: 'w', label: 'Backspin rω₀', min: 0, max: 12, step: 0.5, v: 0, unit: 'm/s' },
               { n: 'k', label: 'Shape k = I/mr²', min: 0.4, max: 1, step: 0.1, v: 0.4 }],
      curves: [
        { f: 'x < (v+w)*k/(2.94*(1+k)) ? v - 2.94*x : (v-k*w)/(1+k)', c: 'blue', label: 'speed of the centre, v' },
        { f: 'x < (v+w)*k/(2.94*(1+k)) ? -w + 2.94*x/k : (v-k*w)/(1+k)', c: 'orange', label: 'rim speed from the spin, rω' }],
      marks: [{ x: '(v+w)*k/(2.94*(1+k))', label: 'rolling starts', c: 'teal' }],
      read: [{ label: 'Final speed', f: '(v-k*w)/(1+k)', unit: 'm/s', d: 2 }, { label: 'Slides for', f: '(v+w)*k/(2.94*(1+k))', unit: 's', d: 2 }] },
    steps: [
      { say: 'A solid ball is launched at 5 metres per second without spin, on a floor with a friction coefficient of 0.3. Blue is the speed of its centre. Orange is r omega, the speed its spin alone would give it.', note: 'Sphere, v₀ = 5 m/s, no spin, μ = 0.3' },
      { say: 'While they differ, the bottom of the ball slides. Friction there acts backwards: it slows the centre, so blue falls, and its torque spins the ball up, so orange rises two and a half times as fast, because k is only 0.4.', note: 'Friction: v falls at μg, rω rises at μg/k (2.5 × faster)' },
      { say: 'They meet after 0.49 seconds at 3.57 metres per second, which is 5 divided by 1.4. Friction and the normal force act at the floor, so angular momentum about a point on the floor stays fixed, and that gives the answer in one line.', note: 'L about the floor kept: v = v₀/(1 + k) = 5/1.4 = 3.57 m/s' },
      { say: 'Predict: if I give it backspin, with its rim moving at 10 metres per second, will it still end up going forwards?', note: 'Predict: backspin rω₀ = 10 m/s' },
      { do: [{ set: { 'Backspin': 10 } }], say: 'Only just: 0.71 metres per second. Orange now starts at minus 10, and friction needs 1.46 seconds to undo the backspin.', note: 'v = (5 − 0.4 × 10)/1.4 = 0.71 m/s, after 1.46 s' },
      { do: [{ set: { 'Shape': 1 } }], say: 'Now the same throw with a hoop. All its mass is at the rim, so the same backspin carries much more angular momentum. It ends up rolling backwards at 2.5 metres per second: the hoop comes back to you.', note: 'Hoop, k = 1: v = (5 − 10)/2 = −2.50 m/s, it returns' },
      { say: 'The rule: the body comes back when the spin angular momentum about the contact point beats the forward part, that is, when r omega is bigger than v divided by k: 12.5 for this sphere, but only 5 for the hoop.', note: 'Comes back if rω₀ > v₀/k: sphere 12.5, hoop 5 m/s' }
    ] },
  { after: 6, sim: 'plot', title: 'Finding the sweet spot of a bat', spec: {
      x: [0, 1.2], y: [-3, 5], xl: 'distance along the bat from the hand (m)', yl: 'speed just after the hit (m/s)',
      params: [{ n: 'b', label: 'Hit at b from the centre', min: 0.05, max: 0.6, step: 0.05, v: 0.6, unit: 'm' }],
      curves: [
        { f: '1 + (b/0.12)*(x-0.6)', c: 'blue', label: 'v = J/M + ωs' },
        { f: '1', c: 'green', dash: true, label: 'J/M = 1 m/s, the centre of mass part' }],
      marks: [{ x: '0.6', label: 'centre of mass', c: 'teal' }],
      dots: [{ x: '0', y: '1-5*b', label: 'hand', c: 'yellow' }, { x: '0.6+b', y: '1+b*b/0.12', label: 'ball hits', c: 'orange' }],
      read: [{ label: 'Hand moves at', f: '1-5*b', unit: 'm/s', d: 2 }, { label: 'Spin ω', f: 'b/0.12', unit: 'rad/s', d: 2 }] },
    steps: [
      { say: 'A bat 1.2 metres long with a mass of 1 kilogram, held loosely at its left end, is hit by a ball with an impulse of 1 newton second. The graph shows how fast each point of the bat moves just after the hit.', note: 'Free bat: L = 1.2 m, M = 1 kg, I_cm = ML²/12 = 0.12 kg m², J = 1 N s' },
      { say: 'Two motions add. The whole bat moves forward at J over M, 1 metre per second, the green line. On top, it spins about its centre of mass, adding speed in proportion to distance from the centre: forwards on the hit side, backwards on the other.', note: 'Translation J/M plus spin ω = Jb/I: a straight tilted line' },
      { say: 'Hit at the tip, 0.6 metres from the centre, and the spin wins at the hand: it is jerked backwards at 2 metres per second. That is the sting in your hands.', note: 'Hit at the tip: hand moves at −2 m/s' },
      { do: [{ set: { 'Hit at': 0.05 } }], say: 'Hit near the middle and there is hardly any spin: the hand is pushed forwards at 0.75 metres per second.', note: 'Hit near the centre: hand moves at +0.75 m/s' },
      { say: 'So somewhere in between, the two motions must cancel at the hand. Predict where.', note: 'Predict: where does the hand feel nothing?' },
      { do: [{ set: { 'Hit at': 0.2 } }], say: 'Here: 0.2 metres beyond the centre, 0.8 metres from the hand, two thirds of the way along. The hand speed reads zero: for an instant the bat turns about your hand, and you feel nothing.', note: 'b = 0.2 m: hand speed 0. Sweet spot at ⅔ of the length' },
      { say: 'The condition is b equals I over M h, with h the distance from centre to hand: 0.12 divided by 0.6. More of the mass far from the centre means a larger I, a weaker spin for the same blow, and a sweet spot further out.', note: 'b = I_cm/(Mh) = 0.12/(1 × 0.6) = 0.2 m' }
    ] }
];
