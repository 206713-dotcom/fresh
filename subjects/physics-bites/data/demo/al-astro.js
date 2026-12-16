(window.PB_DEMO = window.PB_DEMO || {})['al-astro'] = [
  { after: 1, sim: 'plot', title: 'The inverse square law, and a standard candle', spec: {
      x: [0, 6], y: [0, 3000], xl: 'distance d (AU)', yl: 'radiant flux intensity F (W/m²)',
      params: [{ n: 'L', label: 'Luminosity', min: 0.25, max: 4, step: 0.25, v: 1, unit: '× the Sun' }, { n: 'd', label: 'Distance d', min: 0.5, max: 6, step: 0.1, v: 1, unit: 'AU' }],
      curves: [{ f: '1360*L/(x*x)', c: 'yellow', label: 'F = L/4πd²' }],
      ghost: true, marks: [{ x: 'd' }],
      dots: [{ x: 'd', y: '1360*L/(d*d)' }],
      read: [{ label: 'Flux F', f: '1360*L/(d*d)', unit: 'W/m²', d: 0 }] },
    steps: [
      { say: 'Flux from the Sun against distance, in astronomical units. At the Earth, 1 astronomical unit, the readout gives 1360 watts per square metre.', note: 'At 1 AU: F = 1360 W/m²' },
      { say: 'The Sun’s 3.8 times ten to the 26 watts spreads out over a sphere of area 4 pi d squared. Twice as far, the same power covers four times the area.', note: 'Same power over 4πd²: twice as far → ¼ the flux' },
      { say: 'Predict the flux at 1.5 astronomical units, about where Mars is.', note: 'Predict: F at 1.5 AU?' },
      { do: [{ set: { 'Distance': 1.5 } }], wait: 1, say: '1.5 squared is 2.25, so the flux falls to 604 watts per square metre, less than half of ours.', note: '1360 ÷ 1.5² = 604 W/m²' },
      { do: [{ set: { 'Distance': 5.2 } }], wait: 1, say: 'At Jupiter, 5.2 astronomical units, it is only 50: Jupiter gets 27 times less sunlight than we do.', note: '1360 ÷ 5.2² = 50 W/m²' },
      { do: [{ set: { 'Luminosity': 4, 'Distance': 2 } }], wait: 1, say: 'Now a star 4 times as luminous as the Sun, placed 2 astronomical units away. Its flux is 1360 again, exactly what the Sun gives at 1.', note: '4 × L at 2 × d: the same 1360 W/m²' },
      { say: 'So the flux alone cannot tell a near, dim star from a far, bright one. But if we know the luminosity, a standard candle, the flux gives the distance: d is the square root of L over 4 pi F.', note: 'Known L + measured F → d = √(L/4πF)' }
    ] },
  { after: 2, sim: 'plot', title: 'Hotter stars peak at shorter wavelengths', spec: {
      x: [100, 2000], y: [0, 1.4], xl: 'wavelength λ (nm)', yl: 'intensity, each curve scaled to its own peak',
      params: [{ n: 'T', label: 'Surface temperature T', min: 3000, max: 12000, step: 100, v: 5800, unit: 'K' }],
      curves: [{ f: 'pow(2.898e6/(5800*x), 5)*(exp(4.965) - 1)/(exp(1.4388e7/(x*5800)) - 1)', c: 'yellow', dash: true, label: 'the Sun, 5800 K' }, { f: 'pow(2.898e6/(T*x), 5)*(exp(4.965) - 1)/(exp(1.4388e7/(x*T)) - 1)', c: 'blue', label: 'this star' }],
      marks: [{ x: '400', label: 'violet', c: 'purple' }, { x: '700', label: 'red', c: 'red' }],
      dots: [{ x: '2.898e6/T', y: '1' }],
      read: [{ label: 'Peak λ<sub>max</sub> = 2.9 × 10⁻³/T', f: '2.898e6/T', unit: 'nm', d: 0 }, { label: 'Power per m², σT⁴', f: '5.67e-8*pow(T, 4)/1e6', unit: 'MW/m²', d: 0 }] },
    steps: [
      { say: 'Black-body spectra, each scaled to the same height so we can compare their shapes. The dashed curve is the Sun, at 5800 kelvin, peaking at 500 nanometres, right in the visible band between the violet and red lines.', note: 'Sun: T = 5800 K, λ<sub>max</sub> = 500 nm' },
      { say: 'Predict: if the star were cooler, which way would its peak move?', note: 'Predict: a cooler star?' },
      { do: [{ set: { 'Surface temperature': 3000 } }], wait: 1, say: 'To longer wavelengths: 966 nanometres, in the infrared. Most of what we see from it is red, so this is a red star.', note: 'T = 3000 K: λ<sub>max</sub> = 966 nm, a red star' },
      { say: 'A cooler surface has less energetic particles, so it makes fewer high-energy photons, and short wavelengths die away. The peak wavelength is inversely proportional to the kelvin temperature: Wien’s law.', note: 'λ<sub>max</sub>T = 2.9 × 10⁻³ m K' },
      { do: [{ set: { 'Surface temperature': 12000 } }], wait: 1, say: 'A star at 12 000 kelvin peaks at 242 nanometres, in the ultraviolet, yet it looks blue-white, from the part of its spectrum we can see.', note: 'T = 12 000 K: λ<sub>max</sub> = 242 nm (ultraviolet)' },
      { say: 'And every square metre of it is far brighter: the readout gives 1176 megawatts per square metre, against 64 for the Sun. The temperature is about twice the Sun’s, and power goes as T to the fourth, so it is about 18 times as much.', note: 'σT⁴: 1176 vs 64 MW/m², about (12 000/5800)⁴ ≈ 18 times' },
      { say: 'So the colour of a star gives its temperature, and with its luminosity, L equals 4 pi r squared sigma T to the fourth gives its radius.', note: 'Wien → T; then L = 4πr²σT⁴ → r' }
    ] }
];
