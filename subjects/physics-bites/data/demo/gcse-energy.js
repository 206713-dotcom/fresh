(window.PB_DEMO = window.PB_DEMO || {})['gcse-energy'] = [
  { after: 3, sim: 'plot', title: 'Double the speed, four times the energy', spec: {
      x: [0, 12], y: [0, 5000], xl: 'speed v (m/s)', yl: 'kinetic energy Ek (J)',
      params: [{ n: 'm', label: 'Mass', min: 10, max: 100, step: 5, v: 70, unit: 'kg' }],
      curves: [{ f: '0.5*m*x*x', c: 'orange', label: 'Ek = ½mv²' }],
      dots: [{ x: '5', y: '0.5*m*25', label: '5 m/s' }, { x: '10', y: '0.5*m*100', label: '10 m/s' }],
      read: [{ label: 'Ek at 5 m/s', f: '0.5*m*25', unit: 'J', d: 0 }, { label: 'at 10 m/s', f: '0.5*m*100', unit: 'J', d: 0 }],
      trace: 0, ghost: true, xn: 'v', xu: 'm/s', yn: 'Ek', yu: 'J' },
    steps: [
      { say: 'This curve shows the kinetic energy of a 70 kilogram sprinter against his speed.', note: 'Sprinter: m = 70 kg' },
      { say: 'At 10 metres per second he has 3500 joules: a half, times 70, times 10 squared, which is 100.', note: 'Ek = ½ × 70 × 10² = 3500 J' },
      { say: 'Predict: at half that speed, 5 metres per second, does he have half the energy?', note: 'Predict: half the speed → half the energy?' },
      { say: 'No, only a quarter: 875 joules, because 5 squared is 25, a quarter of 100. The curve is not a straight line; it bends upwards because the speed is squared.', note: 'Ek = ½ × 70 × 5² = 875 J: a quarter' },
      { say: 'Turn it round: double the speed and the energy goes up four times. That is why a crash at 60 kilometres per hour is so much worse than one at 30, and why braking distances grow so fast with speed.', note: '2 × speed → 4 × kinetic energy' },
      { do: [{ set: { 'Mass': 35 } }], say: 'Halve the mass instead, and the energy at every speed only halves: the mass is not squared. At 10 metres per second, 1750 joules.', note: 'm = 35 kg → Ek at 10 m/s = 1750 J' }
    ] },
  { after: 4, sim: 'ramp', title: 'Potential energy becomes kinetic energy', steps: [
      { say: 'A 1 kilogram ball is held 3 metres up a smooth track. Its gravitational potential energy is 1 times 9.8 times 3: 29.4 joules, the blue bar.', note: 'Ep = mgh = 1 × 9.8 × 3 = 29.4 J' },
      { say: 'Predict: how fast will it be going at the bottom?', note: 'Predict: speed at the bottom?' },
      { do: [{ press: 'Release' }], wait: 2, say: 'As it rolls down, the blue bar shrinks and the orange kinetic energy bar grows by exactly the same amount. The dashed total stays at 29.4 joules.', note: 'Ep falls, Ek rises, total stays 29.4 J' },
      { say: 'At the bottom all 29.4 joules are kinetic. A half times 1 times v squared equals 29.4, so v is the square root of 58.8: 7.7 metres per second, as the readout shows.', note: '½ × 1 × v² = 29.4 → v = √58.8 = 7.7 m/s' },
      { say: 'Then it climbs back to the same 3 metres on the other side, because no energy has left the ball.', note: 'Back up to the same height: nothing lost' },
      { do: [{ set: { 'Release height': 1.5 } }], say: 'Now start it from half the height, 1.5 metres: half the potential energy, 14.7 joules. Predict: will it reach half the speed?', note: 'h = 1.5 m → Ep = 14.7 J. Half the speed?' },
      { do: [{ press: 'Release' }], wait: 2, say: 'No: 5.4 metres per second, not 3.8. Half the energy means half of v squared, so the speed only falls by the square root of 2.', note: 'v = √(2 × 9.8 × 1.5) = 5.4 m/s' },
      { say: 'And the mass cancels: a heavy ball and a light ball reach the same speed, because m is on both sides of m g h equals a half m v squared.', note: 'mgh = ½mv² → v = √(2gh): no m' }
    ] },
  { after: 5, sim: 'ramp', title: 'Friction: where does the energy go?', steps: [
      { do: [{ choose: 'on' }, { press: 'Release' }], wait: 3, say: 'Now switch friction on and release the ball from 3 metres again.', note: 'Friction on · h = 3 m · total 29.4 J' },
      { say: 'This time a purple bar appears: thermal energy. Each time the ball rolls, friction heats the ball and the track a little.', note: 'Purple bar: the thermal store grows' },
      { say: 'Each swing reaches a lower height than the last, because less energy is left in the potential and kinetic stores.', note: 'Lower swings: less Ep + Ek left' },
      { say: 'Look at the dashed line across the bars: the total is still 29.4 joules. Energy is not destroyed; it moves into the thermal store, where it is spread out and useless.', note: 'Total still 29.4 J: conserved' },
      { say: 'Watch the speed at the bottom in the readout. Each pass it is lower than the 7.7 metres per second we had without friction, because some of the energy is already thermal.', note: 'Speed at the bottom < 7.7 m/s, and falling' },
      { wait: 2, say: 'When the ball finally settles at the bottom, all 29.4 joules will be in the thermal store of the ball, the track and the air.', note: 'In the end: all 29.4 J thermal' }
    ] }
];
