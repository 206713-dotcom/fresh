(window.PB_DEMO = window.PB_DEMO || {})['al-dc-circuits'] = [
  { after: 1, sim: 'plot', title: 'Lost volts: V = E − Ir', spec: {
      x: [0, 5], y: [0, 10], xl: 'current I (A)', yl: 'terminal p.d. V (V)',
      params: [{ n: 'r', label: 'Internal resistance r', min: 0.5, max: 3, step: 0.5, v: 2, unit: 'Ω' },
               { n: 'R', label: 'Load resistance R', min: 0.5, max: 20, step: 0.5, v: 4, unit: 'Ω' }],
      curves: [{ f: '9 - r*x', c: 'blue', label: 'V = E − Ir' }],
      ghost: true,
      marks: [{ y: '9', label: 'e.m.f. E = 9 V', c: 'green' }],
      dots: [{ x: '9/(R + r)', y: '9 - r*9/(R + r)' }],
      read: [{ label: 'Current', f: '9/(R + r)', unit: 'A', d: 2 }, { label: 'Terminal p.d.', f: '9 - r*9/(R + r)', unit: 'V', d: 2 }, { label: 'Lost volts Ir', f: 'r*9/(R + r)', unit: 'V', d: 2 }] },
    steps: [
      { say: 'A battery with an e.m.f. of 9 volts and an internal resistance of 2 ohms drives a current through a 4 ohm load. The current is 9 volts divided by 6 ohms in total, which is 1.5 amps.', note: 'E = 9 V, r = 2 Ω, R = 4 Ω: I = 9 ÷ 6 = 1.50 A' },
      { say: 'Each coulomb gets 9 joules from the battery\'s chemistry, but loses 1.5 times 2, which is 3 joules, inside the battery itself. So the terminal p.d. is only 6 volts. Those 3 volts are the lost volts.', note: 'Lost volts Ir = 3.00 V → terminal p.d. 6.00 V' },
      { say: 'Predict: if the load resistance is made smaller, so that the current rises, what happens to the terminal p.d.?', note: 'Predict: a smaller load resistance' },
      { do: [{ set: { 'Load resistance': 1 } }], say: 'It falls, to 3 volts at 3 amps. More current means more energy lost inside the battery every second, so the dot slides down the line.', note: 'R = 1 Ω: I = 3.00 A, V = 3.00 V' },
      { say: 'The line meets the voltage axis at the e.m.f. and its gradient is minus r. So from measured pairs of V and I, the intercept gives E and the gradient gives the internal resistance.', note: 'Intercept = E, gradient = −r' },
      { do: [{ set: { 'Load resistance': 20 } }], say: 'With a large load and a small current, V is nearly the whole e.m.f., 8.18 volts. That is why a high resistance voltmeter across a battery reads close to its e.m.f.', note: 'R = 20 Ω: I = 0.41 A, V = 8.18 V, close to E' },
      { do: [{ set: { 'Internal resistance': 0.5 } }], say: 'A battery with a smaller internal resistance has a flatter line: here the terminal p.d. is 8.78 volts, and it barely sags even when a large current is drawn.', note: 'r = 0.5 Ω: a flatter line, V = 8.78 V' }
    ] },
  { after: 2, sim: 'circuit', title: 'Kirchhoff\'s two laws', steps: [
    { say: 'In series, a 6 volt battery drives current through a 10 ohm and a 20 ohm resistor. The potential differences, in green, are 2 volts and 4 volts.', note: 'Series: 2.00 V across 10 Ω, 4.00 V across 20 Ω' },
    { say: 'Kirchhoff\'s second law: round any loop, the e.m.f.s add up to the sum of the p.d.s. 2 plus 4 is 6. Every coulomb that goes round gives away exactly the energy the battery gave it.', note: 'Loop: 6 V = 2.00 V + 4.00 V (energy conserved)' },
    { do: [{ choose: 'p' }], wait: 1, say: 'Now the same two resistors are connected in parallel.', note: 'Parallel' },
    { say: 'Each branch now has the full 6 volts across it. The 10 ohm branch takes 0.6 amps, and the 20 ohm branch 0.3 amps.', note: '6 V across each: 0.600 A and 0.300 A' },
    { say: 'Predict the reading on the ammeter in the main wire.', note: 'Predict: the main current' },
    { say: '0.9 amps: 0.6 plus 0.3. Kirchhoff\'s first law: charge is never created or lost, so whatever flows into a junction must flow out.', note: 'Junction: 0.900 A = 0.600 A + 0.300 A (charge conserved)' },
    { say: 'So the total resistance is 6 divided by 0.9, which is 6.67 ohms: less than either resistor on its own. A second branch gives the charge another path, so the pair conducts better than one alone.', note: 'R = 6 ÷ 0.900 = 6.67 Ω, less than 10 Ω' }
  ] },
  { after: 4, sim: 'plot', title: 'Maximum power when R = r', spec: {
      x: [0, 20], y: [0, 12], xl: 'load resistance R (Ω)', yl: 'power in the load P (W)',
      params: [{ n: 'r', label: 'Internal resistance r', min: 1, max: 5, step: 1, v: 2, unit: 'Ω' },
               { n: 'R', label: 'Load R', min: 0.5, max: 20, step: 0.5, v: 8, unit: 'Ω' }],
      curves: [{ f: '81*x/pow(x + r, 2)', c: 'blue', label: 'P = E²R / (R + r)²' }],
      ghost: true,
      marks: [{ x: 'r', label: 'R = r', c: 'green' }],
      dots: [{ x: 'R', y: '81*R/pow(R + r, 2)' }],
      read: [{ label: 'Power in load', f: '81*R/pow(R + r, 2)', unit: 'W', d: 2 }, { label: 'Efficiency R/(R + r)', f: '100*R/(R + r)', unit: '%', d: 0 }] },
    steps: [
      { say: 'A 9 volt source with 2 ohms of internal resistance powers a load. The curve shows the power delivered to the load for every load resistance.', note: 'E = 9 V, r = 2 Ω: power in the load against R' },
      { say: 'With an 8 ohm load it receives 6.48 watts, and the efficiency is 80 percent: 8 of the 10 ohms in the circuit are outside the source.', note: 'R = 8 Ω: P = 6.48 W, efficiency 80%' },
      { say: 'Predict: what load resistance gets the most power out of this source?', note: 'Predict: the best load' },
      { do: [{ set: { 'Load R': 2 } }], say: 'The peak is at 2 ohms, exactly equal to the internal resistance, with about 10.1 watts.', note: 'R = r = 2 Ω: maximum power, about 10.1 W' },
      { say: 'Why a peak? A large load takes only a small current. A tiny load takes a large current, but has little voltage across it, because most of the e.m.f. is lost inside. The best compromise is R equal to r.', note: 'Too big: little current. Too small: little voltage' },
      { say: 'But look at the efficiency: only 50 percent. At maximum power the source wastes as much as it delivers. Power stations and batteries are made with r much smaller than the load, to be efficient rather than matched.', note: 'At maximum power the efficiency is only 50%' },
      { do: [{ set: { 'Load R': 0.5 } }], say: 'At half an ohm the load gets 6.48 watts again, the same as with 8 ohms, but now the efficiency is just 20 percent: most of the power heats the source.', note: 'R = 0.5 Ω: P = 6.48 W again, efficiency 20%' }
    ] }
];
