(window.PB_DEMO = window.PB_DEMO || {})['oly-collisions'] = [
  { after: 1, sim: 'collide', title: 'Which energy can a collision lose?', steps: [
    { do: [{ set: { 'Mass A': 2, 'Mass B': 2, 'Speed A': 4, 'Speed B': 0 } }, { choose: 'st' }], say: 'Two 2 kilogram carts: A moves at 4 metres per second, B is at rest. This time they will stick together.', note: '2 kg at 4 m/s → 2 kg at rest, sticky' },
    { say: 'Predict: what fraction of the kinetic energy turns into heat?', note: 'Predict the fraction of KE lost' },
    { do: [{ press: 'Go' }], wait: 2, say: 'Exactly half. Momentum is 8 before and after, but the kinetic energy drops from 16 joules to 8.', note: 'p: 8 → 8 kg m/s. KE: 16 → 8 J' },
    { say: 'Why half? The centre of mass moves at 2 metres per second, and no internal force can change that. So one half M V squared, one half times 4 times 4, which is 8 joules, is locked in. Only the energy seen from the centre of mass can be lost.', note: '½MV² = ½ × 4 × 2² = 8 J is locked in; ½μv²_rel = 8 J can go' },
    { do: [{ set: { 'Speed B': -4 } }], say: 'Now send them at each other at 4 metres per second each. The total momentum is zero, so the centre of mass is at rest.', note: 'Head-on: 4 and −4 m/s, total p = 0' },
    { do: [{ press: 'Go' }], wait: 2, say: 'All 32 joules disappear. When the lab is the centre of mass frame, every joule is available. That is why particle physicists collide two beams head on instead of firing one at a fixed target.', note: 'KE 32 → 0 J: in the CM frame all of it is available' },
    { do: [{ set: { 'Mass A': 5, 'Mass B': 1, 'Speed B': 0 } }], say: 'Last, a heavy 5 kilogram cart hits a light one at rest. Predict how much of its energy can go.', note: '5 kg at 4 m/s → 1 kg at rest' },
    { do: [{ press: 'Go' }], wait: 2, say: 'Very little: 40 joules before, 33.3 after. The reduced mass is only five sixths of a kilogram, so one half mu v squared is just 6.7 joules.', note: 'KE 40 → 33.3 J: lost ½ × (5/6) × 4² = 6.7 J' }
  ] },
  { after: 2, sim: 'collide', title: 'Every 1D collision from one rule', steps: [
    { do: [{ set: { 'Mass A': 1, 'Mass B': 3, 'Speed A': 6, 'Speed B': 0 } }, { choose: 'el' }], say: 'A 1 kilogram cart at 6 metres per second will hit a 3 kilogram cart at rest, elastically. Let us predict the result before pressing go.', note: '1 kg at 6 m/s → 3 kg at rest, elastic' },
    { say: 'First the centre of mass velocity: the total momentum, 6, divided by the total mass, 4, which is 1.5 metres per second.', note: 'V = 6/4 = 1.5 m/s' },
    { say: 'In that frame A comes in at 4.5 and B at minus 1.5. An elastic collision just reverses both. Adding 1.5 back, A should leave at minus 3 and B at plus 3.', note: 'v = 2V − u: A → 3 − 6 = −3, B → 3 − 0 = 3 m/s' },
    { do: [{ press: 'Go' }], wait: 2, say: 'And there it is: A bounces back at 3 metres per second and B moves off at 3. No simultaneous equations needed.', note: 'A: −3 m/s, B: 3 m/s ✓' },
    { do: [{ set: { 'Mass A': 5, 'Mass B': 1 } }], say: 'Now swap the masses: a heavy 5 kilogram cart hits a light one. Predict the light cart speed.', note: '5 kg at 6 m/s → 1 kg at rest. Predict B' },
    { do: [{ press: 'Go' }], wait: 2, say: 'The centre of mass moves at 5, so B leaves at twice 5 minus 0, which is 10 metres per second, and A carries on at 4. A light ball hit by a heavy bat leaves at up to twice the bat speed.', note: 'V = 5: B → 2 × 5 − 0 = 10 m/s, A → 10 − 6 = 4 m/s' },
    { do: [{ choose: 'st' }, { press: 'Go' }], wait: 2, say: 'Make it sticky, e equals zero, and both carts end at the centre of mass speed, 5 metres per second. For any e in between, the reversal is scaled by e: each body ends at 1 plus e times V, minus e u.', note: 'e = 0: both at V = 5 m/s. In general v = (1 + e)V − eu' }
  ] },
  { after: 4, sim: 'plot', title: 'Why rockets burn their fuel fast', spec: {
      x: [0, 300], y: [0, 7000], xl: 'time after lift-off (s)', yl: 'upward speed (m/s)',
      params: [{ n: 'b', label: 'Burn time', min: 30, max: 270, step: 10, v: 150, unit: 's' }],
      curves: [{ f: 'x<=b ? 3000*log(1/(1-0.9*x/b)) - 9.8*x : 3000*log(10) - 9.8*x', c: 'blue', label: 'v = u ln(m₀/m) − gt' }],
      area: 0, ghost: true,
      marks: [{ y: '3000*log(10)', label: 'no gravity: u ln 10', c: 'yellow' }, { x: 'b', label: 'burnout', c: 'teal' }],
      read: [{ label: 'Thrust ÷ weight at lift-off', f: '3000*0.9/(b*9.8)', d: 2 }, { label: 'Speed at burnout', f: '3000*log(10)-9.8*b', unit: 'm/s', d: 0 }] },
    steps: [
      { say: 'A rocket that is 90 percent fuel, so its mass falls to a tenth, with exhaust leaving at 3 kilometres per second. It burns for 150 seconds, straight up.', note: 'm₀/m = 10, u = 3000 m/s, burn time 150 s' },
      { say: 'Without gravity it would end at 3 times the natural log of 10, 6.9 kilometres per second, the yellow line. The curve bends upwards because the same thrust pushes less and less mass.', note: 'No gravity: u ln 10 = 6908 m/s' },
      { say: 'But gravity takes 9.8 metres per second off for every second of burning, so at burnout it is going only 5438 metres per second.', note: 'Burnout: 6908 − 9.8 × 150 = 5438 m/s' },
      { say: 'Predict: if it burns the same fuel three times faster, in 50 seconds, will it be faster or slower at burnout?', note: 'Predict: burn time 50 s → burnout speed?' },
      { do: [{ set: { 'Burn time': 50 } }], say: 'Faster: 6418 metres per second. Gravity only had 50 seconds to take its toll, 490 metres per second instead of 1470.', note: 'Burnout 6908 − 490 = 6418 m/s' },
      { say: 'After burnout both lines lie on the same straight line, losing 9.8 every second. But the quick burner was ahead the whole time, and the shaded area under its curve is the height it has climbed.', note: 'After burnout v = u ln 10 − gt for both; area = height' },
      { do: [{ set: { 'Burn time': 270 } }], say: 'Burn too slowly and the thrust only just beats the weight, 1.02 times at lift-off. The rocket hovers, spending fuel to hold itself up, and reaches only 4262 metres per second.', note: 'Thrust/weight 1.02: burnout only 4262 m/s' },
      { say: 'Real launchers lift off at about 1.3 times their weight: a compromise between gravity losses, the mass of big engines and air drag low down.', note: 'Real rockets: thrust/weight ≈ 1.3 at lift-off' }
    ] }
];
