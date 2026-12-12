(window.PB_DEMO = window.PB_DEMO || {})['al-projectile'] = [
  { after: 0, sim: 'plot', title: 'The two parts of the velocity during a flight', spec: {
      x: [0, 4], y: [-20, 25], xl: 'time t (s)', yl: 'velocity (m/s)',
      params: [{ n: 'v', label: 'Launch speed', min: 10, max: 25, step: 1, v: 20, unit: 'm/s' },
               { n: 'th', label: 'Launch angle', min: 15, max: 75, step: 5, v: 45, unit: '°' }],
      curves: [{ f: 'v*cos(th*PI/180)', c: 'blue', label: 'horizontal vₓ' },
               { f: 'v*sin(th*PI/180) - 9.8*x', c: 'orange', label: 'vertical vᵧ' },
               { f: 'sqrt(pow(v*cos(th*PI/180), 2) + pow(v*sin(th*PI/180) - 9.8*x, 2))', c: 'green', label: 'speed' }],
      marks: [{ x: 'v*sin(th*PI/180)/9.8', label: 'top' }, { x: '2*v*sin(th*PI/180)/9.8', label: 'lands', c: 'red' }],
      read: [{ label: 'vₓ', f: 'v*cos(th*PI/180)', unit: 'm/s', d: 1 }, { label: 'Top at', f: 'v*sin(th*PI/180)/9.8', unit: 's', d: 2 }, { label: 'Lands at', f: '2*v*sin(th*PI/180)/9.8', unit: 's', d: 2 }] },
    steps: [
      { say: 'A ball is launched at 20 metres per second, 45 degrees above the horizontal. The graph splits its velocity into two parts, for the whole flight.', note: '20 m/s at 45°: the velocity in two parts' },
      { say: 'The blue line, the horizontal part, is flat at 14.1 metres per second. Nothing pushes the ball sideways, so nothing changes it.', note: 'Horizontal: vₓ = 20 cos 45° = 14.1 m/s, constant' },
      { say: 'The orange line, the vertical part, starts at 14.1 upwards and falls in a straight line, losing 9.8 metres per second every second. Gravity changes only this part.', note: 'Vertical: starts at 14.1 m/s, falls by 9.8 m/s each second' },
      { say: 'It crosses zero at the top of the flight, after 1.44 seconds. The ball lands at twice that time, 2.89 seconds, moving down at 14.1 metres per second.', note: 'vᵧ = 0 at the top (1.44 s); lands at 2.89 s' },
      { say: 'Now the green line, the actual speed. It dips, but never reaches zero. Its lowest value, at the top, is just the horizontal part, 14.1 metres per second.', note: 'Slowest at the top, but not zero: speed = vₓ = 14.1 m/s' },
      { do: [{ set: { 'Launch angle': 60 } }], say: 'Launch more steeply, at 60 degrees, with the same speed. The blue line drops to 10 metres per second. The orange line starts higher, so the ball rises for longer, but its slope is exactly the same: gravity does not care how the ball was thrown.', note: '60°: vₓ = 10.0 m/s; vᵧ starts higher, same slope −g' }
    ] },
  { after: 2, sim: 'projectile', title: 'Same range at 30° and 60°', steps: [
    { do: [{ set: { 'Angle': 30 } }], say: 'Launch at 20 metres per second, 30 degrees above the horizontal.', note: '20 m/s at 30°' },
    { do: [{ press: 'Launch' }], wait: 1, say: 'A low, fast, flat path.', note: 'Launch at 30°' },
    { say: 'It lands 35.3 metres away after 2.04 seconds, and reaches only 5.1 metres high.', note: '30°: range 35.3 m, height 5.1 m, time 2.04 s' },
    { do: [{ set: { 'Angle': 60 } }], say: 'Before the next throw, predict: at 60 degrees, with the same speed, will it land closer, further, or in the same place?', note: 'Predict: 60°, same speed' },
    { do: [{ press: 'Launch' }], wait: 3, say: 'It goes three times as high, 15.3 metres, and stays up for 3.53 seconds, yet it lands at 35.3 metres, exactly where the last throw did.', note: '60°: height 15.3 m, time 3.53 s, range 35.3 m again' },
    { say: 'Why? The range is the horizontal speed times the time in the air. At 60 degrees the horizontal speed is lower, 10 metres per second instead of 17.3, but the time is longer by exactly the same factor.', note: 'R = vₓT: 17.3 × 2.04 = 10.0 × 3.53 = 35.3 m' },
    { do: [{ set: { 'Angle': 45 } }], say: 'In the formula, the range goes as sine of twice the angle, and sine of 60 degrees equals sine of 120 degrees. Halfway between, at 45 degrees, twice the angle is 90.', note: 'R = v² sin 2θ / g, and sin 60° = sin 120°' },
    { do: [{ press: 'Launch' }], wait: 3, say: 'There sine reaches its largest value, 1, and the range is the greatest possible at this speed: 20 squared over 9.8, which is 40.8 metres.', note: '45°: R = v²/g = 400 ÷ 9.8 = 40.8 m, the maximum' }
  ] },
  { after: 4, sim: 'plot', title: 'The best angle from a height is less than 45°', spec: {
      x: [0, 90], y: [0, 90], xl: 'launch angle θ (degrees)', yl: 'range R (m)',
      params: [{ n: 'v', label: 'Launch speed', min: 10, max: 25, step: 1, v: 20, unit: 'm/s' },
               { n: 'h', label: 'Launch height', min: 0, max: 30, step: 5, v: 0, unit: 'm' }],
      curves: [{ f: 'v*cos(x*PI/180)/9.8*(v*sin(x*PI/180) + sqrt(pow(v*sin(x*PI/180), 2) + 2*9.8*h))', c: 'blue', label: 'range' }],
      ghost: true,
      marks: [{ x: 'atan(v/sqrt(v*v + 2*9.8*h))*180/PI', label: 'best angle' }],
      read: [{ label: 'Best angle', f: 'atan(v/sqrt(v*v + 2*9.8*h))*180/PI', unit: '°', d: 1 }, { label: 'Maximum range', f: 'v/9.8*sqrt(v*v + 2*9.8*h)', unit: 'm', d: 1 }] },
    steps: [
      { say: 'This curve is the range against launch angle for a ball thrown at 20 metres per second from ground level. It peaks at 45 degrees, at 40.8 metres, and it is symmetric: 30 and 60 degrees give the same range.', note: 'From the ground: best at 45°, 40.8 m, symmetric' },
      { say: 'Now raise the launch point above the ground. Before it moves, predict: will the best angle go up, go down, or stay at 45 degrees?', note: 'Predict: launching from a height' },
      { do: [{ set: { 'Launch height': 10 } }], say: 'From 10 metres up, the whole curve rises, and the peak moves to the left, to 39.3 degrees, with a range of 49.8 metres.', note: 'h = 10 m: best angle 39.3°, maximum range 49.8 m' },
      { say: 'Why lower? After passing the launch height the ball still has 10 metres to fall, which gives it extra time in the air anyway. It no longer needs to climb high to stay up, so it pays to put more of the speed into going forwards.', note: 'Extra fall time → trade height for horizontal speed' },
      { do: [{ set: { 'Launch height': 20 } }], say: 'From 20 metres the best angle is 35.4 degrees and the range 57.4 metres. The curve is no longer symmetric: the low angles have gained much more than the high ones.', note: 'h = 20 m: best angle 35.4°, range 57.4 m, lopsided' },
      { do: [{ set: { 'Launch speed': 25 } }], say: 'Throw faster, at 25 metres per second, and the best angle moves back up, to 38.1 degrees. For a fast throw, the extra height matters less. A shot-putter, releasing about 2 metres up, uses roughly 37 to 40 degrees.', note: 'v = 25 m/s: best angle 38.1°, range 81.4 m' }
    ] }
];
