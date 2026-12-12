(window.PB_DEMO = window.PB_DEMO || {})['al-resistivity'] = [
  { after: 1, sim: 'plot', title: 'R = ρL/A: length and thickness', spec: {
      x: [0, 2], y: [0, 50], xl: 'length of wire L (m)', yl: 'resistance R (Ω)',
      params: [{ n: 'd', label: 'Diameter', min: 0.2, max: 1, step: 0.05, v: 0.5, unit: 'mm' },
               { n: 'L', label: 'Length', min: 0.1, max: 2, step: 0.1, v: 1, unit: 'm' }],
      curves: [{ f: '1.1e-6*x/(PI*pow(d*1e-3/2, 2))', c: 'blue', label: 'nichrome: R = ρL/A' }],
      ghost: true,
      marks: [{ x: 'L' }],
      dots: [{ x: 'L', y: '1.1e-6*L/(PI*pow(d*1e-3/2, 2))' }],
      read: [{ label: 'Area A', f: 'PI*pow(d/2, 2)', unit: 'mm²', d: 3 }, { label: 'Resistance', f: '1.1e-6*L/(PI*pow(d*1e-3/2, 2))', unit: 'Ω', d: 1 }] },
    steps: [
      { say: 'This is a nichrome wire 0.5 millimetres in diameter. Nichrome has a resistivity of 1.1 times ten to the minus 6 ohm metres, and 1 metre of this wire has a resistance of 5.6 ohms.', note: 'Nichrome, d = 0.50 mm, L = 1.0 m: R = 5.6 Ω' },
      { do: [{ set: { 'Length': 2 } }], say: 'Double the length and the resistance doubles, to 11.2 ohms. Two metres of wire is just two one-metre wires in series, and resistances in series add.', note: 'L = 2.0 m: R = 11.2 Ω (R ∝ L)' },
      { say: 'Predict: if the diameter is halved, what happens to the resistance?', note: 'Predict: halve the diameter' },
      { do: [{ set: { 'Diameter': 0.25 } }], say: 'It goes up four times, to 44.8 ohms. Halving the diameter quarters the cross-sectional area, from 0.196 to 0.049 square millimetres, and a thick wire is like several thin wires side by side in parallel.', note: 'd = 0.25 mm: A ÷ 4, so R = 44.8 Ω' },
      { say: 'The resistance depends on the shape of the wire; the resistivity does not. That is why tables list resistivity: it belongs to nichrome itself, at a given temperature.', note: 'R depends on shape; ρ is a property of the material' },
      { say: 'To measure the resistivity, plot R against L: the gradient is rho over A. Measure the diameter at several places with a micrometer, because it is squared in the area, so its uncertainty counts twice.', note: 'Gradient of R against L = ρ/A; measure d carefully' }
    ] },
  { after: 2, sim: 'plot', title: 'Three I–V characteristics', spec: {
      x: [-2, 6], y: [-0.4, 0.8], xl: 'potential difference V (V)', yl: 'current I (A)',
      params: [{ n: 'V', label: 'Voltage', min: 0.5, max: 6, step: 0.5, v: 1, unit: 'V' }],
      curves: [{ f: 'x/10', c: 'blue', label: 'resistor, 10 Ω' },
               { f: 'x < 0 ? -0.2*pow(-x, 0.6) : 0.2*pow(x, 0.6)', c: 'orange', label: 'filament lamp' },
               { f: 'x < 0 ? 0 : min(0.85, 1e-8*(exp(x/0.035) - 1))', c: 'green', label: 'diode' }],
      marks: [{ x: 'V' }],
      dots: [{ x: 'V', y: 'V/10', c: 'blue' }, { x: 'V', y: '0.2*pow(V, 0.6)', c: 'orange' }],
      read: [{ label: 'Lamp current', f: '0.2*pow(V, 0.6)', unit: 'A', d: 3 }, { label: 'Lamp resistance V/I', f: 'V/(0.2*pow(V, 0.6))', unit: 'Ω', d: 1 }] },
    steps: [
      { say: 'Three graphs of current against voltage. The blue straight line through the origin is a 10 ohm resistor at constant temperature: double the voltage and the current doubles. It is ohmic.', note: 'Resistor: a straight line through the origin, ohmic' },
      { say: 'The orange curve is a filament lamp. At 1 volt it takes 0.2 amps, so its resistance, V divided by I, is 5 ohms.', note: 'Lamp at 1 V: I = 0.200 A, R = V/I = 5.0 Ω' },
      { say: 'Predict: at 6 volts, will the lamp\'s resistance still be 5 ohms?', note: 'Predict: the lamp at 6 V' },
      { do: [{ set: { 'Voltage': 6 } }], say: 'No: 0.586 amps, so 10.2 ohms, about twice as much. The curve flattens because the filament gets hotter. Its ions vibrate more and scatter the drifting electrons more often.', note: '6 V: I = 0.586 A, R = 10.2 Ω: hotter → more resistance' },
      { say: 'Careful: resistance is V divided by I at that point, not one over the gradient of the curve. Here the curve is much flatter than the line from the origin, which would give the wrong answer.', note: 'R = V/I at the point, not 1/gradient' },
      { say: 'The lamp\'s curve is the same shape in reverse: turning the voltage round reverses the current but changes nothing else.', note: 'Lamp: the same either way round' },
      { say: 'The green curve is a diode. In reverse it passes almost nothing. Forwards, it passes almost nothing until about 0.6 volts, and then the current shoots up. It lets current through one way only.', note: 'Diode: nothing in reverse; conducts above about 0.6 V' }
    ] },
  { after: 4, sim: 'plot', title: 'Heating a metal and a thermistor', spec: {
      x: [0, 100], y: [0, 160], xl: 'temperature (°C)', yl: 'resistance, as % of its value at 0 °C',
      params: [{ n: 'T', label: 'Temperature', min: 0, max: 100, step: 5, v: 20, unit: '°C' }],
      curves: [{ f: '100*(1 + 0.004*x)', c: 'blue', label: 'copper wire' }, { f: '100*exp(3500*(1/(x + 273) - 1/273))', c: 'orange', label: 'NTC thermistor' }],
      marks: [{ x: 'T' }],
      dots: [{ x: 'T', y: '100*(1 + 0.004*T)', c: 'blue' }, { x: 'T', y: '100*exp(3500*(1/(T + 273) - 1/273))', c: 'orange' }],
      read: [{ label: 'Copper', f: '100*(1 + 0.004*T)', unit: '%', d: 0 }, { label: 'Thermistor', f: '100*exp(3500*(1/(T + 273) - 1/273))', unit: '%', d: 1 }] },
    steps: [
      { say: 'Two components are heated from 0 to 100 degrees Celsius, and each resistance is shown as a percentage of its value at 0 degrees. Blue is a copper wire, orange an NTC thermistor.', note: 'Resistance as % of its value at 0 °C' },
      { say: 'The copper wire\'s resistance rises slowly and steadily, by about 0.4 percent per kelvin. A metal has a fixed number of free electrons; heating only makes the ions vibrate more and scatter the electrons more often.', note: 'Copper: +0.4% per K. Same carriers, more scattering' },
      { say: 'Predict: the thermistor is made of a semiconductor. Will its resistance go the same way?', note: 'Predict: the thermistor' },
      { do: [{ set: { 'Temperature': 80 }, secs: 2 }], wait: 1, say: 'The opposite way, and far more strongly. From 20 to 80 degrees the copper went from 108 to 132 percent, but the thermistor fell from 41.7 percent to 5.5 percent.', note: '20 → 80 °C: copper 108% → 132%; thermistor 41.7% → 5.5%' },
      { say: 'In a semiconductor, heating frees many more charge carriers. That huge rise in n swamps the extra scattering, so the resistance falls. A light-dependent resistor works the same way, with light freeing the carriers.', note: 'Semiconductor: heat frees carriers → n rises → R falls' },
      { say: 'Such a large, steep change is what makes a thermistor a sensitive temperature sensor, especially at lower temperatures, where its curve is steepest.', note: 'Steep curve → a sensitive temperature sensor' }
    ] }
];
