(window.PB_DEMO = window.PB_DEMO || {})['gcse-series-parallel'] = [
  { after: 0, sim: 'circuit', title: 'Series: one current, shared voltage', steps: [
    { do: [{ choose: 's' }, { set: { 'Battery': 3, 'R₁': 10, 'R₂': 20 } }], say: 'Two 1.5 volt cells in series make 3 volts, driving current through a 10 ohm and a 20 ohm resistor in series.', note: '3 V, 10 Ω and 20 Ω in series' },
    { say: 'There is one path, so the ammeter\'s 0.1 amps flows through both. The p.d.s are 1 volt and 2 volts: the bigger resistor takes the bigger share, and they add up to the 3 volts of the cells.', note: '0.100 A everywhere · 1.00 V + 2.00 V = 3 V' },
    { say: 'Suppose the 10 ohm resistor is swapped for a 20 ohm one. What happens to the current through the other resistor? Predict.', note: 'Predict: R₁ becomes 20 Ω' },
    { do: [{ set: { 'R₁': 20 } }], wait: 1, say: 'It falls, to 0.075 amps. More resistance anywhere in a series loop means less current everywhere, which is why adding a lamp to a series string makes every lamp dimmer.', note: 'R = 40 Ω → 0.0750 A through both' },
    { say: 'And the two equal resistors now share the 3 volts equally, 1.5 volts each.', note: 'Equal resistors: 1.50 V each' }
  ] },
  { after: 1, sim: 'circuit', title: 'Parallel: the current splits', steps: [
    { do: [{ choose: 'p' }, { set: { 'Battery': 6, 'R₁': 12, 'R₂': 12 } }], say: 'Two identical 12 ohm lamps in parallel on a 6 volt battery.', note: '6 V across two 12 Ω lamps in parallel' },
    { say: 'Each has the full 6 volts across it, so each carries 6 divided by 12, which is 0.5 amps, and glows at full brightness.', note: '6.00 V each → 0.500 A each' },
    { say: 'At the junction the current splits. The ammeter in the main line reads 1 amp: 0.5 plus 0.5. Charge cannot pile up, so what flows into a junction must flow out.', note: '1.00 A in = 0.500 A + 0.500 A out' },
    { say: 'If I lower one branch to 4 ohms, will the other lamp get dimmer? Predict.', note: 'Predict: R₂ falls to 4 Ω' },
    { do: [{ set: { 'R₂': 4 } }], wait: 1, say: 'No. The 12 ohm branch still has 6 volts and still carries 0.5 amps. The new branch takes 1.5 amps, so the battery now supplies 2 amps and runs down sooner.', note: 'Branch 1 unchanged: 0.500 A · branch 2: 1.50 A · total 2.00 A' },
    { say: 'The total resistance is 6 volts divided by 2 amps, just 3 ohms, smaller than either branch, because the charge now has two routes.', note: 'R = 6 ÷ 2 = 3.00 Ω: less than either branch' }
  ] },
  { after: 2, sim: 'circuit', title: 'A potential divider that senses heat', steps: [
    { do: [{ choose: 's' }, { set: { 'Battery': 12, 'R₁': 4, 'R₂': 8 } }], say: 'A potential divider on 12 volts. R1 is a fixed 4 ohm resistor, and R2 plays the part of a thermistor: 8 ohms while it is cold.', note: '12 V across a fixed 4 Ω and a thermistor, 8 Ω when cold' },
    { say: 'The voltage is shared in the ratio of the resistances, 4 to 8. So the thermistor takes two thirds of 12, which is 8 volts, and the fixed resistor takes 4.', note: 'V(thermistor) = 12 × 8 ÷ (4 + 8) = 8.00 V' },
    { say: 'When the room warms up, the thermistor\'s resistance falls. What happens to the voltage across it? Predict.', note: 'Predict: the thermistor warms, R₂ falls to 2 Ω' },
    { do: [{ set: { 'R₂': 2 } }], wait: 1, say: 'Its share falls to 4 volts, and the fixed resistor\'s rises to 8. The current went up, to 2 amps, but the thermistor is now the smaller part of the pair, so it gets the smaller part of the 12 volts.', note: 'Hot: V(thermistor) = 12 × 2 ÷ 6 = 4.00 V' },
    { say: 'That change, from 8 volts down to 4, is the signal a simple thermostat uses to switch a heater on or off. Take the output across the fixed resistor instead, and it rises as the room warms.', note: 'The output voltage tracks the temperature' }
  ] }
];
