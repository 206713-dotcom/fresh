  /* ---------- Olympiad: thermodynamic processes and engines ---------- */
  G('oly-thermo', [
    { d: 1, make(R) {
      const n = R.step(0.2, 5, 0.1), T1 = R.int(250, 400), dT = R.int(20, 300), W = n * Rm * dT;
      return N(`${AN(n)} mol sample of ideal gas is heated at constant pressure from ${f(T1)} K to ${f(T1 + dT)} K. How much work does it do on its surroundings?`, W, 'J',
        ['At constant pressure, W = pΔV = nRΔT', `W = ${f(n)} × 8.31 × ${f(dT)}`, `= ${ans(W, 'J')}`], 'The work at constant pressure depends only on the temperature change.');
    } },
    { d: 1, make(R) {
      const n = R.step(0.1, 3, 0.1), T = R.int(250, 600), r = R.pick([1.5, 2, 2.5, 3, 4, 5]), W = n * Rm * T * Math.log(r);
      return N(`${AN(n)} mol sample of ideal gas expands slowly at a constant ${f(T)} K until its volume is ${f(r)} times larger. How much work does it do?`, W, 'J',
        ['Isothermal: W = nRT ln(V₂/V₁)', `W = ${f(n)} × 8.31 × ${f(T)} × ln ${f(r)}`, `= ${ans(W, 'J')}`], 'At constant temperature ΔU = 0, so the heat absorbed equals the work done.');
    } },
    { d: 1, make(R) {
      const Th = R.int(350, 1200), Tc = R.int(250, Th - 50), C = R.r() < 0.5, eta = (1 - Tc / Th) * 100;
      return N(C ? `What is the greatest possible efficiency, in per cent, of a heat engine working between ${f(Th - 273)} °C and ${f(Tc - 273).replace('-', '−')} °C? (Use T/K = θ/°C + 273.)` : `What is the Carnot efficiency, in per cent, of an engine working between reservoirs at ${f(Th)} K and ${f(Tc)} K?`, eta, '%',
        [C ? `In kelvin: T_h = ${f(Th)} K and T_c = ${f(Tc)} K` : 'η = 1 − T_c/T_h, in kelvin', `η = 1 − ${f(Tc)}/${f(Th)}`, `= ${ans(eta, '%')}`], 'The Carnot efficiency is the upper limit; temperatures must be in kelvin.');
    } },
    facts(1, [
      { q: 'For an ideal gas, the internal energy depends on', a: 'the temperature only', x: ['the pressure only', 'the volume only', 'the path taken to reach the state'] },
      { q: 'In an isothermal expansion of an ideal gas, the heat absorbed', a: 'equals the work done by the gas', x: ['is zero', 'equals the rise in internal energy', 'is greater than the work done'] },
      { q: 'In an adiabatic expansion, a gas', a: 'cools, because it does work with no heat coming in', x: ['warms up', 'stays at the same temperature', 'absorbs heat from its surroundings'] },
      { q: 'On a pV diagram, the net work done by a gas in a cycle is', a: 'the area enclosed by the loop', x: ['the area under the expansion only', 'zero, because it returns to its start', 'the heat rejected'] },
      { q: 'C_p is larger than C_v for a gas because', a: 'at constant pressure the gas also does work as it expands', x: ['the molecules move faster at constant pressure', 'heat is lost through the walls at constant volume', 'pressure adds to the internal energy'] },
      { q: 'At constant volume, the heat supplied to an ideal gas', a: 'all goes into internal energy', x: ['all goes into work', 'is shared equally between work and internal energy', 'is zero'] },
      { q: 'The efficiency of a Carnot engine can be increased by', a: 'lowering the temperature of the cold reservoir', x: ['using a monatomic gas', 'running it faster', 'raising the temperature of the cold reservoir'] },
      { q: 'A process in which the total entropy of the universe stays constant is', a: 'reversible', x: ['impossible', 'adiabatic but irreversible', 'always isothermal'] }
    ], 'The first law, ideal-gas processes and the second law in one line each.'),
    { d: 2, make(R) {
      const [nm, gm, gs] = R.pick([['air', 1.4, '1.40'], ['a monatomic gas', 5 / 3, '5/3'], ['a diatomic gas', 1.4, '7/5']]), T1 = R.int(250, 400), r = R.step(2, 20, 0.5), up = R.r() < 0.7, T2 = up ? T1 * Math.pow(r, gm - 1) : T1 * Math.pow(r, 1 - gm);
      return N(`${nm[0].toUpperCase() + nm.slice(1)} (γ = ${gs}) at ${f(T1)} K is ${up ? 'compressed' : 'expanded'} reversibly and adiabatically until its volume is ${up ? '1/' + f(r) + ' of its starting volume' : f(r) + ' times larger'}. What is its final temperature?`, T2, 'K',
        ['TV^(γ−1) is constant', `T₂ = ${f(T1)} × ${up ? f(r) : '(1/' + f(r) + ')'}^${s3(gm - 1, 3)}`, `= ${ans(T2, 'K')}`], 'With no heat flow, compression warms a gas and expansion cools it.');
    } },
    { d: 2, make(R) {
      const n = R.step(0.1, 3, 0.1), dT = R.int(10, 200), [nm, cv] = R.pick([['helium', 1.5], ['argon', 1.5], ['nitrogen', 2.5], ['oxygen', 2.5]]), cp = R.r() < 0.5, Q = n * (cp ? cv + 1 : cv) * Rm * dT;
      return N(`How much heat is needed to raise the temperature of ${f(n)} mol of ${nm} by ${f(dT)} K at constant ${cp ? 'pressure' : 'volume'}? Treat it as an ideal gas.`, Q, 'J',
        [`${nm[0].toUpperCase() + nm.slice(1)} is ${cv === 1.5 ? 'monatomic, C_v = (3/2)R' : 'diatomic, C_v = (5/2)R'}${cp ? `, so C_p = (${cv === 1.5 ? 5 : 7}/2)R` : ''}`, `Q = n${cp ? 'C_p' : 'C_v'}ΔT = ${f(n)} × ${cp ? cv + 1 : cv} × 8.31 × ${f(dT)}`, `= ${ans(Q, 'J')}`], 'Count the quadratic energy terms, and add R at constant pressure.');
    } },
    { d: 2, make(R) {
      const Tin = R.int(15, 25), Tout = R.int(-15, 10), hp = R.r() < 0.5, Th = Tin + 273, Tc = hp ? Tout + 273 : R.int(-20, 5) + 273, cop = hp ? Th / (Th - Tc) : Tc / (Th - Tc);
      return N(hp ? `What is the best possible coefficient of performance of a heat pump that keeps a house at ${f(Tin)} °C when it is ${f(Tout).replace('-', '−')} °C outside? (Use T/K = θ/°C + 273.)` : `What is the best possible coefficient of performance of a freezer that keeps its inside at ${f(Tc - 273).replace('-', '−')} °C in a room at ${f(Tin)} °C? (Use T/K = θ/°C + 273.)`, cop, '',
        [`In kelvin: T_h = ${f(Th)} K, T_c = ${f(Tc)} K`, hp ? 'COP_heat pump = T_h/(T_h − T_c)' : 'COP_fridge = T_c/(T_h − T_c)', `= ${f(hp ? Th : Tc)}/${f(Th - Tc)} = ${ans(cop, '')}`], 'The smaller the temperature difference, the better a heat pump or fridge can do.');
    } },
    { d: 2, make(R) {
      const Q = R.int(5, 100) * 100, Th = R.int(350, 900), Tc = R.int(250, Th - 50), dS = Q / Tc - Q / Th;
      return N(`${f(Q)} J of heat flows directly from a large reservoir at ${f(Th)} K to another at ${f(Tc)} K. What is the total change in entropy?`, dS, 'J/K',
        [`The hot reservoir loses Q/T_h = ${f(Q)}/${f(Th)} = ${s3(Q / Th)} J/K`, `The cold reservoir gains Q/T_c = ${f(Q)}/${f(Tc)} = ${s3(Q / Tc)} J/K`, `ΔS = ${ans(dS, 'J/K')}`], 'Heat flowing from hot to cold always increases the total entropy.');
    } },
    { d: 2, make(R) {
      const [gm, gs] = R.pick([[1.4, '1.40'], [5 / 3, '5/3']]), p1 = R.step(0.8, 2, 0.1) * 1e5, r = R.step(1.5, 12, 0.5), p2 = p1 * Math.pow(r, gm);
      return N(`A gas with γ = ${gs} at a pressure of ${f(p1)} Pa is compressed reversibly and adiabatically to 1/${f(r)} of its volume. What is its final pressure?`, p2, 'Pa',
        ['pV^γ is constant', `p₂ = p₁(V₁/V₂)^γ = ${f(p1)} × ${f(r)}^${s3(gm, 3)}`, `= ${ans(p2, 'Pa')}`], 'An adiabat is steeper than an isotherm: the pressure rises faster than 1/V.');
    } },
    { d: 3, make(R) {
      const a = R.step(1.5, 4, 0.5), b = R.step(1.5, 4, 0.5), [nm, cv] = R.pick([['monatomic', 1.5], ['diatomic', 2.5]]), W = (a - 1) * (b - 1), Qin = cv * (a - 1) + (cv + 1) * a * (b - 1), eta = W / Qin * 100;
      return N(`A ${nm} ideal gas goes round a rectangle on a pV diagram: from (p₀, V₀) to (${f(a)}p₀, V₀) at constant volume, to (${f(a)}p₀, ${f(b)}V₀) at constant pressure, to (p₀, ${f(b)}V₀) at constant volume, and back to (p₀, V₀). What is its efficiency, in per cent?`, eta, '%',
        [`Net work = area = (${f(a)} − 1)(${f(b)} − 1)p₀V₀ = ${s3(W)}p₀V₀`, `Heat in: constant volume ${f(cv)} × ${f(a - 1)}p₀V₀ = ${s3(cv * (a - 1))}p₀V₀; constant pressure ${f(cv + 1)} × ${f(a)} × ${f(b - 1)}p₀V₀ = ${s3((cv + 1) * a * (b - 1))}p₀V₀`, `η = ${s3(W)} / ${s3(Qin)} = ${ans(eta, '%')}`], 'Efficiency is net work over the heat taken in, counting only the stages where heat flows in.');
    } },
    { d: 3, make(R) {
      const n = R.step(0.1, 3, 0.1), r = R.pick([0.25, 0.4, 0.5, 2, 2.5, 3, 4, 5]), how = R.pick(['slowly at constant temperature', 'freely into a vacuum in an insulated container', 'slowly at constant temperature']), dS = n * Rm * Math.log(r);
      if (r < 1) return N(`${AN(n)} mol sample of ideal gas is compressed slowly at constant temperature to ${f(r)} of its starting volume. What is the change in the entropy of the gas?`, dS, 'J/K',
        ['ΔS = nR ln(V₂/V₁)', `= ${f(n)} × 8.31 × ln ${f(r)}`, `= −${ans(-dS, 'J/K')}`], 'Squeezing a gas at constant temperature lowers its entropy; heat carries the entropy out.');
      return N(`${AN(n)} mol sample of ideal gas expands ${how} until its volume is ${f(r)} times larger. What is the change in the entropy of the gas?`, dS, 'J/K',
        [how.includes('vacuum') ? 'Free expansion: no heat or work, so T is unchanged. Entropy is a function of state, so use the reversible isothermal path' : 'Isothermal: ΔS = Q/T = nR ln(V₂/V₁)', `ΔS = ${f(n)} × 8.31 × ln ${f(r)}`, `= ${ans(dS, 'J/K')}`], 'For an ideal gas at fixed temperature, ΔS = nR ln(V₂/V₁) whatever the path.');
    } },
    { d: 3, make(R) {
      const n = R.step(0.1, 2, 0.1), [nm, cv, gm] = R.pick([['monatomic', 1.5, 5 / 3], ['diatomic', 2.5, 1.4]]), T1 = R.int(250, 500), r = R.step(1.5, 8, 0.5), T2 = T1 * Math.pow(r, 1 - gm), W = n * cv * Rm * (T1 - T2);
      return N(`${AN(n)} mol sample of ${nm} ideal gas at ${f(T1)} K expands reversibly and adiabatically until its volume is ${f(r)} times larger. How much work does it do?`, W, 'J',
        [`TV^(γ−1) is constant: T₂ = ${f(T1)} × ${f(r)}^(−${s3(gm - 1, 3)}) = ${s3(T2)} K`, 'No heat flows, so W = −ΔU = nC_v(T₁ − T₂)', `W = ${f(n)} × ${f(cv)} × 8.31 × ${s3(T1 - T2)} = ${ans(W, 'J')}`], 'In an adiabatic expansion the work comes entirely out of the internal energy.');
    } },
    { d: 3, make(R) {
      const r = R.step(5, 20, 0.5), [gm, gs] = R.pick([[1.4, '1.40'], [1.35, '1.35'], [1.3, '1.30']]), eta = (1 - Math.pow(r, 1 - gm)) * 100;
      return N(`An engine follows the Otto cycle, two adiabats and two constant-volume stages, with compression ratio ${f(r)} and γ = ${gs}. Its efficiency is 1 − r^(1−γ). What is it, in per cent?`, eta, '%',
        ['η = 1 − r^(1−γ)', `= 1 − ${f(r)}^(−${s3(gm - 1, 2)})`, `= ${ans(eta, '%')}`], 'A higher compression ratio raises the efficiency of the Otto cycle.');
    } },
    facts(3, [
      { q: 'Why can no engine between two reservoirs beat the Carnot efficiency?', a: 'Combined with a reversed Carnot engine, it would move heat from cold to hot with no other effect', x: ['Because the working gas would have to be monatomic', 'Because friction can never be removed', 'Because energy would not be conserved'] },
      { q: 'An ideal gas doubles its volume once by free expansion and once slowly at constant temperature. The entropy change of the gas is', a: 'the same in both cases', x: ['larger for the slow expansion', 'larger for the free expansion', 'zero for the free expansion'] },
      { q: 'In a reversible adiabatic expansion, the entropy of the gas', a: 'stays the same', x: ['rises', 'falls', 'rises by nR ln(V₂/V₁)'] },
      { q: 'On a pV diagram through the same point, an adiabat is', a: 'steeper than an isotherm', x: ['less steep than an isotherm', 'the same as an isotherm', 'a horizontal line'] },
      { q: 'A heat pump has a COP of 5. For every 1 J of electrical energy it delivers', a: '5 J of heat, 4 J of it drawn from outside', x: ['5 J of heat, all from the electricity', '1 J of heat', '4 J of heat'] },
      { q: 'A cycle takes in heat over a range of temperatures. Its efficiency compared with a Carnot engine between its extreme temperatures is', a: 'lower, because heat is not all taken in at the highest temperature', x: ['higher', 'the same', 'higher if the gas is diatomic'] },
      { q: 'The heat capacity of a diatomic gas rises at very high temperatures because', a: 'the molecules start to vibrate, adding more energy terms', x: ['the molecules split into atoms first', 'the gas stops being ideal', 'the rotations stop'] },
      { q: 'In a Carnot cycle, the ratio Q_h/Q_c of heat taken in to heat rejected equals', a: 'T_h/T_c', x: ['T_c/T_h', '(T_h − T_c)/T_h', '1'] }
    ], 'The second law and entropy limit what any engine, refrigerator or heat pump can do.')
  ]);
