(window.PB_DEMO = window.PB_DEMO || {})['al-momentum'] = [
  { after: 0, sim: 'collide', title: 'Momentum passed from one cart to another', steps: [
    { say: 'Cart A, 2 kilograms, moves at 4 metres per second towards cart B, also 2 kilograms, at rest. The collision is elastic, like two springy bumpers.', note: 'A: 2 kg at 4 m/s → B: 2 kg at rest; elastic' },
    { say: 'Before the collision the total momentum is 2 times 4, which is 8 kilogram metres per second. Predict what each cart does afterwards.', note: 'Momentum before = 2 × 4 = 8.0 kg m/s. Predict!' },
    { do: [{ press: 'Go' }], wait: 3, say: 'A stops dead, and B moves off at 4 metres per second. All the momentum has passed from A to B, and the total is still 8.', note: 'A stops, B leaves at 4 m/s: momentum still 8.0' },
    { do: [{ press: 'Reset' }, { set: { 'Mass A': 4, 'Mass B': 1 } }], say: 'Now a heavy cart, 4 kilograms, hits a light one of 1 kilogram. The momentum before is 4 times 4, which is 16.', note: 'A: 4 kg at 4 m/s, B: 1 kg at rest. p = 16.0' },
    { do: [{ press: 'Go' }], wait: 3, say: 'A slows to 2.4 metres per second and B shoots off at 6.4. Check: 4 times 2.4 is 9.6, plus 1 times 6.4, makes 16 again.', note: 'After: 4 × 2.4 + 1 × 6.4 = 9.6 + 6.4 = 16.0' },
    { say: 'Why must it work out? During the collision, A pushes B and B pushes A back, with equal and opposite forces, for exactly the same time. So A loses exactly the momentum that B gains: 6.4 kilogram metres per second each.', note: 'Third law: equal, opposite forces for the same time → equal, opposite Δp' }
  ] },
  { after: 1, sim: 'collide', title: 'Sticky collisions lose kinetic energy', steps: [
    { do: [{ choose: 'st' }], say: 'The same two 2 kilogram carts, with A moving at 4 metres per second, but this time they stick together.', note: 'Sticky: A (2 kg, 4 m/s) hits B (2 kg, at rest)' },
    { say: 'Predict the speed afterwards. The momentum must stay 8, but now it is shared by 4 kilograms moving together.', note: 'Predict: 8 kg m/s shared by 4 kg' },
    { do: [{ press: 'Go' }], wait: 3, say: 'They move off together at 2 metres per second: 4 kilograms times 2 is 8. Momentum is conserved.', note: 'Together: 4 kg × 2.0 m/s = 8.0 kg m/s' },
    { say: 'But look at the orange kinetic energy bars. Before, 16 joules. After, only 8. Half of the kinetic energy has gone, into heating, sound and squashing the coupling.', note: 'KE: 16.0 J → 8.0 J, half lost' },
    { say: 'Why does momentum survive when kinetic energy does not? The forces in the collision come in equal and opposite pairs, so their effects on the total momentum always cancel. Nothing like that protects kinetic energy: the work done squashing the coupling does not come back as motion.', note: 'Momentum: forces cancel in pairs. KE: can become heat' },
    { do: [{ choose: 'el' }], say: 'Compare an elastic collision between the same carts.', note: 'Now the same carts, elastic' },
    { do: [{ press: 'Go' }], wait: 3, say: 'Momentum is 8 afterwards, as always, and this time the kinetic energy stays at 16 joules too. Sticking together loses the largest share of kinetic energy that momentum conservation allows.', note: 'Elastic: p = 8.0 and KE = 16.0 J are both kept' }
  ] },
  { after: 2, sim: 'collide', title: 'Speed of approach equals speed of separation', steps: [
    { do: [{ set: { 'Mass B': 3, 'Speed B': -2 } }], say: 'Now a head-on collision. A, 2 kilograms, moves right at 4 metres per second; B, 3 kilograms, moves left at 2 metres per second.', note: 'A: 2 kg at +4 m/s; B: 3 kg at −2 m/s; elastic' },
    { say: 'They close the gap at 4 plus 2, which is 6 metres per second. That is the relative speed of approach.', note: 'Speed of approach = 4 − (−2) = 6 m/s' },
    { say: 'Predict: in an elastic collision, how fast will they move apart afterwards?', note: 'Predict: the speed of separation' },
    { do: [{ press: 'Go' }], wait: 3, say: 'A bounces back at 3.2 metres per second and B moves right at 2.8. They separate at 2.8 plus 3.2, which is 6 metres per second, the same as they approached.', note: 'After: A −3.2 m/s, B +2.8 m/s → separating at 6.0 m/s' },
    { say: 'This is true for every head-on elastic collision. It comes from combining conservation of momentum with conservation of kinetic energy, and it avoids having to solve with the squares of the speeds.', note: 'Elastic: u₁ − u₂ = v₂ − v₁' },
    { say: 'Check the bars: the momentum is 2 before and after, since 8 minus 6 is 2, and the kinetic energy is 22 joules before and after.', note: 'p: 8 − 6 = 2.0 kg m/s both times; KE 22.0 J both times' }
  ] }
];
