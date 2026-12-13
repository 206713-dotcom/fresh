  G('oly-waves', [
    // speed on a string from tension and mass per unit length
    { d: 1, make(R) {
      const T = R.int(20, 400), mu = R.step(0.5, 12, 0.5), v = Math.sqrt(T / (mu / 1000));
      return N(`A stretched string has a mass per unit length of ${f(mu)} g/m and a tension of ${f(T)} N. What is the speed of transverse waves on it?`, v, 'm/s',
        [`μ = ${f(mu / 1000)} kg/m`, `v = √(T/μ) = √(${f(T)} ÷ ${f(mu / 1000)})`, `= ${ans(v, 'm/s')}`], 'Put μ in kg per metre before taking the square root of T/μ.');
    } },
    // fundamental of a string from its mass and length
    { d: 1, make(R) {
      const L = R.step(0.3, 1.5, 0.05), m = R.step(0.5, 8, 0.5), T = R.int(30, 300), mu = m / 1000 / L, v = Math.sqrt(T / mu), fr = v / (2 * L);
      return N(`A wire ${f(L)} m long with a mass of ${f(m)} g is clamped at both ends under a tension of ${f(T)} N. What is its fundamental frequency?`, fr, 'Hz',
        [`μ = ${f(m / 1000)} ÷ ${f(L)} = ${s3(mu)} kg/m`, `v = √(T/μ) = ${s3(v)} m/s`, `The fundamental is half a wavelength: f = v/2L = ${s3(v)} ÷ ${f(2 * L)} = ${ans(fr, 'Hz')}`], 'The fundamental of a string fixed at both ends has λ = 2L.');
    } },
    // resonances of a pipe closed at one end, with end correction
    { d: 1, make(R) {
      const L = R.step(0.2, 1.2, 0.01), n = R.pick([1, 2, 3]), k = 2 * n - 1, vs = R.pick([330, 340, 343, 345]), fr = k * vs / (4 * L);
      const which = ['fundamental', 'second resonance (the third harmonic)', 'third resonance (the fifth harmonic)'][n - 1];
      return N(`A pipe ${f(L)} m long is closed at one end and open at the other. The speed of sound is ${f(vs)} m/s. Ignoring the end correction, what is the frequency of its ${which}?`, fr, 'Hz',
        ['A closed pipe holds an odd number of quarter wavelengths: f = (2n − 1)v/4L', `f = ${k} × ${f(vs)} ÷ (4 × ${f(L)})`, `= ${ans(fr, 'Hz')}`], 'Only odd harmonics fit in a pipe closed at one end.');
    } },
    // beats and retuning by tension
    { d: 2, make(R) {
      const f0 = R.pick([256, 262, 294, 330, 392, 440, 494]), b = R.int(2, 6), up = R.r() < 0.5, fs = up ? f0 + b : f0 - b, T = R.int(40, 200), Tn = T * Math.pow(f0 / fs, 2);
      return N(`A string under a tension of ${f(T)} N gives ${f(b)} beats per second with a ${f(f0)} Hz fork. When the string is ${up ? 'tightened' : 'loosened'} slightly, the beats become faster. What tension would put the string exactly in tune with the fork?`, Tn, 'N',
        [`${up ? 'Tightening raises' : 'Loosening lowers'} the string's frequency, and the beats got faster, so the string was ${up ? 'above' : 'below'} the fork, at ${f(fs)} Hz`, 'f is proportional to √T, so T is proportional to f²', `T = ${f(T)} × (${f(f0)} ÷ ${f(fs)})² = ${ans(Tn, 'N')}`], 'Use the change in the beats to decide which side of the fork the string is on.');
    } },
    // Doppler: moving source and moving observer
    { d: 2, make(R) {
      const fr = R.int(300, 1200), us = R.int(10, 40), uo = R.int(5, 30), vs = 340, app = R.r() < 0.5,
        fo = app ? fr * (vs + uo) / (vs - us) : fr * (vs - uo) / (vs + us);
      return N(`A siren of frequency ${f(fr)} Hz is on a vehicle moving at ${f(us)} m/s. A cyclist moves at ${f(uo)} m/s along the same straight line, and the two are ${app ? 'approaching' : 'moving apart'}. The air is still and the speed of sound is 340 m/s. What frequency does the cyclist hear?`, fo, 'Hz',
        [app ? 'Approaching: f′ = f(v + u_o)/(v − u_s)' : 'Separating: f′ = f(v − u_o)/(v + u_s)', `f′ = ${f(fr)} × ${app ? f(vs + uo) + ' ÷ ' + f(vs - us) : f(vs - uo) + ' ÷ ' + f(vs + us)}`, `= ${ans(fo, 'Hz')}`], 'The source changes the wavelength in the air; the observer changes the rate of meeting crests.');
    } },
    // decibels and distance
    { d: 2, make(R) {
      const L1 = R.int(60, 110), r1 = R.int(2, 40), r2 = r1 * R.pick([3, 5, 8, 10, 20, 25]), L2 = L1 - 20 * Math.log10(r2 / r1);
      return N(`A small source gives a sound level of ${f(L1)} dB at ${f(r1)} m. Treating it as a point source radiating evenly, with no absorption, what is the level at ${f(r2)} m?`, L2, 'dB',
        ['Intensity goes as 1/r², so the level drops by 10 log₁₀(r₂²/r₁²) = 20 log₁₀(r₂/r₁)', `Drop = 20 log₁₀(${f(r2 / r1)}) = ${s3(L1 - L2)} dB`, `L = ${f(L1)} − ${s3(L1 - L2)} = ${ans(L2, 'dB')}`], 'Doubling the distance takes off 6 dB.');
    } },
    // identical sources added
    { d: 2, make(R) {
      const L1 = R.int(50, 95), n = R.int(2, 12), L = L1 + 10 * Math.log10(n);
      return N(`One machine gives a sound level of ${f(L1)} dB at a point. What is the level there when ${f(n)} identical machines run together, not in step with each other?`, L, 'dB',
        ['Sources that are not in step add their intensities', `L = ${f(L1)} + 10 log₁₀(${f(n)})`, `= ${ans(L, 'dB')}`], 'Add intensities, never decibels.');
    } },
    // double Doppler from a moving reflector: beat frequency
    { d: 3, make(R) {
      const fr = R.pick([20, 25, 32, 40, 50]) * 1000, u = R.step(0.5, 15, 0.5), vs = R.pick([340, 343]), fe = fr * (vs + u) / (vs - u), b = fe - fr;
      return N(`A stationary sensor sends out ultrasound of ${f(fr / 1000)} kHz, and a toy car drives straight towards it at ${f(u)} m/s. The echo is mixed with the outgoing signal. The speed of sound is ${f(vs)} m/s. What beat frequency is produced?`, b, 'Hz',
        ['The car receives the sound as a moving observer and re-emits it as a moving source', `f_echo = f(v + u)/(v − u) = ${f(fr)} × ${f(vs + u)} ÷ ${f(vs - u)} = ${s3(fe, 6)} Hz`, `Beat frequency = f_echo − f = ${ans(b, 'Hz')}`], 'A moving reflector shifts the frequency twice: about 2u/v of the original.');
    } },
    // deep-water swell: arrival delay between two periods
    { d: 3, make(R) {
      const T1 = R.pick([14, 15, 16, 18, 20]), T2 = T1 - R.pick([2, 3, 4, 5]), D = R.int(5, 40) * 100, dt = 4 * PI * D * 1000 / g * (1 / T2 - 1 / T1) / 3600;
      return N(`A storm ${f(D)} km away raises swell on deep ocean. How many hours after the ${f(T1)} s swell does the ${f(T2)} s swell arrive? Treat the storm as a single event.`, dt, 'h',
        ['Energy travels at the group velocity, v_g = gT/4π for deep water', `v_g = ${s3(g * T1 / (4 * PI))} m/s for ${f(T1)} s and ${s3(g * T2 / (4 * PI))} m/s for ${f(T2)} s`, `Δt = D/v_g₂ − D/v_g₁ = ${s3(dt * 3600)} s = ${ans(dt, 'h')}`], 'Swell arrives at the group speed, half the phase speed, and longer periods are faster.');
    } },
    // group velocity of deep-water waves from the wavelength
    { d: 3, make(R) {
      const lam = R.int(20, 400), vp = Math.sqrt(g * lam / (2 * PI)), vg = vp / 2;
      return N(`Deep-water waves, for which ω² = gk, have a wavelength of ${f(lam)} m. At what speed does their energy travel?`, vg, 'm/s',
        [`Phase velocity v_p = √(gλ/2π) = √(9.81 × ${f(lam)} ÷ 2π) = ${s3(vp)} m/s`, 'v_g = dω/dk = ½v_p for ω = √(gk)', `v_g = ${ans(vg, 'm/s')}`], 'Energy moves at the group velocity, which for deep water is half the phase velocity.');
    } },
    facts(1, [
      { q: 'A pipe closed at one end has a fundamental of 150 Hz. Which frequency is also one of its resonances?', a: '450 Hz', x: ['300 Hz', '600 Hz', '225 Hz'] },
      { q: 'The tension in a string is increased by a factor of 9. The speed of waves on it', a: 'triples', x: ['increases nine times', 'is unchanged', 'increases by a factor of 81'] },
      { q: 'Two notes of 512 Hz and 508 Hz are sounded together. The beat frequency is', a: '4 Hz', x: ['2 Hz', '8 Hz', '510 Hz'] },
      { q: 'Moving twice as far from a point source of sound changes the sound level by about', a: '−6 dB', x: ['−3 dB', '−2 dB', 'half the number of decibels'] },
      { q: 'In a dispersive medium, the energy of a group of waves travels at', a: 'the group velocity dω/dk', x: ['the phase velocity ω/k', 'the speed of the fastest crest', 'the average of the phase and group velocities'] },
      { q: 'A reflector moves towards a stationary source of sound at a speed u much less than the speed of sound v. The echo is shifted by about', a: '2u/v of the frequency', x: ['u/v of the frequency', 'u/2v of the frequency', 'nothing, because the source is at rest'] },
      { q: 'The fundamental of a string fixed at both ends has a wavelength of', a: 'twice the length of the string', x: ['the length of the string', 'half the length of the string', 'four times the length of the string'] },
      { q: 'A pipe open at both ends and a pipe closed at one end have the same length. The open pipe’s fundamental is', a: 'twice the closed pipe’s fundamental', x: ['half the closed pipe’s fundamental', 'equal to the closed pipe’s fundamental', 'four times the closed pipe’s fundamental'] }
    ], 'Standing waves, beats, decibels and Doppler shifts each follow one simple rule.'),
    facts(2, [
      { q: 'At an open end of a pipe, the air is at', a: 'a displacement antinode, slightly beyond the end of the pipe', x: ['a displacement node', 'a pressure antinode', 'a displacement antinode exactly at the end'] },
      { q: 'A string is fixed at both ends. Which statement about its standing waves is true?', a: 'Every whole-number multiple of the fundamental frequency is possible.', x: ['Only odd multiples of the fundamental are possible.', 'The fundamental has a wavelength equal to the length of the string.', 'The ends are antinodes.'] },
      { q: 'A source moves at the speed of sound directly towards a still listener. What happens?', a: 'The crests pile up into a shock wave, so the formula gives no finite frequency.', x: ['The listener hears twice the frequency.', 'The listener hears the original frequency.', 'The listener hears half the frequency.'] },
      { q: 'The sound level increases by 20 dB. The intensity has been multiplied by', a: '100', x: ['20', '2', '10'] },
      { q: 'At a fixed distance from a point source of sound, the amplitude of the wave is doubled. The sound level rises by about', a: '6 dB', x: ['3 dB', '2 dB', '10 dB'] },
      { q: 'A listener moves at speed u towards a still source of frequency f. The frequency heard is', a: 'f(v + u)/v', x: ['fv/(v − u)', 'f(v − u)/v', 'fv/(v + u)'] },
      { q: 'Deep-water waves obey ω² = gk. Which waves travel fastest?', a: 'The longest waves.', x: ['The shortest waves.', 'All wavelengths travel at the same speed.', 'Waves of one particular wavelength set by g.'] },
      { q: 'A tuning fork and a string give 3 beats per second. Adding a little mass to the string makes the beats faster. The string was', a: 'below the frequency of the fork', x: ['above the frequency of the fork', 'exactly at the frequency of the fork', 'impossible to place from this test'] }
    ], 'Think about the boundary, the frame of the air, or the logarithm.')
  ]);
