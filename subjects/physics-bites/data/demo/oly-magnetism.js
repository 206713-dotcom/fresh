(function () {
  // A proton released from rest in crossed fields: E (kV/m) up the page, B (mT) out of the screen.
  // Cycloid x = A(θ − sin θ), y = A(1 − cos θ), with A = mE/(qB²) in mm = 10441 E/B², θ = ωt (ω = qB/m), drawn slowed down.
  const A = '(10441*Ef/(B*B))';
  const TH = `((2*PI*t*B/250) % (2*PI*max(1, floor(200/(2*PI*${A})))))`;
  const PATH = `(() => { const A = ${A}, X = x/A; let lo = 2*PI*floor(X/(2*PI)), hi = lo + 2*PI; for (let i = 0; i < 40; i++) { const m = (lo + hi)/2; if (m - sin(m) < X) lo = m; else hi = m; } return A*(1 - cos(lo)); })()`;
  (window.PB_DEMO = window.PB_DEMO || {})['oly-magnetism'] = [
    { after: 1, sim: 'plot', title: 'A proton in crossed fields drifts sideways', spec: {
        x: [0, 200], y: [0, 50], xl: 'distance across the fields x (mm)', yl: 'height along E, y (mm)',
        params: [{ n: 'Ef', label: 'Electric field E', min: 5, max: 20, step: 5, v: 10, unit: 'kV/m' },
                 { n: 'B', label: 'Magnetic field B', min: 50, max: 200, step: 10, v: 100, unit: 'mT' }],
        curves: [{ f: PATH, c: 'blue', label: 'path of the proton' }],
        dots: [{ x: `${A}*(${TH} - sin(${TH}))`, y: `${A}*(1 - cos(${TH}))`, label: 'proton', c: 'yellow' }],
        read: [{ label: 'Drift speed E/B', f: '1000*Ef/B', unit: 'km/s', d: 0 }, { label: 'Arch height 2mE/qB²', f: `2*${A}`, unit: 'mm', d: 1 }],
        time: true, ghost: true },
      steps: [
        { say: 'A proton starts at rest. The electric field, 10 kilovolts per metre, points up the page, and the magnetic field, 100 millitesla, points out of the screen. The motion is slowed down enormously.', note: 'E = 10 kV/m up, B = 100 mT out of the screen, start at rest' },
        { say: 'It does not simply go up. The electric field starts it upwards, but as it gains speed the magnetic force turns it sideways, then back down against the electric field.', note: 'qE starts it, qv × B turns it' },
        { say: 'Watch the dot: it races over the top of each arch and stops dead at each cusp, back at its starting height. Why does it stop there? The magnetic force does no work, so its kinetic energy is just q E times its height, and at height zero it must be at rest.', note: '½mv² = qEy: v = 0 whenever y = 0' },
        { say: 'On average it drifts across at E over B, 100 kilometres per second, at right angles to both fields. In a frame moving at that speed the electric field disappears, and the proton just goes round in a circle while that frame carries it along.', note: 'Drift v = E/B = 100 km/s; in that frame, pure circling' },
        { say: 'Before I double the electric field, predict what happens to the arches.', note: 'Predict: E × 2' },
        { do: [{ set: { 'Electric field': 20 }, secs: 2 }], wait: 2, say: 'They are twice as tall and twice as long, and the drift is twice as fast, 200 kilometres per second. The circle in the drifting frame has speed E over B, so its radius grows with E.', note: 'Arch height 20.9 → 41.8 mm, drift 200 km/s' },
        { do: [{ set: { 'Electric field': 10, 'Magnetic field': 200 }, secs: 2 }], wait: 2, say: 'Now double the magnetic field instead. The drift halves to 50 kilometres per second, and the circling is twice as fast, so the arches shrink 4 times, to 5.2 millimetres.', note: 'B × 2: drift ÷ 2, ω × 2 → arches ÷ 4 (5.2 mm)' },
        { say: 'And a surprise: an electron would drift the same way, at the same speed. Flip the charge and both the push and the turning flip, so E cross B does not depend on charge or mass. That is why a plasma drifts as a whole.', note: 'v<sub>drift</sub> = E × B/B²: same for every charge and mass' }
      ] },
    { after: 4, sim: 'plot', title: 'A rod on rails reaches a terminal speed', spec: {
        x: [0, 5], y: [0, 10], xl: 'time t (s)', yl: 'speed of the rod v (m/s)',
        params: [{ n: 'B', label: 'Field B', min: 0.2, max: 1, step: 0.1, v: 0.5, unit: 'T' },
                 { n: 'R', label: 'Resistance R', min: 0.5, max: 3, step: 0.5, v: 1, unit: 'Ω' }],
        curves: [{ f: '0.981*R/(B*B)*(1 - exp(-x/(0.2*R/(B*B))))', c: 'blue', label: 'with the field' },
                 { f: '4.905*x', c: 'orange', dash: true, label: 'no field: v = g sin θ t' }],
        marks: [{ y: '0.981*R/(B*B)', label: 'terminal speed', c: 'yellow' }],
        read: [{ label: 'Terminal speed', f: '0.981*R/(B*B)', unit: 'm/s', d: 2 }, { label: 'Time constant mR/B²l²', f: '0.2*R/(B*B)', unit: 's', d: 2 },
               { label: 'Heating at terminal speed', f: '0.24525*0.981*R/(B*B)', unit: 'W', d: 2 }],
        trace: 0, xn: 't', xu: 's', yn: 'v', yu: 'm/s', ghost: true },
      steps: [
        { say: 'A 50 gram rod slides down rails sloping at 30 degrees, 0.5 metres apart and joined by a 1 ohm resistor, with a field of 0.5 tesla at right angles to the rails. The dashed line is how it would speed up with no field.', note: 'm = 50 g, l = 0.5 m, θ = 30°, R = 1 Ω, B = 0.5 T' },
        { say: 'At first the blue line follows the dashed one. At zero speed there is no EMF, no current and so no braking.', note: 'v = 0 → ℰ = 0 → no braking force' },
        { say: 'As it speeds up, the EMF B l v grows, the current grows, and the braking force, B squared l squared v over R, grows with it, until it balances the pull down the slope. The speed levels off at 3.92 metres per second.', note: 'Braking B²l²v/R = mg sin θ at v<sub>t</sub> = 3.92 m/s' },
        { say: 'A drag proportional to speed is the same maths as a ball falling through syrup, so the approach is exponential, with time constant m R over B squared l squared, here 0.8 seconds.', note: 'Like viscous drag: τ = mR/B²l² = 0.80 s' },
        { say: 'At the terminal speed gravity does work at 0.96 watts, and the resistor turns exactly 0.96 watts into heat. The rod gains no more kinetic energy, so every joule goes to the resistor.', note: 'mg sin θ · v<sub>t</sub> = I²R = 0.96 W' },
        { say: 'Predict: if I double the resistance to 2 ohms, will the rod end up faster or slower?', note: 'Predict: R = 2 Ω' },
        { do: [{ set: { 'Resistance': 2 }, secs: 2 }], say: 'Faster, twice as fast, at 7.85 metres per second. A bigger resistance means a smaller current at each speed, so the brake is weaker and the rod must go faster before it balances gravity.', note: 'R × 2 → v<sub>t</sub> × 2 = 7.85 m/s' },
        { do: [{ set: { 'Resistance': 1, 'Field': 1 }, secs: 2 }], say: 'Doubling the field instead is much stronger: the EMF doubles, and the force on that current doubles again, so the terminal speed drops 4 times, to 0.98 metres per second.', note: 'B × 2 → v<sub>t</sub> ÷ 4 = 0.98 m/s' }
      ] }
  ];
})();
