(window.PB_EX = window.PB_EX || {})['al-temperature'] = { sec: [
  { ex: [
    'A metal spoon and a wooden table left in a 20 °C room are at the same temperature, even though the spoon feels colder: metal conducts energy away from your warm hand faster, so touch measures heat flow, not temperature.',
    'A clinical thermometer has to stay under the tongue for a minute or so, because it reads nothing useful until it has stopped exchanging energy with your body.',
    'A thermometer should also be small compared with what it measures: a large cold thermometer pushed into a few drops of warm water would cool the water and read a temperature that was never there.'
  ] },
  { ex: [
    'A rise from 20 °C to 40 °C is not a doubling of temperature: in kelvin it is 293 K to 313 K, an increase of only about 7%.',
    'For a temperature change you never add 273, because a change of 15 °C is exactly a change of 15 K.',
    'A thermocouple and a liquid-in-glass thermometer can both read 0 °C in melting ice and 100 °C in steam, yet show slightly different values in warm water, because each property changes with temperature in its own non-linear way.'
  ], leg: [
    { s: '<i>T</i>', m: 'the thermodynamic temperature', u: 'K', us: 'kelvin' },
    { s: 'θ', m: 'the temperature on the Celsius scale', u: '°C', us: 'degrees Celsius' }
  ] },
  { ex: [
    'The same 10 kJ warms 1 kg of water by only 2.4 K, but warms 1 kg of copper, with c = 385 J kg⁻¹ K⁻¹, by about 26 K.',
    'In a typical experiment, a 50 W heater runs for 300 s in a 1.0 kg aluminium block and the temperature rises by 16.0 K, giving c = 15 000 ÷ 16.0 = 940 J kg⁻¹ K⁻¹, a little above the accepted 900 because some energy escaped.',
    'Δθ can be read in kelvin or in degrees Celsius, since the two scales have steps of the same size.'
  ], leg: [
    { s: '<i>E</i>', m: 'the energy supplied', u: 'J', us: 'joules' },
    { s: '<i>m</i>', m: 'the mass being heated', u: 'kg', us: 'kilograms' },
    { s: '<i>c</i>', m: 'the specific heat capacity of the material', u: 'J kg⁻¹ K⁻¹', us: 'joules per kilogram per kelvin' },
    { s: 'Δθ', m: 'the change in temperature', u: 'K', us: 'kelvin' }
  ] },
  { ex: [
    'Steam burns are far worse than boiling-water burns: 10 g of steam condensing on skin and cooling to 37 °C gives out about 25 kJ, while 10 g of boiling water cooling to 37 °C gives out only about 2.6 kJ.',
    'A 2.0 kW kettle that has reached 100 °C needs another 565 s, almost ten minutes, to boil away 0.50 kg of water.',
    'E = mL contains no temperature change at all, so do not multiply by Δθ: the temperature sits still for the whole change of state.'
  ], leg: [
    { s: '<i>E</i>', m: 'the energy needed for the change of state', u: 'J', us: 'joules' },
    { s: '<i>m</i>', m: 'the mass changing state', u: 'kg', us: 'kilograms' },
    { s: '<i>L</i>', m: 'the specific latent heat of fusion or vaporisation', u: 'J/kg', us: 'joules per kilogram' }
  ] },
  { ex: [
    'Heat 0.50 kg of ice from −20 °C with a 500 W heater: warming the ice takes 42 s, melting it takes 334 s, warming the water to 100 °C takes 420 s, and boiling it all away takes 2260 s.',
    'The slope for ice is twice as steep as the slope for water, because ice’s specific heat capacity, 2100 J kg⁻¹ K⁻¹, is half of water’s.',
    'The boiling plateau is almost seven times as long as the melting plateau, which shows directly that vaporisation needs about seven times as much energy per kilogram.'
  ] }
] };
