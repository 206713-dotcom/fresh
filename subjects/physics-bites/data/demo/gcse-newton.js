(window.PB_DEMO = window.PB_DEMO || {})['gcse-newton'] = [
  { after: 0, sim: 'forces', title: 'Take the force away: does it stop?', steps: [
      { say: 'This trolley runs with no friction and no air resistance, so the only horizontal force on it is the push.', note: 'No friction, no air resistance: only the push' },
      { say: 'Predict: once it is moving, if I take the push away completely, will it slow down and stop, or keep going?', note: 'Predict: push removed while moving?' },
      { do: [{ press: 'Reset' }], say: 'Here it goes, with a 10 newton push. The speed climbs.', note: 'Push 10 N: speed rises' },
      { do: [{ set: { 'Push force': 0 }, secs: 0 }], wait: 2, say: 'Now the push is gone. Look at the speed graph: it goes flat. The trolley keeps moving at the speed it had.', note: 'Push = 0 → speed stays constant' },
      { say: 'With no resultant force, the velocity does not change. Nothing is pushing it forward any more, but nothing is slowing it down either.', note: 'Zero resultant force → constant velocity' },
      { say: 'Moving things do not need a force to keep going; they need one to speed up, slow down or turn. A real car stops when the engine is off only because friction and air resistance act on it.', note: 'Force changes motion; it is not needed to keep it' }
    ] },
  { after: 3, sim: 'collide', title: 'Momentum before and after a collision', steps: [
      { say: 'Trolley A, 2 kilograms, moves at 4 metres per second towards trolley B, also 2 kilograms, at rest. The total momentum is 2 times 4: 8 kilogram metres per second.', note: 'p = mv = 2 × 4 = 8 kg m/s in total' },
      { say: 'Predict: after a bouncy collision, how will the two trolleys move?', note: 'Predict: bouncy collision, equal masses' },
      { do: [{ press: 'Go' }], wait: 3, say: 'A stops dead, and B moves off at 4 metres per second. A has handed all its momentum to B.', note: 'A stops, B leaves at 4 m/s' },
      { say: 'Look at the momentum bars: 8 before, 8 after. During the collision each trolley pushed the other with an equal and opposite force for the same time, so whatever A lost, B gained.', note: 'Momentum: 8 before = 8 after' },
      { do: [{ choose: 'st' }, { press: 'Go' }], wait: 3, say: 'Now make them sticky. They join and move off together at 2 metres per second: 4 kilograms times 2 is still 8.', note: 'Stuck together: 4 kg × 2 m/s = 8 kg m/s' },
      { say: 'But the kinetic energy bars tell a different story: 16 joules before, only 8 after. Momentum is conserved; kinetic energy is not, because half of it became heat and sound in the crunch.', note: 'KE: 16 J → 8 J. Momentum kept, KE not' },
      { do: [{ set: { 'Mass A': 1, 'Mass B': 2, 'Speed B': -1 }, secs: 0 }], say: 'Now a 1 kilogram trolley at 4 metres per second meets a 2 kilogram trolley coming the other way at 1 metre per second. B’s momentum counts as negative, so the total is 4 minus 2, which is 2.', note: 'Total: 1 × 4 + 2 × (−1) = 2 kg m/s' },
      { do: [{ press: 'Go' }], wait: 3, say: 'They stick and move off together at about 0.7 metres per second, in A’s direction: 2 divided by 3 kilograms.', note: 'v = 2 ÷ 3 ≈ 0.67 m/s, in A’s direction' }
    ] },
  { after: 4, sim: 'plot', title: 'Why a cushion saves your phone', spec: {
      x: [0, 0.1], y: [0, 600], xl: 'time to stop Δt (s)', yl: 'average force F (N)',
      params: [{ n: 'p', label: 'Momentum lost', min: 0.5, max: 2, step: 0.5, v: 1, unit: 'kg m/s' }],
      curves: [{ f: 'p/x', c: 'blue', label: 'F = Δp ÷ Δt' }],
      dots: [{ x: '0.002', y: 'p/0.002', label: 'hard tiles' }, { x: '0.05', y: 'p/0.05', label: 'cushion' }],
      read: [{ label: 'Force on tiles (0.002 s)', f: 'p/0.002', unit: 'N', d: 0 }, { label: 'on a cushion (0.05 s)', f: 'p/0.05', unit: 'N', d: 0 }],
      trace: 0, ghost: true, xn: 'Δt', xu: 's', yn: 'F', yu: 'N' },
    steps: [
      { say: 'A 0.2 kilogram phone hits the floor at 5 metres per second and stops, so it loses 1 kilogram metre per second of momentum. The curve shows the average force on it against the time it takes to stop.', note: 'Δp = 0.2 × 5 = 1.0 kg m/s' },
      { say: 'On hard tiles it stops in about 2 thousandths of a second. The dot at the far left shows the force: 500 newtons, enough to crack the screen.', note: 'Tiles: F = 1.0 ÷ 0.002 = 500 N' },
      { say: 'Predict: what happens to the force if a cushion makes the stop 25 times longer?', note: 'Predict: stop 25 times longer?' },
      { say: '25 times smaller: just 20 newtons, at 0.05 seconds. The momentum lost is the same either way; spreading the change over more time means less force at each moment.', note: 'Cushion: F = 1.0 ÷ 0.05 = 20 N' },
      { say: 'Crumple zones, airbags, helmets and bending your knees as you land all work like this: they make the stop longer, so the force is smaller.', note: 'Longer stopping time → smaller force' },
      { do: [{ set: { 'Momentum': 2 } }], say: 'Drop the phone from higher, so it lands at 10 metres per second. It loses twice the momentum, so every force on the curve doubles: 40 newtons even on the cushion.', note: 'Δp = 2.0 kg m/s → cushion force 40 N' }
    ] }
];
