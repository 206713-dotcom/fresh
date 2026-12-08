  G('oly-optics', [
    // Snell's law
    { d: 1, make(R) {
      const [nm, n] = R.pick([['water', 1.33], ['glass', 1.50], ['acrylic', 1.49], ['diamond', 2.42], ['crown glass', 1.52]]), a = R.int(10, 80), b = Math.asin(sin(a) / n) / deg;
      return N(`A ray of light in air meets a flat surface of ${nm} (n = ${f(n)}) at ${f(a)}° to the normal. What is the angle of refraction?`, b, '°',
        ['n₁ sin θ₁ = n₂ sin θ₂', `sin θ₂ = sin ${f(a)}° ÷ ${f(n)} = ${s3(sin(a) / n)}`, `θ₂ = ${ans(b, '°')}`], 'Going into a higher index, the ray bends towards the normal.');
    } },
    // critical angle between two media
    { d: 1, make(R) {
      const [n1m, n1] = R.pick([['glass', 1.50], ['diamond', 2.42], ['flint glass', 1.62], ['sapphire', 1.77], ['crown glass', 1.52]]), [n2m, n2] = R.pick([['air', 1.00], ['water', 1.33], ['oil', 1.47]].filter(x => x[1] < n1 - 0.02)), th = Math.asin(n2 / n1) / deg, n2s = n2.toFixed(2);
      return N(`What is the critical angle for light inside ${n1m} (n = ${f(n1)}) meeting a boundary with ${n2m} (n = ${n2s})?`, th, '°',
        ['sin θc = n₂/n₁', `= ${n2s} ÷ ${f(n1)} = ${s3(n2 / n1)}`, `θc = ${ans(th, '°')}`], 'Total internal reflection needs the lower index on the far side.');
    } },
    // apparent depth
    { d: 1, make(R) {
      const [nm, n] = R.pick([['water', 1.33], ['glass', 1.50], ['oil', 1.47], ['alcohol', 1.36]]), dd = R.step(0.05, 3, 0.05), da = dd / n;
      return N(`A coin lies ${f(dd)} m below the flat surface of a layer of ${nm} (n = ${f(n)}). Looking straight down, how deep does it appear to be?`, da, 'm',
        ['Near the normal, apparent depth = real depth ÷ n', `= ${f(dd)} ÷ ${f(n)}`, `= ${ans(da, 'm')}`], 'Rays bend away from the normal as they leave, so the coin looks raised.');
    } },
    // thin lens: real-is-positive, image distance (may be virtual)
    { d: 2, make(R) {
      const fl = R.int(5, 40), conv = R.r() < 0.75; let u; do { u = R.int(4, 100); } while (Math.abs(u - fl) < 2);
      const F = conv ? fl : -fl, v = 1 / (1 / F - 1 / u), real = v > 0;
      return N(`A thin ${conv ? 'converging' : 'diverging'} lens has a focal length of ${f(fl)} cm. An object is ${f(u)} cm from it. Using the real-is-positive convention, what is the image distance v? (A virtual image has a negative v.)`, v, 'cm',
        [`f = ${conv ? '+' : '−'}${f(fl)} cm, u = +${f(u)} cm`, `1/v = 1/f − 1/u = 1/(${f(F)}) − 1/${f(u)}`, `v = ${ans(v, 'cm')}: ${real ? 'a real image on the far side' : 'a virtual image on the same side as the object'}`], 'Real is positive: virtual images and diverging lenses carry a minus sign.');
    } },
    // thin film: minimum thickness
    { d: 2, make(R) {
      const lam = R.int(40, 70) * 10, set = R.pick([
        { s: 'A soap film (n = 1.33) in air', n: 1.33, flips: 1, want: 'reflects strongly' },
        { s: 'An oil film (n = 1.45) floating on water (n = 1.33)', n: 1.45, flips: 1, want: 'reflects strongly' },
        { s: 'A coating of index 1.38 on glass of index 1.52', n: 1.38, flips: 2, want: 'reflects as little as possible' },
        { s: 'A soap film (n = 1.33) in air', n: 1.33, flips: 1, want: 'looks dark in reflected light' }
      ]);
      const strong = set.want === 'reflects strongly', dark1 = set.flips === 1 && !strong;
      // one flip: bright 2nt=(m+1/2)λ (min t = λ/4n), dark 2nt=mλ (min nonzero t = λ/2n). two flips: dark at 2nt = λ/2 (t = λ/4n)
      const t = set.flips === 1 ? (strong ? lam / (4 * set.n) : lam / (2 * set.n)) : lam / (4 * set.n);
      return N(`${set.s} ${set.want} at a wavelength of ${f(lam)} nm, seen at normal incidence. What is the least thickness of the film that does this${dark1 ? ', other than zero' : ''}?`, t, 'nm',
        [set.flips === 1 ? 'Only one of the two reflections is off a higher index, so there is one half-wave flip' : 'Both reflections are off a higher index, so the two flips cancel',
          set.flips === 1 ? (strong ? 'Bright: 2nt = (m + ½)λ, least t = λ/4n' : 'Dark: 2nt = mλ, least non-zero t = λ/2n') : 'Dark: 2nt = λ/2, so t = λ/4n',
          `t = ${f(lam)} ÷ (${set.flips === 1 && !strong ? 2 : 4} × ${f(set.n)}) = ${ans(t, 'nm')}`], 'Count the reflections off a higher index before choosing the condition.');
    } },
    // diffraction grating angle
    { d: 2, make(R) {
      const lines = R.pick([100, 200, 300, 400, 500, 600, 750]), lam = R.int(40, 70) * 10, dd = 1e-3 / lines, mmax = Math.floor(dd / (lam * 1e-9)), m = R.int(1, Math.min(3, mmax)), th = Math.asin(m * lam * 1e-9 / dd) / deg;
      return N(`Light of wavelength ${f(lam)} nm falls normally on a grating with ${f(lines)} lines per millimetre. At what angle is the order ${m} maximum?`, th, '°',
        [`d = 1 mm ÷ ${f(lines)} = ${s3(dd)} m`, `sin θ = mλ/d = ${m} × ${f(lam)} × 10⁻⁹ ÷ ${s3(dd)} = ${s3(m * lam * 1e-9 / dd)}`, `θ = ${ans(th, '°')}`], 'The spacing d is the reciprocal of the number of lines per metre.');
    } },
    // fibre acceptance angle
    { d: 2, make(R) {
      const n1 = R.step(1.45, 1.60, 0.01), n2 = +(n1 - R.step(0.01, 0.06, 0.01)).toFixed(2), na = Math.sqrt(n1 * n1 - n2 * n2), th = Math.asin(na) / deg;
      return N(`An optical fibre has a core of index ${f(n1)} and a cladding of index ${f(n2)}. What is the largest angle to the axis, in air, at which light entering the end stays trapped?`, th, '°',
        ['sin θ_max = √(n₁² − n₂²), the numerical aperture', `= √(${f(n1)}² − ${f(n2)}²) = ${s3(na)}`, `θ_max = ${ans(th, '°')}`], 'Snell’s law at the end face and the critical angle at the wall together give the numerical aperture.');
    } },
    // Rayleigh: distance at which two lights are just resolved
    { d: 3, make(R) {
      const dp = R.step(2, 7, 0.5), sep = R.step(0.5, 2, 0.1), lam = R.int(45, 65) * 10, th = 1.22 * lam * 1e-9 / (dp / 1000), L = sep / th;
      return N(`Two small lamps ${f(sep)} m apart are viewed at night by an eye whose pupil is ${f(dp)} mm across. Taking the wavelength as ${f(lam)} nm and assuming only diffraction limits the eye, how far away can the lamps be and still be seen as two?`, L, 'm',
        [`θ = 1.22λ/D = 1.22 × ${f(lam)} × 10⁻⁹ ÷ ${f(dp / 1000)} = ${s3(th)} rad`, 'L = separation ÷ θ', `L = ${f(sep)} ÷ ${s3(th)} = ${ans(L, 'm')}`], 'Rayleigh: the smallest resolvable angle is 1.22λ/D, in radians.');
    } },
    // two-lens system: final image distance
    { d: 3, make(R) {
      let f1, f2, sep, u1, v1, u2, v2;
      do { f1 = R.int(5, 20); f2 = R.int(5, 25) * (R.r() < 0.3 ? -1 : 1); sep = R.int(10, 60); u1 = R.int(f1 + 3, 60); v1 = 1 / (1 / f1 - 1 / u1); u2 = sep - v1; v2 = 1 / (1 / f2 - 1 / u2); }
      while (Math.abs(u2) < 2 || Math.abs(v2) > 150 || Math.abs(v2) < 1 || Math.abs(u2 - f2) < 1);
      return N(`A converging lens of focal length ${f(f1)} cm stands ${f(sep)} cm in front of a ${f2 > 0 ? 'converging' : 'diverging'} lens of focal length ${f(Math.abs(f2))} cm. An object is ${f(u1)} cm in front of the first lens. Using the real-is-positive convention, where is the final image, measured from the second lens? (Negative means virtual, on the side the light comes from.)`, v2, 'cm',
        [`First lens: 1/v₁ = 1/${f(f1)} − 1/${f(u1)}, so v₁ = ${s3(v1)} cm`, `Object for the second lens: u₂ = ${f(sep)} − ${s3(v1)} = ${s3(u2)} cm${u2 < 0 ? ' (a virtual object)' : ''}`, `1/v₂ = 1/(${f(f2)}) − 1/(${s3(u2)}), so v₂ = ${ans(v2, 'cm')}${v2 < 0 ? ', a virtual image' : ', a real image'}`], 'The image from the first lens is the object for the second; a negative u₂ is a virtual object.');
    } },
    // Young's slits with a thin sheet over one slit
    { d: 3, make(R) {
      const lam = R.int(45, 70) * 10, n = R.pick([1.40, 1.45, 1.50, 1.55, 1.60]), k = R.int(2, 12), t = k * lam * 1e-9 / (n - 1) * 1e6;
      return N(`In a Young’s double-slit experiment with light of wavelength ${f(lam)} nm, a thin transparent sheet of index ${f(n)} is placed over one slit. The central bright fringe moves along by ${f(k)} fringe spacings. How thick is the sheet, in μm?`, t, 'μm',
        ['The sheet adds an optical path (n − 1)t through one slit', `A shift of ${f(k)} fringes means (n − 1)t = ${f(k)}λ`, `t = ${f(k)} × ${f(lam)} × 10⁻⁹ ÷ ${f(n - 1)} = ${ans(t, 'μm')}`], 'Each fringe of shift is one extra wavelength of optical path.');
    } },
    // telescope: apparent angle of an object
    { d: 2, make(R) {
      const fo = R.step(0.5, 2.5, 0.1), fe = R.pick([10, 12.5, 15, 20, 25, 40]), M = fo * 1000 / fe; let ang; do { ang = R.step(0.05, 1, 0.05); } while (ang * M > 30); const app = ang * M;
      return N(`A telescope in normal adjustment has an objective of focal length ${f(fo)} m and an eyepiece of focal length ${f(fe)} mm. An object takes up ${f(ang)}° to the naked eye. What angle does it take up through the telescope, using the small-angle approximation?`, app, '°',
        ['M = f_o/f_e', `= ${f(fo * 1000)} mm ÷ ${f(fe)} mm = ${s3(M)}`, `Angle = ${f(ang)}° × ${s3(M)} = ${ans(app, '°')}`], 'Long objective over short eyepiece.');
    } },
    facts(1, [
      { q: 'Fermat’s principle says light travels between two points along the path that', a: 'takes a stationary, usually least, time', x: ['is geometrically shortest', 'has the fewest bends', 'keeps the speed of light constant'] },
      { q: 'Total internal reflection can happen when light travels from', a: 'glass into air', x: ['air into glass', 'air into water', 'water into glass'] },
      { q: 'In the real-is-positive convention, a diverging lens has', a: 'a negative focal length', x: ['a positive focal length', 'an infinite focal length', 'a focal length equal to its radius'] },
      { q: 'A reflection gives a half-wavelength phase change when light reflects', a: 'off a medium of higher refractive index', x: ['off a medium of lower refractive index', 'at every surface', 'only from metal mirrors'] },
      { q: 'The angular magnification of a telescope in normal adjustment is', a: 'f_o/f_e', x: ['f_e/f_o', 'f_o + f_e', 'f_o × f_e'] },
      { q: 'Making the slits of a Young’s experiment closer together', a: 'spreads the fringes further apart', x: ['brings the fringes closer together', 'leaves the fringe spacing unchanged', 'removes the central fringe'] },
      { q: 'A grating has 300 lines per millimetre. Its line spacing is', a: '3.33 μm', x: ['300 μm', '0.300 μm', '3.33 mm'] },
      { q: 'The Rayleigh criterion says the smallest angle a circular aperture can resolve is about', a: '1.22λ/D', x: ['λD', 'D/λ', '1.22D/λ'] }
    ], 'One principle or rule from geometrical or wave optics settles each of these.')
  ]);
