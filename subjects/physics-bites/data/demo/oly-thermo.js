(window.PB_DEMO = window.PB_DEMO || {})['oly-thermo'] = [
  { after: 3, sim: 'plot', title: 'Why the adiabat is steeper than the isotherm', spec: {
      x: [0, 1.1], y: [0, 1200], xl: 'volume V (litres)', yl: 'pressure p (kPa)',
      params: [{ n: 'r', label: 'Compression ratio', min: 1, max: 20, step: 1, v: 1 },
               { n: 'g', label: 'Heat capacity ratio γ', min: 1.1, max: 1.7, step: 0.01, v: 1.4 }],
      curves: [
        { f: '100/x', c: 'orange', label: 'isotherm, pV = constant (300 K)' },
        { f: '100*pow(1/x, g)', c: 'blue', label: 'adiabat, pV^γ = constant' }],
      ghost: true,
      dots: [{ x: '1', y: '100', c: 'yellow' }, { x: '1/r', y: '100*r', c: 'orange' }, { x: '1/r', y: '100*pow(r,g)', label: 'fast squeeze', c: 'blue' }],
      read: [{ label: 'Slow squeeze', f: '100*r', unit: 'kPa', d: 0 }, { label: 'Fast squeeze', f: '100*pow(r,g)', unit: 'kPa', d: 0 }, { label: 'Temperature after it', f: '300*pow(r,g-1)', unit: 'K', d: 0 }] },
    steps: [
      { say: 'Air at 1 litre, 100 kilopascals and 300 kelvin, at the yellow dot. Orange is the isotherm, a slow squeeze where heat leaks away and the temperature stays put. Blue is the adiabat, a squeeze too fast for any heat to escape.', note: 'Start: 1 L, 100 kPa, 300 K. Air, γ = 1.4' },
      { say: 'Predict: squeeze the air quickly to a quarter of its volume. Will the pressure be four times bigger, or more?', note: 'Predict: V ÷ 4 quickly → p × 4, or more?' },
      { do: [{ set: { 'Compression ratio': 4 } }], say: 'Slowly, the pressure would be 400 kilopascals. Quickly, it is 696, and the temperature has risen to 522 kelvin.', note: 'Isothermal 400 kPa; adiabatic 696 kPa at 522 K' },
      { say: 'All the work you do on the gas stays in it as internal energy, so it gets hotter, and hotter gas pushes harder on top of being squeezed. The area under each curve is the work needed, so the fast squeeze costs more work.', note: 'Q = 0: W_on = ΔU → T rises → p rises faster than 1/V' },
      { do: [{ set: { 'Compression ratio': 20 } }], say: 'A diesel engine squeezes air by a factor of about 20, off the top of this graph. Adiabatically that heats it to 994 kelvin, hot enough to set the fuel alight with no spark.', note: 'Ratio 20: T = 300 × 20^0.4 = 994 K. Diesel ignition' },
      { do: [{ set: { 'Compression ratio': 4, 'Heat capacity ratio': 1.67 } }], say: 'Back to a factor of 4, but now a monatomic gas such as helium, with gamma 1.67. It heats to 759 kelvin: with only three ways to hold energy, each joule of work raises the temperature more, so the adiabat is steeper still.', note: 'γ = 5/3 (f = 3): 759 K. Fewer ways to store energy → hotter' },
      { do: [{ set: { 'Heat capacity ratio': 1.1 } }], say: 'A gas of big, floppy molecules, with many ways to store energy, has gamma close to 1. Its temperature hardly rises, to 345 kelvin, and its adiabat almost lies on the isotherm.', note: 'γ = 1.1 (f = 20): only 345 K, adiabat ≈ isotherm' }
    ] },
  { after: 5, sim: 'plot', title: 'The Carnot limit and what real engines get', spec: {
      x: [300, 2000], y: [0, 100], xl: 'hot temperature T_h (K)', yl: 'efficiency (%)',
      params: [{ n: 'Th', label: 'Hot temperature T_h', min: 400, max: 2000, step: 10, v: 840, unit: 'K' },
               { n: 'Tc', label: 'Cold temperature T_c', min: 250, max: 350, step: 10, v: 300, unit: 'K' }],
      curves: [
        { f: '100*(1-Tc/x)', c: 'blue', label: 'Carnot limit 1 − T_c/T_h' },
        { f: '100*(1-sqrt(Tc/x))', c: 'orange', dash: true, label: 'at maximum power 1 − √(T_c/T_h)' }],
      ghost: true,
      dots: [{ x: '840', y: '40', label: 'real coal power station', c: 'yellow' }, { x: 'Th', y: '100*(1-Tc/Th)', c: 'blue' }, { x: 'Th', y: '100*(1-sqrt(Tc/Th))', c: 'orange' }],
      read: [{ label: 'Carnot', f: '100*(1-Tc/Th)', unit: '%', d: 0 }, { label: 'At maximum power', f: '100*(1-sqrt(Tc/Th))', unit: '%', d: 0 }] },
    steps: [
      { say: 'The blue curve is the best possible efficiency of a heat engine against the temperature of its hot side, with the cold side at 300 kelvin. It is zero when the two are equal: no temperature difference, no work.', note: 'η_C = 1 − T_c/T_h, T_c = 300 K' },
      { say: 'A coal power station heats its steam to about 840 kelvin. Carnot allows 64 percent, yet real stations manage about 40 percent, the yellow dot. Is that just bad engineering?', note: 'T_h = 840 K: Carnot 64%, real stations ≈ 40%' },
      { say: 'Mostly not. A Carnot engine takes in heat across no temperature difference, which takes forever, so it gives no power. The dashed curve is an ideal engine run for maximum power: 1 minus the square root of the temperature ratio. At 840 kelvin it gives 40 percent, right on the real stations.', note: 'Max power (Curzon–Ahlborn): 1 − √(300/840) = 40%' },
      { say: 'Predict: if we nearly double the hot temperature, to 1600 kelvin, will the Carnot limit nearly double too?', note: 'Predict: T_h = 1600 K → efficiency × 2?' },
      { do: [{ set: { 'Hot temperature': 1600 } }], say: 'No: it rises only from 64 to 81 percent. What matters is the ratio of the temperatures, and each extra 100 kelvin changes that ratio less. Gas turbines run this hot, and the dashed curve, 57 percent, is close to the best of them.', note: 'T_h = 1600 K: Carnot 81%, max power 57%: diminishing returns' },
      { do: [{ set: { 'Hot temperature': 840, 'Cold temperature': 250 } }], say: 'The cold side counts too. Back at 840 kelvin, if the cold side were 50 kelvin colder, the limit would rise from 64 to 70 percent. That is why power stations are built beside cold rivers and seas.', note: 'T_c = 250 K: Carnot 70%, max power 45%' }
    ] },
  { after: 6, sim: 'plot', title: 'Mixing warm and cold water makes entropy', spec: {
      x: [280, 380], y: [-500, 600], xl: 'starting temperature of the warm water T₁ (K)', yl: 'entropy change (J/K)',
      params: [{ n: 'T', label: 'Warm water T₁', min: 300, max: 380, step: 5, v: 360, unit: 'K' }],
      curves: [
        { f: '4200*log((x+300)/2/x)', c: 'orange', label: '1 kg starting at T₁' },
        { f: '4200*log((x+300)/600)', c: 'green', label: '1 kg starting at 300 K' },
        { f: '42000*log(pow((x+300)/2,2)/(300*x))', c: 'blue', label: 'total, drawn 10 times taller' }],
      dots: [{ x: 'T', y: '4200*log((T+300)/2/T)', c: 'orange' }, { x: 'T', y: '4200*log((T+300)/600)', c: 'green' }, { x: 'T', y: '42000*log(pow((T+300)/2,2)/(300*T))', label: 'total × 10', c: 'blue' }],
      read: [{ label: 'Final', f: '(T+300)/2', unit: 'K', d: 0 }, { label: 'ΔS warm', f: '4200*log((T+300)/2/T)', unit: 'J/K', d: 0 }, { label: 'ΔS cold', f: '4200*log((T+300)/600)', unit: 'J/K', d: 0 }, { label: 'Total', f: '4200*log(pow((T+300)/2,2)/(300*T))', unit: 'J/K', d: 1 }] },
    steps: [
      { say: 'Mix 1 kilogram of water at 360 kelvin with 1 kilogram at 300 kelvin, and they end at 330. Orange is the entropy change of the warm water, green of the cold water, and blue the total, drawn ten times taller, against the warm water’s starting temperature.', note: '1 kg at 360 K + 1 kg at 300 K → 330 K' },
      { say: 'Exactly 126 kilojoules of heat flows from warm to cold. Predict: do the two entropy changes cancel?', note: 'Q = 4200 × 30 = 126 kJ. Predict: does ΔS cancel?' },
      { say: 'No. The warm water loses 365 joules per kelvin, but the cold water gains 400. Entropy is heat divided by the temperature at which it moves, so the same heat counts for more where it is colder.', note: 'ΔS warm −365, ΔS cold +400 J/K: same Q, smaller T' },
      { say: 'So the total rises by 34.9 joules per kelvin. The blue curve is above zero for every starting temperature, touching zero only when both start at 300 kelvin. Heat never flows from cold to hot on its own.', note: 'Total +34.9 J/K, and ≥ 0 for every T₁' },
      { do: [{ set: { 'Warm water': 310 } }], say: 'Make the difference six times smaller, 10 kelvin. The total drops to 1.1, about thirty times smaller: the entropy made grows as the square of the temperature difference.', note: 'T₁ = 310 K: total 1.1 J/K. ΔS_total ∝ (ΔT)²' },
      { say: 'That is the key to reversibility. Heat that crosses a tiny temperature difference makes almost no entropy, and that is how a Carnot engine takes in heat. The price is that tiny differences move heat very slowly, so the most efficient engine gives no power.', note: 'Small ΔT → reversible but slow: Carnot’s isotherms' }
    ] }
];
