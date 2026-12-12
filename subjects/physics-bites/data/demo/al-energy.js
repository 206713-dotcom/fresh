(window.PB_DEMO = window.PB_DEMO || {})['al-energy'] = [
  { after: 1, sim: 'ramp', title: 'mgh becomes ½mv²', steps: [
    { say: 'A 1 kilogram ball is held 3 metres up the track. Its gravitational potential energy is m g h: 1 times 9.8 times 3, which is 29.4 joules.', note: 'GPE = mgh = 1 × 9.8 × 3 = 29.4 J' },
    { do: [{ press: 'Release' }], wait: 2, say: 'Let it go. Watch the bars: the blue potential energy shrinks exactly as the orange kinetic energy grows.', note: 'GPE → KE; the total stays 29.4 J' },
    { say: 'At the bottom all 29.4 joules are kinetic. Setting one half m v squared equal to 29.4 gives a speed of 7.7 metres per second, as the readout says.', note: '½mv² = 29.4 J → v = √(2gh) = 7.7 m/s' },
    { say: 'Predict: if it is released from 5 metres instead, will the speed at the bottom be five thirds as big, about 12.8 metres per second?', note: 'Predict: release from 5 m' },
    { do: [{ press: 'Reset' }, { set: { 'Release height': 5 } }], say: 'From 5 metres the ball starts with 49 joules.', note: 'h = 5 m: GPE = 49.0 J' },
    { do: [{ press: 'Release' }], wait: 2, say: 'The speed at the bottom is 9.9 metres per second, not 12.8. The kinetic energy grows in proportion to the height, but the speed only grows with its square root.', note: 'v = √(2 × 9.8 × 5) = 9.9 m/s: v ∝ √h' },
    { say: 'Notice that the mass cancels: m g h equals one half m v squared, so v is the square root of 2 g h. Without friction, a heavy ball and a light ball reach the bottom at the same speed.', note: 'Mass cancels: v = √(2gh) for any mass' }
  ] },
  { after: 2, sim: 'ramp', title: 'Energy is conserved, but some is dissipated', steps: [
    { do: [{ choose: 'on' }], say: 'Now friction is switched on, and the ball is released from 3 metres again.', note: 'Friction on, h = 3 m' },
    { do: [{ press: 'Release' }], wait: 3, say: 'A third bar appears, in purple: thermal energy. Friction does work against the motion, heating the ball and the track.', note: 'Purple: thermal energy, from work done against friction' },
    { say: 'Look at the dashed line across the tops: the total. Potential, kinetic and thermal energy always add up to 29.4 joules. Energy is not lost, only moved into a store we cannot use.', note: 'GPE + KE + thermal = 29.4 J, always' },
    { wait: 3, say: 'Each swing, the ball rises less high, because energy that has spread out as heat never comes back as height.', note: 'Each swing is lower: thermal energy does not return as height' },
    { say: 'If the kinetic energy at the bottom is the useful output, the efficiency is that kinetic energy divided by the 29.4 joules put in. With friction, it is always less than 100 percent, and it falls with every swing.', note: 'Efficiency = useful output ÷ total input < 100%' },
    { say: 'Left long enough, the ball settles at the bottom with all 29.4 joules spread out as thermal energy in the ball, the track and the air.', note: 'In the end: all 29.4 J is thermal' }
  ] },
  { after: 4, sim: 'plot', title: 'P = Fv: the power a car needs', spec: {
      x: [0, 60], y: [0, 200], xl: 'steady speed v (m/s)', yl: 'power needed (kW)',
      params: [{ n: 'v', label: 'Speed', min: 0, max: 60, step: 5, v: 30, unit: 'm/s' },
               { n: 's', label: 'Slope', min: 0, max: 6, step: 1, v: 0, unit: '°' }],
      curves: [{ f: '(300 + 0.4*x*x + 1200*9.81*sin(s*PI/180))*x/1000', c: 'blue', label: 'P = Fv' }],
      ghost: true,
      marks: [{ x: 'v' }],
      dots: [{ x: 'v', y: '(300 + 0.4*v*v + 1200*9.81*sin(s*PI/180))*v/1000' }],
      read: [{ label: 'Driving force F', f: '300 + 0.4*v*v + 1200*9.81*sin(s*PI/180)', unit: 'N', d: 0 }, { label: 'Power P = Fv', f: '(300 + 0.4*v*v + 1200*9.81*sin(s*PI/180))*v/1000', unit: 'kW', d: 1 }] },
    steps: [
      { say: 'A 1200 kilogram car drives at a steady speed on a level road. The resistance to its motion is 300 newtons from the tyres, plus air resistance that grows with the square of the speed.', note: 'Resistance = 300 N + 0.4v² N' },
      { say: 'At a steady 30 metres per second, the engine must push with 660 newtons to balance it. That force moves 30 metres every second, so the power is 660 times 30: 19.8 kilowatts.', note: 'v = 30 m/s: F = 660 N, P = Fv = 19.8 kW' },
      { say: 'Predict: how much power is needed at twice the speed, 60 metres per second?', note: 'Predict: double the speed' },
      { do: [{ set: { 'Speed': 60 } }], say: '104.4 kilowatts, more than five times as much. The force moves twice as far each second, and the force itself has grown to 1740 newtons, because the air resistance has quadrupled.', note: 'v = 60 m/s: F = 1740 N, P = 104.4 kW, over 5 ×' },
      { do: [{ set: { 'Speed': 30, 'Slope': 4 } }], say: 'Now drive up a 4 degree slope at 30 metres per second. The engine must also supply the component of the weight down the slope, m g sine theta, which is 821 newtons.', note: 'Slope 4°: extra force mg sin θ = 821 N' },
      { say: 'The driving force is now 1481 newtons and the power 44.4 kilowatts, more than double the level road. The extra power goes into gravitational potential energy as the car climbs.', note: 'F = 1481 N, P = 44.4 kW: the extra goes into GPE' }
    ] }
];
