(window.PB_DEMO = window.PB_DEMO || {})['oly-optics'] = [
  { after: 1, sim: 'refraction', title: 'Where total internal reflection comes from', steps: [
    { do: [{ choose: 'glass' }, { choose: 'out' }, { set: { 'Angle of incidence': 20 } }], say: 'Light inside glass, heading out into air at 20 degrees to the normal. It leaves at 30.9 degrees, bent away from the normal.', note: 'Glass → air at 20°: leaves at 30.9°' },
    { say: 'Snell\'s law says n sine theta is the same on both sides. Glass has n of 1.5 and air has 1, so the sine of the angle in air must be 1.5 times bigger. But a sine can never be bigger than 1.', note: 'sin θ<sub>air</sub> = 1.5 sin θ<sub>glass</sub>, and sin θ ≤ 1' },
    { say: 'So what happens when 1.5 times the sine reaches 1? Predict, and watch the faint reflected ray inside the glass as well.', note: 'Predict: what happens at 1.5 sin θ = 1?' },
    { do: [{ set: { 'Angle of incidence': 40 }, secs: 2.5 }], wait: 1, say: 'At 40 degrees the ray in air skims out at 74.6 degrees, and the reflected ray has grown much brighter. More and more of the light is already being turned back.', note: 'At 40°: out at 74.6°, the reflection brightens' },
    { do: [{ set: { 'Angle of incidence': 45 }, secs: 1.5 }], wait: 1, say: 'Past the critical angle, 41.8 degrees, no refracted ray can exist, and all of the light reflects. Not 99 percent but all of it, better than any mirror, which is why a fibre can carry light for kilometres.', note: 'Beyond θ<sub>c</sub> = 41.8°: 100 % reflected, no loss' },
    { do: [{ choose: 'diamond' }, { set: { 'Angle of incidence': 30 }, secs: 1.5 }], wait: 1, say: 'Diamond has n of 2.42, so its critical angle is only 24.4 degrees. Even at 30 degrees the light is trapped, and in a cut diamond it bounces around inside before it escapes, which is why diamonds sparkle.', note: 'Diamond: sin θ<sub>c</sub> = 1/2.42 → θ<sub>c</sub> = 24.4°' }
  ] },
  { after: 4, sim: 'plot', title: 'The colours of a soap film', spec: {
      x: [0, 600], y: [0, 1.1], xl: 'film thickness (nm)', yl: 'reflected brightness (fraction of its peak)',
      params: [{ n: 'd', label: 'Thickness here d', min: 0, max: 600, step: 10, v: 300, unit: 'nm' }],
      curves: [{ f: 'pow(sin(2*PI*1.33*x/650), 2)', c: 'red', label: 'red, 650 nm' },
               { f: 'pow(sin(2*PI*1.33*x/530), 2)', c: 'green', label: 'green, 530 nm' },
               { f: 'pow(sin(2*PI*1.33*x/450), 2)', c: 'blue', label: 'blue, 450 nm' }],
      marks: [{ x: 'd', c: 'yellow' }],
      read: [{ label: 'Red', f: '100*pow(sin(2*PI*1.33*d/650), 2)', unit: '%', d: 0 },
             { label: 'Green', f: '100*pow(sin(2*PI*1.33*d/530), 2)', unit: '%', d: 0 },
             { label: 'Blue', f: '100*pow(sin(2*PI*1.33*d/450), 2)', unit: '%', d: 0 }] },
    steps: [
      { say: 'A soap film in air, with refractive index 1.33. The three curves show how strongly it reflects red, green and blue light as its thickness goes from 0 to 600 nanometres.', note: 'Soap film, n = 1.33: reflection of three colours' },
      { say: 'Each curve rises and falls as the reflections from the front and the back of the film fall in and out of step. One more wavelength of path needs the film thicker by lambda over 2 n, so red repeats every 244 nanometres and blue every 169.', note: 'Repeats every λ/2n: red 244 nm, blue 169 nm' },
      { say: 'At 300 nanometres, the yellow line, green is reflected at 100 percent of its peak, while red and blue are at only 43 percent. This part of the film looks green.', note: 'd = 300 nm: green 100 %, red and blue 43 % → green' },
      { do: [{ set: { 'Thickness here': 600 }, secs: 2.5 }], say: 'At 600 nanometres it is the other way round. Green is cancelled almost completely while red and blue are both near their peaks, so the film looks magenta.', note: 'd = 600 nm: green 0 %, red and blue 98 % → magenta' },
      { say: 'As a film drains it gets thinner at the top. Predict the colour of the thinnest part.', note: 'Predict: the colour where d → 0' },
      { do: [{ set: { 'Thickness here': 10 }, secs: 3 }], say: 'Black: at 10 nanometres every colour is reflected at 3 percent or less. The front reflection, from air onto soap, is flipped by half a wavelength and the back one is not, so with almost no extra path the two cancel.', note: 'd = 10 nm: all ≤ 3 % → black. One flip, no path → cancel' },
      { say: 'So the bands on a bubble are a contour map of its thickness, read to tens of nanometres. A thick film shows no colour at all, because there the curves are packed so tightly that every colour is reflected somewhere in each band.', note: 'Colours map thickness; thick films look white' }
    ] },
  { after: 5, sim: 'plot', title: 'Why more slits make sharper lines', spec: {
      x: [-2.5, 2.5], y: [0, 1.1], xl: 'path difference between neighbouring slits, d sin θ (wavelengths)', yl: 'brightness (each peak scaled to 1)',
      params: [{ n: 'N', label: 'Number of slits N', min: 2, max: 10, step: 1, v: 2 }],
      curves: [{ f: 'pow(sin(N*PI*(x + 1e-7))/(N*sin(PI*(x + 1e-7))), 2)', c: 'yellow', label: 'brightness on the screen' }],
      read: [{ label: 'Half-width of each bright line', f: '1/N', unit: 'wavelengths', d: 2 }],
      ghost: true },
    steps: [
      { say: 'The brightness on a screen behind two slits, plotted against the path difference between neighbouring slits, measured in wavelengths. It is brightest where that is a whole number: 0, 1, 2.', note: 'Bright where d sin θ = mλ: m = 0, ±1, ±2' },
      { say: 'With two slits the bright fringes are broad cosine squared humps. Even a quarter of a wavelength off, the light is still at half brightness.', note: 'N = 2: broad cos² fringes' },
      { say: 'Now I will use 10 slits with the same spacing. Predict: will the bright lines move?', note: 'Predict: N = 10. Do the lines move?' },
      { do: [{ set: { 'Number of slits': 10 }, secs: 2 }], wait: 1, say: 'They stay exactly where they were. The condition d sine theta equals m lambda is about neighbours, and when it holds for one pair it holds for every pair at once. But each line is now 5 times narrower.', note: 'Same positions; half-width 0.50 → 0.10 wavelengths' },
      { say: 'Why narrower? Step off a maximum by just a tenth of a wavelength per slit. The first slit and the sixth are then half a wavelength apart, and so are the second and the seventh, and so on: the 10 slits cancel in pairs.', note: '0.1λ per slit: slits 1 and 6, 2 and 7… cancel' },
      { say: 'Between the main lines are 8 tiny bumps, N minus 2 of them. Each peak is drawn the same height here, but really it is N squared times brighter, so with thousands of slits nearly all the light goes into sharp, bright lines.', note: 'N − 2 = 8 weak bumps; peaks really ∝ N²' },
      { say: 'That sharpness is what lets a grating separate two wavelengths that are almost the same: the resolving power is the order times the number of slits lit.', note: 'Resolving power λ/Δλ = mN' }
    ] }
];
