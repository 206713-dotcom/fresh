(window.PB_DEMO = window.PB_DEMO || {})['oly-frames'] = [
  { after: 1, sim: 'collide', title: 'A moving wall: solve it in the right frame', steps: [
    { do: [{ set: { 'Mass A': 1, 'Mass B': 5, 'Speed A': 3, 'Speed B': 0 } }, { choose: 'el' }], say: 'A light cart of 1 kilogram at 3 metres per second is about to hit a 5 kilogram cart at rest. The collision is elastic.', note: 'A: 1 kg at 3 m/s → B: 5 kg at rest, elastic' },
    { do: [{ press: 'Go' }], wait: 2, say: 'A bounces back at 2 metres per second, slower than it came.', note: 'Still target: A rebounds at 2 m/s' },
    { do: [{ set: { 'Speed B': -3 } }], say: 'Now the heavy cart comes to meet it at 3 metres per second, like a bat swinging at a ball. Predict: how fast will A bounce back this time?', note: 'B now moves at −3 m/s. Predict A’s rebound speed' },
    { do: [{ press: 'Go' }], wait: 2, say: 'At 7 metres per second, more than twice as fast as it came. And kinetic energy is still kept: 27 joules before and after.', note: 'A leaves at 7 m/s; KE 27 J before and after' },
    { say: 'Here is the easy way to see it. Ride with the centre of mass, which moves at 2 metres per second to the left. In that frame A arrives at 5, and an elastic collision simply sends it back at 5.', note: 'CM frame (V = −2 m/s): A comes in at 5, leaves at 5' },
    { say: 'Now step back to the ground by adding the frame velocity: 5 plus 2 is 7 metres per second. If B were infinitely heavy, like a wall, A would leave at 3 plus twice 3, which is 9. That is the slingshot rule.', note: 'Ground: 5 + 2 = 7 m/s. Heavy wall: u + 2V = 3 + 6 = 9 m/s' }
  ] },
  { after: 2, sim: 'plot', title: 'Water in an accelerating car', spec: {
      x: [0, 1], y: [0, 1.2], xl: 'position along the tank (m), front of the car →', yl: 'height of the water surface (m)',
      params: [{ n: 'A', label: 'Car acceleration A', min: -10, max: 10, step: 0.1, v: 0, unit: 'm/s²' }],
      curves: [{ f: '0.5 - (A/9.8)*(x-0.5)', c: 'blue', label: 'water surface' }],
      ghost: true,
      read: [{ label: 'Tilt', f: 'atan(A/9.8)*180/PI', unit: '°', d: 1 }, { label: 'g_eff', f: 'sqrt(9.8*9.8+A*A)', unit: 'm/s²', d: 1 }] },
    steps: [
      { say: 'This is the water in a tank 1 metre long, riding in a car whose front is on the right. The car is not accelerating yet, so the surface is flat.', note: 'A = 0: flat surface' },
      { say: 'Predict: when the car speeds up, will the water pile up at the front or at the back, and how steeply?', note: 'Predict: which end rises?' },
      { do: [{ set: { 'Car acceleration': 5 } }], say: 'Here is 5 metres per second squared forwards. The water piles up at the back, and the surface tilts by 27 degrees, whose tangent is 5 divided by 9.8.', note: 'A = 5 m/s²: tan θ = 5/9.8 → θ = 27°' },
      { say: 'Why? In the car frame everything feels a backward pseudo force, m A, as well as its weight. Together they make an effective gravity of 11 metres per second squared, pointing down and backwards, and a liquid surface settles at right angles to gravity.', note: 'g_eff = √(9.8² + 5²) = 11.0 m/s², surface ⊥ g_eff' },
      { say: 'From the road it is the same physics. The water at the back is deeper, so the pressure there is higher, and that pressure difference is exactly the force that pushes the water forwards along with the car.', note: 'Ground frame: deeper at the back → pressure pushes water forward' },
      { do: [{ set: { 'Car acceleration': -5 } }], say: 'Now brake at the same rate. The pseudo force points forwards, and the water piles up at the front. A plumb line would swing forwards, and a helium balloon would drift backwards, against the effective gravity.', note: 'Braking: pseudo-force forwards, water rises at the front' },
      { do: [{ set: { 'Car acceleration': 9.8 } }], say: 'With an acceleration equal to g the surface sits at 45 degrees. No experiment inside a closed car could tell this from a tilted room in stronger gravity. That is the equivalence principle.', note: 'A = g: 45°, g_eff = 13.9 m/s². Equivalence principle' }
    ] },
  { after: 3, sim: 'plot', title: 'Walking on a spinning space station', spec: {
      x: [-40, 40], y: [0, 25], xl: 'walking speed along the floor (m/s), + with the spin', yl: 'felt weight per kg (m/s²)',
      params: [{ n: 'R', label: 'Station radius R', min: 20, max: 500, step: 10, v: 100, unit: 'm' }],
      curves: [
        { f: 'pow(sqrt(9.8*R)+x,2)/R', c: 'blue', label: '(ωR + v)²/R' },
        { f: '9.8 + 2*sqrt(9.8/R)*x', c: 'orange', dash: true, label: 'g + 2ωv: the Coriolis part alone' }],
      marks: [{ x: '1.5', c: 'teal' }, { x: '-1.5', label: 'walking', c: 'teal' }],
      dots: [{ x: '-sqrt(9.8*R)', y: '0', label: 'weightless', c: 'yellow' }],
      read: [{ label: 'Spin', f: 'sqrt(9.8/R)*60/(2*PI)', unit: 'turns/min', d: 1 }, { label: 'Walk with the spin', f: 'pow(sqrt(9.8*R)+1.5,2)/R', unit: 'm/s²', d: 1 }, { label: 'against', f: 'pow(sqrt(9.8*R)-1.5,2)/R', unit: 'm/s²', d: 1 }] },
    steps: [
      { say: 'A space station 100 metres in radius spins three times a minute, so the floor pushes on you with 9.8 metres per second squared while you stand still. The graph shows how heavy you feel when you move along the floor.', note: 'R = 100 m, 3.0 turns/min: 9.8 m/s² standing still' },
      { say: 'Predict: if you walk at 1.5 metres per second in the direction of spin, do you feel heavier or lighter?', note: 'Predict: walk with the spin → heavier or lighter?' },
      { say: 'Heavier: 10.8 instead of 9.8, and 8.9 walking the other way. Seen from outside, walking with the spin carries you round faster, so the floor must push harder to keep you on the circle.', note: 'With the spin 10.8, against 8.9 m/s²' },
      { say: 'The dashed line is the Coriolis term, 2 omega v, on its own. At walking speeds it is almost the whole change. The curve only bends away at speeds near the rim speed, where the extra v squared over R term matters.', note: 'Coriolis 2ωv gives nearly all of it at walking pace' },
      { say: 'Now the surprise, at the yellow dot. Run against the spin at 31 metres per second, the speed of the floor, and you weigh nothing. Seen from outside you are standing still in space, while the floor slides under you.', note: 'v = −ωR = −31 m/s: weightless, at rest in the inertial frame' },
      { do: [{ set: { 'Station radius': 20 } }], wait: 1, say: 'Shrink the station to a radius of 20 metres. It must spin at 6.7 turns a minute, and walking now changes your weight from 7.8 to 12.0, a 20 percent effect. Big, slow stations feel much more like the Earth.', note: 'R = 20 m, 6.7 turns/min: 7.8 to 12.0 m/s², ±20%' }
    ] }
];
