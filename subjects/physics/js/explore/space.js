/* Twistor — Explore scenes: space, the Earth, and nuclear and quantum physics (kinds orbit, sky, cosmo, earth,
   climate, nuc). */
(function () {
  'use strict';
  const FX = window.FreshExplore, { add, sub, scl, dot, cross, len, norm } = FX.v, { clamp, lerp, PI, TAU } = FX.m, N = FX.n, SF = FX.sf, I = (s) => `<i>${s}</i>`;
  const rad = (d) => (d * PI) / 180, deg = (r) => (r * 180) / PI;
  const H = 6.63e-34, C = 3e8, QE = 1.6e-19, ME = 9.11e-31, SIGMA = 5.67e-8, LSUN = 3.83e26, RSUN = 6.96e8, LY = 9.46e15;
  const graph = (g, o) => { const fr = FX.frame(o); g.axes(fr, Object.assign({ tx: o.tx, ty: o.ty }, o.ax || {})); return fr; };
  /* a visible wavelength (nm) as a colour; outside the visible band, a dim violet or red */
  const wlColour = (nm) => { if (nm < 380) return '#9a7bff'; if (nm > 750) return '#c0504a'; const st = [[380, [130, 80, 255]], [440, [70, 90, 255]], [490, [60, 200, 255]], [530, [80, 230, 110]], [580, [255, 225, 70]], [620, [255, 140, 60]], [700, [255, 60, 60]], [750, [200, 40, 40]]]; for (let i = 1; i < st.length; i++) if (nm <= st[i][0]) { const t = (nm - st[i - 1][0]) / (st[i][0] - st[i - 1][0]), c = st[i - 1][1].map((v, k) => Math.round(lerp(v, st[i][1][k], t))); return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join(''); } return '#ff3c3c'; };
  const starColour = (T) => (T < 3700 ? '#ff8a5c' : T < 5200 ? '#ffc27a' : T < 6000 ? '#fff0a0' : T < 7500 ? '#f4f4ff' : T < 10000 ? '#c8d8ff' : '#9fb8ff');

  /* ================= orbits ================= */
  const keplerE = (M, e) => { let E = e < 0.8 ? M : PI; for (let i = 0; i < 12; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); return E; };
  FX.def('orbit', {
    p(sc) { return (sc.o || {}).m === 'cannon' ? [['v', 'launch speed', 3, 12, 0.05, 6, 'km/s']] : [['a', 'semi-major axis', 0.4, 30, 0.1, 1, 'AU'], ['e', 'eccentricity', 0, 0.9, 0.01, 0.45]]; },
    anim: true,
    view: (sc) => ((sc.o || {}).m === 'cannon' ? { yaw: 0.15, pitch: 0.2, r: 3.6 } : { yaw: 0.3, pitch: 0.75, r: 3.6 }),
    build(g, S) {
      const P = S.P, t = S.t;
      if (S.o.m === 'cannon') {
        /* Newton’s cannon on a high mountain: fire faster and the ground curves away before the ball can land */
        const Re = 6371, mu = 398600, r0 = Re * 1.04, v = P.v, h = r0 * v, en = (v * v) / 2 - mu / r0, e = Math.sqrt(Math.max(0, 1 + (2 * en * h * h) / (mu * mu))), p = (h * h) / mu, vc = Math.sqrt(mu / r0), apo = v < vc;
        const Rw = 1.2, k = Rw / Re, rOf = (ps) => p / (1 + e * Math.cos(ps + (apo ? PI : 0)));
        g.sph([0, 0, 0], Rw, 'b', { a: 0.45 }, 8, 12); g.l([0, Rw, 0], [0, Rw * 1.04, 0], 'g', { w: 2 }); g.l([-0.15, Rw * 0.99, 0], [0, Rw * 1.04, 0], 'g', {}); g.l([0.15, Rw * 0.99, 0], [0, Rw * 1.04, 0], 'g', {});
        const pts = []; let hit = null, maxPs = TAU;
        for (let i = 0; i <= 720; i++) { const ps = (i / 720) * maxPs, r = rOf(ps); if (!(r > 0) || r * k > 4.6) break; const ph = PI / 2 - ps, q = [r * k * Math.cos(ph), r * k * Math.sin(ph), 0]; pts.push(q); if (r < Re && i > 0) { hit = q; break; } }
        g.pl(pts, 'c', { w: 1.6 }); if (hit) g.pt(hit, 'e', 5);
        const n = pts.length, u = (t * 0.25) % 1.3, j = Math.min(n - 1, Math.floor(u * n)); if (n) g.pt(pts[j], 'c', 6);
        S.mem.state = v >= Math.sqrt(2) * vc ? 'esc' : apo ? (hit ? 'fall' : 'orbit') : 'orbit'; S.mem.vc = vc; return;
      }
      /* a planet round the Sun: Kepler’s laws */
      const e = P.e, A = 2.3, B = A * Math.sqrt(1 - e * e), cx = -A * e, Tv = 8, M = ((t / Tv) % 1) * TAU, E = keplerE(M, e);
      const pos = (EE) => [cx + A * Math.cos(EE), 0, B * Math.sin(EE)];
      g.cv(pos, 0, TAU, 160, 'a', { a: 0.6 }); g.sph([0, 0, 0], 0.22, 'c', { a: 0.8 }, 5, 6);
      /* equal times, equal areas: wedges swept in each twelfth of a year */
      for (let k = 0; k < 12; k += 2) { const E0 = keplerE((k / 12) * TAU, e), E1 = keplerE(((k + 1) / 12) * TAU, e), pts = [[0, 0, 0]]; for (let i = 0; i <= 12; i++) pts.push(pos(lerp(E0, E1 > E0 ? E1 : E1 + TAU, i / 12))); g.face(pts, 'b', 0.16); }
      const p = pos(E); g.pt(p, 'b', 6); g.l([0, 0, 0], p, 'b', { a: 0.5 });
      g.tx(pos(0), 'perihelion', 'g', { size: 10, dy: -12 }); g.tx(pos(PI), 'aphelion', 'g', { size: 10, dy: -12 });
    },
    read(S) {
      const P = S.P;
      if (S.o.m === 'cannon') { const st = S.mem.state, vc = S.mem.vc; return `${N(P.v, 2)} km/s: ${st === 'fall' ? 'it falls back to the ground, further away the faster it goes' : st === 'esc' ? 'faster than the escape speed (about 11 km/s here): it never comes back' : 'an orbit! It is still falling all the time, but the Earth’s surface curves away just as fast'} · circular orbit at this height: ${N(vc, 2)} km/s · gravity is the only force, always towards the centre of the Earth`; }
      const a = P.a, e = P.e, T = Math.pow(a, 1.5), GM = 1.327e20, am = a * 1.496e11, vp = Math.sqrt((GM * (1 + e)) / (am * (1 - e))), va = Math.sqrt((GM * (1 - e)) / (am * (1 + e)));
      return `An ellipse with the Sun at one focus · it sweeps out equal areas in equal times (the shaded wedges), so it is fastest nearest the Sun: ${N(vp / 1000, 1)} km/s at perihelion, ${N(va / 1000, 1)} km/s at aphelion · period ${I('T')} = ${I('a')}<sup>3/2</sup> = ${N(T, 2)} years (Kepler’s third law, ${I('a')} in AU) · mean orbital speed about 2π${I('r')}/${I('T')} = ${N((TAU * am) / (T * 3.156e7) / 1000, 1)} km/s`;
    }
  });

  /* ================= the Earth, the Moon and the Sun ================= */
  const PLAN = [['Mercury', 0.39], ['Venus', 0.72], ['Earth', 1], ['Mars', 1.52], ['Jupiter', 5.2], ['Saturn', 9.58], ['Uranus', 19.2], ['Neptune', 30.1]];
  const LIFE = { sun: [['nebula', 'a cloud of dust and gas pulled together by gravity'], ['protostar', 'it heats up as it collapses'], ['main sequence', 'hydrogen fuses into helium in the core; the outward pressure balances gravity for about 10 billion years'], ['red giant', 'the core’s hydrogen runs out; it swells and cools on the outside'], ['planetary nebula', 'the outer layers drift away'], ['white dwarf', 'the hot, dense core left behind slowly cools']], big: [['nebula', 'a cloud of dust and gas pulled together by gravity'], ['protostar', 'it heats up as it collapses'], ['main sequence', 'hydrogen fusion, much faster and hotter: a few million years'], ['red supergiant', 'it swells enormously and fuses heavier elements up to iron'], ['supernova', 'the core collapses and the star explodes, making elements heavier than iron'], ['neutron star or black hole', 'the core left behind: a neutron star, or a black hole if it is massive enough']] };
  FX.def('sky', {
    p(sc) {
      const m = (sc.o || {}).m;
      return { seasons: [['mo', 'month', 0, 12, 0.05, 5.7], ['lat', 'your latitude', -66, 66, 1, 52, '°']], phases: [['d', 'days after new moon', 0, 29.5, 0.1, 9]], tides: [['ang', 'angle between Sun and Moon', 0, 180, 1, 0, '°']], system: [], life: [['s', 'stage', 0, 5, 1, 2]] }[m] || [];
    },
    ch(sc) {
      const m = (sc.o || {}).m;
      if (m === 'tides') return [['show', 'Show', [['tide', 'the tides'], ['ecl', 'eclipses']], 'tide']];
      if (m === 'system') return [['sc', 'Scale', [['sol', 'the Solar System'], ['gal', 'our galaxy']], 'sol']];
      if (m === 'life') return [['mass', 'A star', [['sun', 'like the Sun'], ['big', 'many times heavier']], 'sun']];
      return [];
    },
    anim: true,
    view: (sc) => ({ seasons: { yaw: 0.35, pitch: 0.42, r: 3.8 }, phases: { yaw: 0.2, pitch: 1.05, r: 3.6 }, tides: { yaw: 0.3, pitch: 0.9, r: 3.6 }, system: { yaw: 0.35, pitch: 0.6, r: 4.2 }, life: { yaw: 0.2, pitch: 0.25, r: 4 } }[(sc.o || {}).m] || {}),
    build(g, S) { SKY[S.o.m](g, S); },
    read(S) { return SKYR[S.o.m](S); }
  });
  const tilt = rad(23.44), NAX = [-Math.sin(tilt), Math.cos(tilt), 0];
  const SKY = {
    seasons(g, S) {
      const P = S.P, nu = (TAU * (P.mo - 5.67)) / 12, R = 2.6, E = [R * Math.cos(nu), 0, -R * Math.sin(nu)], s = norm(scl(E, -1));
      g.sph([0, 0, 0], 0.4, 'c', { a: 0.8 }, 6, 8); g.ring([0, 0, 0], [0, 1, 0], R, 'g', { a: 0.4, d: 1 }, 120);
      const r = 0.55; g.sph(E, r, 'b', { a: 0.35 }, 6, 10); g.l(sub(E, scl(NAX, 0.9)), add(E, scl(NAX, 0.9)), 'ink', { w: 1.4 }); g.tx(add(E, scl(NAX, 1.05)), 'N', 'ink', { size: 11 });
      /* the equator and your latitude, and the line between day and night */
      g.ring(E, NAX, r, 'b', { w: 1.2 }, 48); const la = rad(P.lat); g.ring(add(E, scl(NAX, r * Math.sin(la))), NAX, r * Math.cos(la), 'd', { w: 1.6 }, 48);
      g.ring(E, s, r * 1.01, 'c', { w: 1.4 }, 60);
      const night = []; const [u, v] = [norm(cross(s, [0, 1, 0])), norm(cross(s, norm(cross(s, [0, 1, 0]))))]; for (let i = 0; i <= 40; i++) { const a = (i / 40) * TAU; night.push(add(sub(E, scl(s, 0.02)), add(scl(u, r * Math.cos(a)), scl(v, r * Math.sin(a))))); } g.face(night, 'ink', 0.08);
      g.l([0, 0, 0], E, 'c', { a: 0.25, d: 1 });
      S.mem.dec = Math.asin(dot(NAX, s));
    },
    phases(g, S) {
      const P = S.P, al = (TAU * P.d) / 29.53, Rm = 2.1, M = [Rm * Math.cos(al), 0, -Rm * Math.sin(al)], sun = [1, 0, 0];
      /* sunlight from the right: always half of the Moon is lit */
      for (let k = -2; k <= 2; k++) g.ar([4.2, 0, k * 0.6], [3.3, 0, k * 0.6], 'c', { a: 0.5, h: 0.15 });
      g.tx([3.8, 0.35, 0], 'sunlight', 'c', { size: 10 });
      g.sph([0, 0, 0], 0.45, 'b', { a: 0.45 }, 6, 10); g.ring([0, 0, 0], [0, 1, 0], Rm, 'g', { a: 0.4, d: 1 }, 100);
      const r = 0.26; g.sph(M, r, 'g', { a: 0.4 }, 4, 6); const lit = []; const [u, v] = [[0, 1, 0], [0, 0, 1]]; for (let i = 0; i <= 30; i++) { const a = -PI / 2 + (i / 30) * PI; lit.push(add(M, add(scl(sun, r * Math.cos(a)), scl(u, r * Math.sin(a))))); } g.face(lit, 'c', 0.5);
      for (let i = 0; i <= 30; i++) { const a = -PI / 2 + (i / 30) * PI; lit[i] = add(M, add(scl(sun, r * Math.cos(a)), scl(v, r * Math.sin(a)))); } g.face(lit, 'c', 0.5);
      /* the Moon as seen from the Earth: the lit fraction is (1 − cos α)/2, α the angle from new moon */
      const k = (1 - Math.cos(al)) / 2, cen = [-2.9, 1.2, 1.2], rr = 0.5, wax = Math.sin(al) >= 0;
      g.ring(cen, [0, 1, 0], rr, 'g', { a: 0.5 }, 40);
      const pts = []; for (let i = 0; i <= 30; i++) { const a = -PI / 2 + (i / 30) * PI; pts.push(add(cen, [(wax ? 1 : -1) * rr * Math.cos(a), 0, rr * Math.sin(a)])); } for (let i = 30; i >= 0; i--) { const a = -PI / 2 + (i / 30) * PI; pts.push(add(cen, [(wax ? 1 : -1) * rr * (1 - 2 * k) * Math.cos(a), 0, rr * Math.sin(a)])); } g.face(pts, 'c', 0.85);
      g.tx(add(cen, [0, 0.2, -0.75]), 'seen from Earth', 'g', { size: 10 });
      S.mem.k = k; S.mem.al = al;
    },
    tides(g, S) {
      const P = S.P, t = S.t;
      if (P.show === 'ecl') {
        /* side on: the Sun, the Earth and its shadow, the Moon on its slightly tilted orbit */
        g.sph([-3.6, 0, 0], 0.9, 'c', { a: 0.6 }, 5, 8); const Ec = [0, 0, 0]; g.sph(Ec, 0.35, 'b', { a: 0.6 }, 5, 8);
        g.l([-3.6, 0.9, 0], [3.4, -0.25, 0], 'g', { d: 1, a: 0.4 }); g.l([-3.6, -0.9, 0], [3.4, 0.25, 0], 'g', { d: 1, a: 0.4 }); g.face([[0, 0.35, 0], [2.3, 0, 0], [0, -0.35, 0]], 'ink', 0.12);
        const th = (t * 0.35) % TAU, incl = rad(5) * 5, M = [1.6 * Math.cos(th), 1.6 * Math.sin(th) * Math.sin(incl) * 0.6, 1.6 * Math.sin(th) * Math.cos(incl)]; g.ring(Ec, [0, Math.cos(incl), -Math.sin(incl) * 0.6], 1.6, 'g', { a: 0.35 }, 80); g.sph(M, 0.12, 'g', { a: 0.9 }, 4, 6);
        const inShadow = M[0] > 0 && Math.abs(M[1]) < 0.3 * (1 - M[0] / 2.3) && Math.abs(M[2]) < 0.3; const blocks = M[0] < 0 && Math.abs(M[1]) < 0.18 && Math.abs(M[2]) < 0.18;
        if (inShadow) g.tx(add(M, [0, 0.3, 0]), 'lunar eclipse', 'e', { size: 11 }); if (blocks) g.tx(add(M, [0, 0.3, 0]), 'solar eclipse', 'e', { size: 11 });
        S.mem.ecl = inShadow ? 'lunar' : blocks ? 'solar' : ''; return;
      }
      /* the oceans stretched into two bulges, by the Moon and (less) by the Sun */
      const thm = t * 0.25, ths = thm + rad(P.ang), Am = 0.32, As = 0.15, R = 0.9;
      g.sph([0, 0, 0], R * 0.97, 'b', { a: 0.35 }, 6, 10);
      g.cv((q) => { const r = R + Am * (0.5 + 0.5 * Math.cos(2 * (q - thm))) + As * (0.5 + 0.5 * Math.cos(2 * (q - ths))); return [r * Math.cos(q), 0, -r * Math.sin(q)]; }, 0, TAU, 160, 'a', { w: 2 });
      const M = [2.7 * Math.cos(thm), 0, -2.7 * Math.sin(thm)], Sd = [Math.cos(ths), 0, -Math.sin(ths)]; g.sph(M, 0.25, 'g', { a: 0.8 }, 4, 6); g.tx(add(M, [0, 0.4, 0]), 'Moon', 'g', { size: 10 });
      g.ar(scl(Sd, 4), scl(Sd, 3.2), 'c', { w: 1.6 }); g.tx(add(scl(Sd, 4.2), [0, 0.3, 0]), 'to the Sun', 'c', { size: 10 });
    },
    system(g, S) {
      const t = S.t;
      if (S.P.sc === 'gal') {
        /* a spiral galaxy of about 100 billion stars; the Sun is two thirds of the way out */
        const rng = FX.rng(21); for (let i = 0; i < 700; i++) { const arm = i % 2, r = 0.15 + 3.4 * Math.pow(rng(), 0.8), th = arm * PI + r * 1.6 + (rng() - 0.5) * 0.7 + t * 0.03, y = (rng() - 0.5) * 0.12 * (1.4 - r / 3.6); g.pt([r * Math.cos(th), y, r * Math.sin(th)], rng() < 0.15 ? 'c' : 'a', 1.6, { a: 0.7 }); }
        g.sph([0, 0, 0], 0.35, 'c', { a: 0.3 }, 4, 6); const sp = [2.3 * Math.cos(0.8 + t * 0.03), 0, 2.3 * Math.sin(0.8 + t * 0.03)]; g.pt(sp, 'e', 5); g.tx(add(sp, [0, 0.3, 0]), 'the Sun', 'e', { size: 11 });
        return;
      }
      g.sph([0, 0, 0], 0.28, 'c', { a: 0.8 }, 5, 6);
      PLAN.forEach(([n, a], k) => { const r = 0.5 + 0.75 * Math.pow(a, 0.45), T = Math.pow(a, 1.5), th = (t * 0.6 * TAU) / (6 * T) + k; g.ring([0, 0, 0], [0, 1, 0], r, 'g', { a: 0.3 }, 96); const p = [r * Math.cos(th), 0, r * Math.sin(th)]; g.pt(p, k === 2 ? 'b' : k > 3 ? 'c' : 'a', k > 3 ? 5 : 3.5); g.tx(add(p, [0, 0.22, 0]), n, 'g', { size: 9 }); });
    },
    life(g, S) {
      const P = S.P, L = LIFE[P.mass], t = S.t, big = P.mass === 'big', s = P.s;
      const look = big ? [[0.9, '#8e95a7'], [0.35, '#ffb070'], [0.4, '#a8c4ff'], [1.3, '#ff6b4a'], [1.1, '#ffd84a'], [0.12, '#e9ecf3']] : [[0.9, '#8e95a7'], [0.3, '#ffb070'], [0.32, '#fff0a0'], [0.95, '#ff8a5c'], [0.8, '#9fdcc0'], [0.1, '#f4f4ff']];
      L.forEach(([n], k) => { const x = -3.4 + k * 1.36, on = k === s, [r0, col] = look[k], r = on ? r0 * 1.2 : r0 * 0.5;
        if (k === 0 || (k === 4 && !big)) { const rng = FX.rng(k + 3); for (let i = 0; i < (on ? 80 : 30); i++) { const a = rng() * TAU, b = Math.acos(2 * rng() - 1), rr = r * (k === 4 ? 0.85 + 0.15 * rng() : Math.sqrt(rng())); g.pt([x + rr * Math.sin(b) * Math.cos(a + t * 0.1), rr * Math.cos(b), rr * Math.sin(b) * Math.sin(a + t * 0.1)], col, 1.8, { a: on ? 0.9 : 0.5 }); } if (k === 4) g.sph([x, 0, 0], 0.06, '#f4f4ff', {}, 3, 4); }
        else if (k === 4 && big) { for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU, b = (i % 3) * 0.6; g.l([x, 0, 0], [x + r * Math.cos(a) * Math.cos(b), r * Math.sin(a), r * Math.cos(a) * Math.sin(b)], col, { a: on ? 0.9 : 0.4 }); } }
        else g.sph([x, 0, 0], r, col, { a: on ? 0.85 : 0.4 }, on ? 7 : 4, on ? 10 : 6);
        g.tx([x, k % 2 ? -1.85 : -1.55, 0], n, on ? 'ink' : 'g', { size: on ? 11 : 9 }); if (k < 5) g.ar([x + 0.45, -1.2, 0], [x + 0.9, -1.2, 0], 'g', { a: 0.4, h: 0.1 }); });
    }
  };
  const SKYR = {
    seasons(S) {
      const P = S.P, d = S.mem.dec, la = rad(P.lat), c = -Math.tan(la) * Math.tan(d), hrs = c <= -1 ? 24 : c >= 1 ? 0 : (2 * deg(Math.acos(c))) / 15;
      const mon = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][Math.min(11, Math.floor(P.mo))];
      return `${mon}: the Sun is overhead at ${N(Math.abs(deg(d)), 1)}° ${d >= 0 ? 'north' : 'south'} · at ${N(Math.abs(P.lat), 0)}° ${P.lat >= 0 ? 'N' : 'S'} (the violet ring) the day lasts ${N(hrs, 1)} hours · the axis stays tilted 23.4° the same way in space, so each half of the Earth leans towards the Sun for half the year: longer days and higher Sun make summer · the Earth turns once a day (day and night) and goes round the Sun once a year`;
    },
    phases(S) { const k = S.mem.k, a = deg(S.mem.al) % 360, names = [[10, 'new moon'], [80, 'waxing crescent'], [100, 'first quarter'], [170, 'waxing gibbous'], [190, 'full moon'], [260, 'waning gibbous'], [280, 'last quarter'], [350, 'waning crescent'], [361, 'new moon']]; const n = names.find(([lim]) => a < lim)[1]; return `<b>${n}</b>: ${N(k * 100, 0)}% of the side facing us is lit · the Sun always lights half of the Moon; as the Moon orbits (29.5 days from new moon to new moon) we see a different part of that lit half · the Moon shines only by reflected sunlight`; },
    tides(S) { const P = S.P; if (P.show === 'ecl') return `${S.mem.ecl === 'lunar' ? 'Lunar eclipse: the Moon is in the Earth’s shadow' : S.mem.ecl === 'solar' ? 'Solar eclipse: the Moon is between the Sun and the Earth, and its shadow falls on the Earth' : 'No eclipse this time'} · the Moon’s orbit is tilted about 5° (drawn larger), so most months it passes above or below the shadow: eclipses need the Sun, Earth and Moon in a straight line`; const a = P.ang % 180; return `The Moon’s pull is stronger on the near side of the Earth and weaker on the far side, so the oceans bulge on both sides: two high tides a day as the Earth turns · ${a < 15 || a > 165 ? 'Sun and Moon in line: their bulges add, spring tides (biggest range)' : a > 75 && a < 105 ? 'Sun and Moon at right angles: neap tides (smallest range)' : 'between spring and neap tides'}`; },
    system(S) { if (S.P.sc === 'gal') return 'The Milky Way: a spiral galaxy about 100 000 light-years across with over 100 billion stars; the Sun is one of them, about 26 000 light-years from the centre · the Universe holds billions of galaxies'; return 'Eight planets on almost circular orbits, all in nearly the same plane (distances squeezed to fit) · the further out, the longer the year: Mercury 88 days, Neptune 165 years · light takes 8.3 minutes from the Sun to the Earth, and 4.2 years from the nearest other star'; },
    life(S) { const P = S.P, [n, d] = LIFE[P.mass][P.s]; return `<b>${n}</b>: ${d}${P.s === 2 ? ' · stable: the inward pull of gravity is balanced by the outward pressure from fusion' : ''} · ${P.mass === 'sun' ? 'a star like the Sun ends as a white dwarf' : 'a star many times heavier ends in a supernova'}`; }
  };

  /* ================= the Universe ================= */
  FX.def('cosmo', {
    p(sc) { return (sc.o || {}).m === 'flux' ? [['T', 'surface temperature', 3000, 30000, 100, 5800, 'K'], ['r', 'radius', 0.1, 100, 0.1, 1, '× the Sun'], ['d', 'distance', 1, 1000, 1, 10, 'light-years']] : [['d', 'distance of a galaxy', 10, 1000, 10, 300, 'Mpc']]; },
    anim: true,
    view: (sc) => ((sc.o || {}).m === 'flux' ? { yaw: 0.35, pitch: 0.25, r: 3.8 } : { yaw: 0.45, pitch: 0.35, r: 3.8 }),
    build(g, S) {
      const P = S.P, t = S.t;
      if (S.o.m === 'flux') {
        /* the same light spread over bigger and bigger spheres: four times the area at twice the distance */
        const col = starColour(P.T); g.sph([-2.6, 0, 0], 0.18 + 0.1 * Math.log10(1 + P.r * 10), col, { a: 0.9 }, 5, 8);
        [1, 2, 3].forEach((k) => { const r = 0.75 * k; g.cv((a) => [-2.6 + r * Math.cos(a), r * Math.sin(a), 0], -0.5, 0.5, 30, 'g', { a: 0.6 }); const s = 0.22 * k; g.face([[-2.6 + r, -s, -s], [-2.6 + r, s, -s], [-2.6 + r, s, s], [-2.6 + r, -s, s]], 'c', 0.35 / (k * k)); g.pl([[-2.6 + r, -s, -s], [-2.6 + r, s, -s], [-2.6 + r, s, s], [-2.6 + r, -s, s], [-2.6 + r, -s, -s]], 'c', { a: 0.7 }); g.tx([-2.6 + r, s + 0.25, 0], `${k}d: ${k === 1 ? 'F' : 'F/' + k * k}`, 'c', { size: 10 }); });
        /* the spectrum: Planck’s law, peaking at λmax = 2.9 × 10⁻³/T */
        const fr = graph(g, { x: [100, 2000], y: [0, 1.1], w: 3, h: 2.2, at: [1.6, 0.2, 0], tx: 500, ty: 0.5, ax: { lab: { x: 'λ (nm)', y: '' }, noy: 1 } }), M = fr.M;
        const B = (nm) => { const l = nm * 1e-9; return 1 / (Math.pow(l, 5) * (Math.exp((H * C) / (l * 1.38e-23 * P.T)) - 1)); }, lm = 2.9e-3 / P.T * 1e9, Bm = B(clamp(lm, 50, 5000));
        for (let nm = 400; nm < 700; nm += 20) g.face([M(nm, 0), M(nm + 20, 0), M(nm + 20, 0.08), M(nm, 0.08)], wlColour(nm + 10), 0.6);
        g.cv((nm) => M(nm, Math.min(1.1, B(nm) / Bm)), 100, 2000, 200, 'a', { w: 1.6 }); if (lm < 2000) { g.l(M(lm, 0), M(lm, 1), 'd', { d: 1 }); g.tx(add(M(lm, 1), [0, 0.2, 0]), 'λmax', 'd', { size: 10 }); }
        return;
      }
      /* galaxies on a stretching grid: every one moves away from every other, faster the further it is */
      const a = 1 + 0.5 * ((t * 0.08) % 1), sp = 0.8 * a;
      for (let i = -2; i <= 2; i++) for (let j = -1; j <= 1; j++) for (let k = -2; k <= 2; k++) { const p = [i * sp, j * sp * 0.8, k * sp]; if (len(p) > 3.6) continue; g.pt(p, i === 0 && j === 0 && k === 0 ? 'c' : 'a', i === 0 && j === 0 && k === 0 ? 6 : 3); if (len(p) > 0.1 && j === 0) g.ar(p, add(p, scl(p, 0.18)), 'b', { a: 0.6, h: 0.1 }); }
      g.tx([0, 0.35, 0], 'us', 'c', { size: 10 });
      /* a galaxy’s spectrum: the same absorption lines, moved to longer wavelengths */
      const z = (2.2e-18 * P.d * 3.086e22) / C, fr = { x0: -3.2, x1: 0.2, y: -1.9 }, X = (nm) => lerp(fr.x0, fr.x1, (nm - 380) / 370);
      for (let nm = 380; nm < 750; nm += 10) g.face([[X(nm), fr.y, 1.6], [X(nm + 10), fr.y, 1.6], [X(nm + 10), fr.y + 0.35, 1.6], [X(nm), fr.y + 0.35, 1.6]], wlColour(nm + 5), 0.55);
      [410, 434, 486, 656].forEach((nm) => { g.l([X(nm), fr.y + 0.35, 1.6], [X(nm), fr.y + 0.5, 1.6], 'g', {}); const s = nm * (1 + z); if (s < 750) g.l([X(s), fr.y, 1.6], [X(s), fr.y + 0.35, 1.6], 'ink', { w: 2 }); });
      g.tx([X(565), fr.y + 0.75, 1.6], 'lines from a lab (grey) and from the galaxy (black)', 'g', { size: 9 });
      S.mem.z = z;
    },
    read(S) {
      const P = S.P;
      if (S.o.m === 'flux') { const L = 4 * PI * Math.pow(P.r * RSUN, 2) * SIGMA * Math.pow(P.T, 4), F = L / (4 * PI * Math.pow(P.d * LY, 2)); return `Stefan–Boltzmann: ${I('L')} = 4π${I('r')}²σ${I('T')}⁴ = ${SF(L, 3)} W (${SF(L / LSUN, 3)} × the Sun) · at ${N(P.d, 0)} light-years the radiant flux is ${I('F')} = ${I('L')}/(4π${I('d')}²) = ${SF(F, 3)} W/m² · Wien: λmax = 2.9 × 10⁻³/${I('T')} = ${N((2.9e-3 / P.T) * 1e9, 0)} nm · a standard candle: know ${I('L')}, measure ${I('F')}, work out ${I('d')}`; }
      const v = 2.2e-18 * P.d * 3.086e22; return `Hubble’s law: ${I('v')} = ${I('H')}₀${I('d')} = 2.2 × 10⁻¹⁸ s⁻¹ × ${N(P.d, 0)} Mpc = ${N(v / 1000, 0)} km/s · redshift Δλ/λ = ${I('v')}/${I('c')} = ${N(S.mem.z, 3)} · every galaxy sees every other moving away: space itself is stretching · run it backwards: everything was together about 1/${I('H')}₀ = 4.5 × 10¹⁷ s ≈ 14 billion years ago, the Big Bang · the cosmic microwave background is the light left from then, stretched to microwaves`;
    }
  });

  /* ================= inside the Earth, and the greenhouse effect ================= */
  FX.def('earth', {
    anim: true,
    view: { yaw: 0.85, pitch: 0.35, r: 3.6 },
    build(g, S) {
      const R = 2, t = S.t, layers = [[1, 'crust', 'g'], [0.99, 'mantle', 'e'], [0.546, 'outer core', 'c'], [0.19, 'inner core', '#fff0a0']];
      /* the globe with a quarter cut away */
      for (let i = 1; i < 8; i++) { const th = (i * PI) / 8, y = R * Math.cos(th), rr = R * Math.sin(th); g.ring([0, y, 0], [0, 1, 0], rr, 'b', { a: 0.4 }, 60, PI / 2, TAU); }
      for (let j = 1; j < 9; j++) { const ph = PI / 2 + (j / 9) * (1.5 * PI); g.cv((th) => [R * Math.sin(th) * Math.cos(ph), R * Math.cos(th), R * Math.sin(th) * Math.sin(ph)], 0, PI, 40, 'b', { a: 0.35 }); }
      layers.slice(1).forEach(([f, n, col]) => { const r = R * f, q1 = [], q2 = []; for (let i = 0; i <= 24; i++) { const th = (i / 24) * PI; q1.push([r * Math.sin(th), r * Math.cos(th), 0]); q2.push([0, r * Math.cos(th), r * Math.sin(th)]); } g.face([[0, -r, 0]].concat(q1), col, 0.22); g.face([[0, -r, 0]].concat(q2), col, 0.22); g.pl(q1, col, {}); g.pl(q2, col, {}); });
      g.tx([R * 0.78, 0.15, 0], 'mantle', 'e', { size: 10 }); g.tx([R * 0.38, 0.1, 0], 'outer core', 'c', { size: 10 }); g.tx([0.05, 0.05, 0.12], 'inner core', '#fff0a0', { size: 10 });
      /* convection in the mantle: hot rock rises slowly, spreads and sinks, dragging the plates */
      [[0.77, 0.62], [0.77, -0.62]].forEach(([rc, yc], k) => { for (let i = 0; i < 10; i++) { const u = (i / 10 + t * 0.05 * (k ? -1 : 1)) * TAU, p = [R * (rc + 0.12 * Math.cos(u)), R * (yc * 0.6 + 0.12 * Math.sin(u)), 0]; g.pt(p, i % 2 ? 'e' : 'c', 2.6); } });
      g.ar([R * 0.55, R * 0.86, 0], [R * 0.85, R * 0.55, 0], 'g', { h: 0.12 });
    },
    read() { return 'Crust: thin, solid rock · mantle: solid rock that flows very slowly, like hot wax · outer core: liquid iron and nickel · inner core: solid iron and nickel, as hot as the Sun’s surface · heat from the core drives slow convection currents in the mantle, which drag the tectonic plates a few centimetres a year: where they meet or rub, mountains, volcanoes and earthquakes'; }
  });
  FX.def('climate', {
    p: [['co2', 'carbon dioxide in the air', 180, 1000, 10, 420, 'ppm']],
    anim: true,
    view: { yaw: 0.25, pitch: 0.2, r: 3.8 },
    build(g, S) {
      const P = S.P, t = S.t, eps = clamp(0.77 + 0.051 * Math.log2(P.co2 / 280), 0.3, 0.98);
      g.face([[-3.4, -1.6, -1], [3.4, -1.6, -1], [3.4, -1.6, 1], [-3.4, -1.6, 1]], 'f', 0.18); g.l([-3.4, -1.6, 1], [3.4, -1.6, 1], 'f', {});
      g.face([[-3.4, 0.2, 1], [3.4, 0.2, 1], [3.4, 0.9, 1], [-3.4, 0.9, 1]], 'a', 0.1 + 0.25 * (eps - 0.6)); g.tx([3.2, 0.55, 1], 'greenhouse gases', 'a', { size: 10, al: 'r' });
      /* short-wave sunlight passes through; the ground sends infrared back up, and the gases absorb and re-emit part of it */
      for (let k = 0; k < 4; k++) { const x = -2.8 + k * 0.5, u = (t * 0.5 + k * 0.25) % 1; g.l([x, 2, 0], [x + 0.6, -1.6, 0], 'c', { a: 0.6 }); g.pt([lerp(x, x + 0.6, u), lerp(2, -1.6, u), 0], 'c', 3); }
      const wavy = (a, b, col, al) => { const d = sub(b, a), n = norm([-d[1], d[0], 0]); g.cv((u) => add(add(a, scl(d, u)), scl(n, 0.06 * Math.sin(u * 30 - t * 6))), 0, 1, 60, col, { a: al }); };
      for (let k = 0; k < 4; k++) { const x = 0.4 + k * 0.6; wavy([x, -1.55, 0], [x + 0.3, 0.2, 0], 'e', 0.8); if (k / 4 < eps) wavy([x + 0.35, 0.25, 0], [x + 0.6, -1.5, 0], 'e', 0.45); else wavy([x + 0.3, 0.25, 0], [x + 0.45, 2, 0], 'e', 0.6); }
      S.mem.eps = eps;
    },
    read(S) { const P = S.P, Ts = 255 * Math.pow(2 / (2 - S.mem.eps), 0.25); return `${N(P.co2, 0)} ppm of CO₂ (about 280 before industry, about 420 now) · in this one-layer model the surface settles at ${N(Ts - 273, 1)} °C (tuned to the warming of about 3 °C for doubled CO₂ that full climate models give) · sunlight (short wavelengths) passes through the air; the warm ground gives off infrared, which greenhouse gases absorb and send partly back down · air is about 78% nitrogen, 21% oxygen, 1% argon · climate is the average weather over decades`; }
  });

  /* ================= nuclear and quantum ================= */
  const METAL = { cs: [2.1, 'caesium'], na: [2.28, 'sodium'], zn: [4.3, 'zinc'], pt: [5.6, 'platinum'] };
  const semf = (A) => { const Z = A / (2 + 0.0153 * Math.pow(A, 2 / 3)); return (15.75 * A - 17.8 * Math.pow(A, 2 / 3) - (0.711 * Z * (Z - 1)) / Math.pow(A, 1 / 3) - (23.7 * (A - 2 * Z) ** 2) / A) / A; };
  FX.def('nuc', {
    p(sc) {
      return {
        decay: [['T', 'half-life', 1, 10, 0.5, 4, 's']],
        rutherford: [['E', 'energy of the α particles', 1, 10, 0.1, 5, 'MeV']],
        pen: [],
        quarks: [],
        photo: [['f', 'frequency of the light', 3, 15, 0.1, 9, '× 10¹⁴ Hz'], ['n', 'intensity', 1, 10, 1, 5]],
        levels: [['up', 'from level', 2, 6, 1, 3], ['lo', 'down to level', 1, 5, 1, 2]],
        be: [['A', 'nucleon number', 2, 240, 1, 56]],
        debroglie: [['V', 'accelerating voltage', 1, 10, 0.1, 4, 'kV']]
      }[(sc.o || {}).m] || [];
    },
    ch(sc) {
      const m = (sc.o || {}).m;
      if (m === 'pen') return [['r', 'Radiation', [['all', 'all three'], ['a', 'α'], ['b', 'β'], ['g', 'γ']], 'all'], ['fld', 'Magnetic field', [['off', 'off'], ['on', 'into the screen']], 'off']];
      if (m === 'quarks') return [['q', 'Show', [['p', 'a proton'], ['n', 'a neutron'], ['bm', 'β⁻ decay'], ['bp', 'β⁺ decay']], 'p']];
      if (m === 'photo') return [['met', 'Metal', Object.keys(METAL).map((k) => [k, METAL[k][1]]), 'zn']];
      return [];
    },
    onP(S, k) { if (S.o.m === 'levels' && (k === 'up' || k === 'lo')) { if (S.P.lo >= S.P.up) { if (k === 'up') S.P.lo = S.P.up - 1; else S.P.up = Math.min(6, S.P.lo + 1); if (S.P.lo >= S.P.up) S.P.lo = S.P.up - 1; return true; } } return false; },
    anim: true,
    view: (sc) => ({ decay: { yaw: 0.35, pitch: 0.3, r: 4 }, rutherford: { yaw: 0.15, pitch: 0.5, r: 3.8 }, pen: { yaw: 0.35, pitch: 0.35, r: 3.8 }, quarks: { yaw: 0.3, pitch: 0.25, r: 3.2 }, photo: { yaw: 0.35, pitch: 0.25, r: 3.8 }, levels: { yaw: 0.25, pitch: 0.2, r: 3.8 }, be: { yaw: 0.2, pitch: 0.12, r: 3.6 }, debroglie: { yaw: 0.6, pitch: 0.25, r: 3.8 } }[(sc.o || {}).m] || {}),
    build(g, S) { NU[S.o.m](g, S); },
    read(S) { return NR[S.o.m](S); }
  });
  const NU = {
    decay(g, S) {
      const P = S.P, loop = P.T * 5.5, tt = S.t % loop, rng = FX.rng(31), N0 = 432; let left = 0; const lam = Math.LN2 / P.T;
      /* each nucleus gets its own random life, −ln(u)/λ: nobody can say which goes next */
      for (let i = 0; i < 12; i++) for (let j = 0; j < 12; j++) for (let k = 0; k < 3; k++) { const life = -Math.log(1 - rng()) / lam, alive = tt < life; if (alive) left++; g.pt([-3.4 + i * 0.2, -1.2 + j * 0.2, -0.3 + k * 0.3], alive ? 'c' : 'g', alive ? 3 : 1.6, { a: alive ? 1 : 0.35 }); }
      const fr = graph(g, { x: [0, loop], y: [0, N0 * 1.05], w: 3, h: 2.6, at: [1.6, 0, 0], tx: P.T, ty: 100, ax: { lab: { x: 't (s)', y: 'N' } } }), M = fr.M;
      g.cv((x) => M(x, N0 * Math.exp(-lam * x)), 0, loop, 100, 'a', { a: 0.6 }); for (let k = 1; k <= 3; k++) { g.l(M(k * P.T, 0), M(k * P.T, N0 / 2 ** k), 'd', { d: 1, a: 0.5 }); g.l(M(0, N0 / 2 ** k), M(k * P.T, N0 / 2 ** k), 'd', { d: 1, a: 0.5 }); }
      g.pt(M(tt, left), 'c', 5); S.mem.left = left; S.mem.tt = tt; S.mem.lam = lam;
    },
    rutherford(g, S) {
      const P = S.P, d = (1.44 * 2 * 79) / P.E, a = d / 2 / 35, t = S.t;   // world units of 35 fm
      g.pt([0, 0, 0], 'e', 6); g.tx([0, -0.3, 0], 'gold nucleus', 'e', { size: 10 });
      [0.12, 0.25, 0.45, 0.8, 1.3, 2, 2.9].forEach((b, k) => [1, -1].forEach((sg) => {
        const phm = 2 * Math.atan(b / a), pts = [];
        for (let i = 1; i < 200; i++) { const ph = (i / 200) * phm, u = Math.sin(ph) / b - (a / (b * b)) * (1 - Math.cos(ph)); if (u <= 1e-4) continue; const r = 1 / u; if (r > 4.5) continue; pts.push([-r * Math.cos(ph), sg * r * Math.sin(ph), 0]); }
        g.pl(pts, 'a', { a: 0.75 }); const j = Math.floor(((t * 0.35 + k * 0.13) % 1) * pts.length); if (pts[j]) g.pt(pts[j], 'c', 3.5);
      }));
      g.ring([0, 0, 0], [0, 0, 1], a * 2, 'e', { d: 1, a: 0.4 }, 60); S.mem.d = d;
    },
    pen(g, S) {
      const P = S.P, t = S.t, fld = P.fld === 'on', show = (k) => P.r === 'all' || P.r === k;
      g.box([-3.5, -0.3, -0.3], [-3, 0.3, 0.3], 'g', {}); g.tx([-3.25, 0.55, 0], 'source', 'g', { size: 10 });
      const walls = [[-1, 0.02, 'paper'], [0.4, 0.1, 'aluminium (a few mm)'], [1.9, 0.35, 'lead (several cm)']]; walls.forEach(([x, w, n]) => { g.box([x, -1.2, -0.7], [x + w, 1.2, 0.7], 'g', { a: 0.6 }); g.tx([x + w / 2, 1.45, 0], n, 'g', { size: 9 }); });
      if (fld) for (let x = -2.6; x <= -1.4; x += 0.6) for (let y = -0.9; y <= 0.91; y += 0.6) g.tx([x, y, 0], '×', 'g', { size: 10, a: 0.6 });
      const lane = (k, y0, stopX, col, curve, size) => { const pts = []; for (let i = 0; i <= 60; i++) { const x = lerp(-3, stopX, i / 60); pts.push([x, y0 + (fld ? curve * (x + 3) ** 2 : 0), 0]); } g.pl(pts, col, { a: 0.5 }); for (let j = 0; j < 4; j++) { const u = ((t * 0.5 + j / 4) % 1), q = pts[Math.floor(u * 60)]; g.pt(q, col, size); } };
      if (show('a')) lane('a', 0.35, -1, 'e', 0.025, 4.5);
      if (show('b')) lane('b', 0, 0.4, 'b', -0.08, 2.6);
      if (show('g')) { const y0 = -0.35; g.cv((x) => [x, y0 + 0.06 * Math.sin(x * 14 - t * 8), 0], -3, 1.9, 160, 'd', { a: 0.8 }); g.cv((x) => [x, y0 + 0.03 * Math.sin(x * 14 - t * 8), 0], 2.25, 3.4, 60, 'd', { a: 0.4 }); }
    },
    quarks(g, S) {
      const P = S.P, t = S.t, q = P.q, u = 'e', dq = 'a';
      const spin = t * 0.6, pos = (k, r) => [r * Math.cos(spin + (k * TAU) / 3), r * Math.sin(spin + (k * TAU) / 3) * 0.5, r * Math.sin(spin + (k * TAU) / 3)];
      const show = (types, cen = [0, 0, 0]) => { g.sph(cen, 1.1, 'g', { a: 0.2 }, 5, 8); types.forEach((ty, k) => { const p = add(cen, pos(k, 0.5)); g.sph(p, 0.22, ty === 'u' ? u : dq, { a: 0.8 }, 4, 6); g.tx(add(p, [0, 0.38, 0]), ty === 'u' ? 'u +⅔' : 'd −⅓', ty === 'u' ? u : dq, { size: 11 }); }); };
      if (q === 'p') return show(['u', 'u', 'd']);
      if (q === 'n') return show(['u', 'd', 'd']);
      /* a decay: one quark changes flavour, and an electron (or positron) and a neutrino are made and leave */
      const tl = t % 4, k = clamp((tl - 1) / 2, 0, 1), bm = q === 'bm';
      show(bm ? (tl < 1 ? ['u', 'd', 'd'] : ['u', 'u', 'd']) : (tl < 1 ? ['u', 'u', 'd'] : ['u', 'd', 'd']), [-1, 0, 0]);
      if (tl >= 1) { const p1 = [-0.5 + k * 3.4, 0.4 + k * 0.8, 0], p2 = [-0.5 + k * 3.2, -0.4 - k * 0.9, 0]; g.pt(p1, 'b', 5); g.tx(add(p1, [0, 0.3, 0]), bm ? 'electron e⁻' : 'positron e⁺', 'b', { size: 10 }); g.pt(p2, 'g', 3.5); g.tx(add(p2, [0, -0.3, 0]), bm ? 'antineutrino' : 'neutrino', 'g', { size: 10 }); }
    },
    photo(g, S) {
      const P = S.P, t = S.t, f = P.f * 1e14, E = (H * f) / QE, [phi] = METAL[P.met], ke = E - phi, nm = (C / f) * 1e9, col = wlColour(nm);
      g.box([0.6, -1.2, -0.9], [0.8, 1.2, 0.9], 'g', {}); g.tx([0.7, 1.45, 0], METAL[P.met][1], 'g', { size: 10 });
      for (let k = 0; k < P.n; k++) { const y = -0.9 + (k / Math.max(1, P.n - 1)) * 1.8, z = ((k * 7) % 5) * 0.3 - 0.6; g.cv((x) => [x, y + 0.05 * Math.sin(x * 20 - t * 10), z], -3.2, 0.6, 80, col, { a: 0.6 }); }
      if (ke > 0) { const sp = 0.4 + 1.2 * Math.sqrt(ke); for (let k = 0; k < P.n; k++) { const u = ((t * sp * 0.4 + k * 0.17) % 1), y = -0.9 + (k / Math.max(1, P.n - 1)) * 1.8; g.pt([0.85 + u * 2.4, y + u * 0.5 * Math.sin(k), ((k * 7) % 5) * 0.3 - 0.6], 'b', 3.5); } }
      const fr = graph(g, { x: [0, 16], y: [-6, 4], w: 2.4, h: 2.2, at: [2.4, -0.2, -1.2], tx: 5, ty: 2, ax: { lab: { x: 'f (10¹⁴ Hz)', y: 'KEmax (eV)' } } }), M = fr.M;
      g.l(M(0, -phi), M(16, (H * 16e14) / QE - phi), 'a', { d: 1, a: 0.5 }); g.l(M((phi * QE) / H / 1e14, 0), M(16, (H * 16e14) / QE - phi), 'a', { w: 1.6 }); g.pt(M(P.f, Math.max(0, ke)), 'c', 5);
      S.mem.E = E; S.mem.ke = ke; S.mem.nm = nm;
    },
    levels(g, S) {
      const P = S.P, En = (n) => -13.6 / (n * n), Y = (E) => 1.7 + (E / 13.6) * 3.3;
      for (let n = 1; n <= 6; n++) { const y = Y(En(n)); g.l([-2.4, y, 0], [0.6, y, 0], n === P.up || n === P.lo ? 'ink' : 'g', { w: n === P.up || n === P.lo ? 1.6 : 1 }); g.tx([-2.6, y, 0], `n = ${n}`, 'g', { size: 10, al: 'r' }); g.tx([0.8, y, 0], `${N(En(n), 2)} eV`, 'g', { size: 10, al: 'l' }); }
      g.l([-2.4, Y(0), 0], [0.6, Y(0), 0], 'g', { d: 1, a: 0.5 }); g.tx([0.8, Y(0), 0], '0 eV (free)', 'g', { size: 10, al: 'l' });
      const dE = En(P.up) - En(P.lo), nm = (1240 / dE), col = wlColour(nm), t = S.t;
      g.ar([-0.8, Y(En(P.up)), 0], [-0.8, Y(En(P.lo)), 0], 'c', { w: 1.8, h: 0.14 });
      g.cv((u) => [-0.8 + u * 3.4, (Y(En(P.up)) + Y(En(P.lo))) / 2 + 0.08 * Math.sin(u * (2800 / nm) * 6 - t * 8), 0.3], 0, 1, 140, col, { w: 1.6 });
      /* the visible spectrum with this line on it */
      const X = (w) => lerp(-2.4, 2.6, (w - 380) / 370); for (let w = 380; w < 750; w += 10) g.face([[X(w), -2.05, 0], [X(w + 10), -2.05, 0], [X(w + 10), -1.8, 0], [X(w), -1.8, 0]], wlColour(w + 5), 0.25);
      if (nm >= 380 && nm <= 750) g.l([X(nm), -2.1, 0], [X(nm), -1.75, 0], col, { w: 3 });
      S.mem.dE = dE; S.mem.nm = nm;
    },
    be(g, S) {
      const P = S.P, fr = graph(g, { x: [0, 250], y: [0, 9.5], w: 6, h: 3.6, tx: 50, ty: 2, ax: { lab: { x: 'nucleon number A', y: 'B/A (MeV)' } } }), M = fr.M;
      g.cv((A) => M(A, semf(A)), 10, 245, 200, 'a', { w: 1.8 });
      [[2, 1.11, '²H'], [4, 7.07, '⁴He'], [6, 5.33, '⁶Li'], [12, 7.68, '¹²C'], [16, 7.98, '¹⁶O'], [56, 8.79, '⁵⁶Fe'], [235, 7.59, '²³⁵U']].forEach(([A, b, n]) => { g.pt(M(A, b), 'd', 3.5); g.tx(add(M(A, b), [0, 0.22, 0]), n, 'd', { size: 10 }); });
      g.ar(M(14, 4.5), M(50, 8.2), 'b', { h: 0.14 }); g.tx(M(26, 3.8), 'fusion', 'b', { size: 10 }); g.ar(M(235, 6.8), M(120, 8.1), 'c', { h: 0.14 }); g.tx(M(190, 6.2), 'fission', 'c', { size: 10 });
      const A = P.A, b = A < 12 ? null : semf(A); if (b) g.pt(M(A, b), 'c', 6); S.mem.b = b;
    },
    debroglie(g, S) {
      const P = S.P, lam = H / Math.sqrt(2 * ME * QE * P.V * 1000), L = 0.13, t = S.t;
      g.box([-3.4, -0.25, -0.25], [-2.6, 0.25, 0.25], 'g', {}); g.tx([-3, 0.5, 0], 'electron gun', 'g', { size: 10 });
      for (let k = 0; k < 8; k++) { const u = ((t * 0.8 + k / 8) % 1); g.pt([lerp(-2.6, 0, u), 0, 0], 'b', 2.5); }
      g.ring([0, 0, 0], [1, 0, 0], 0.3, 'g', {}, 30); g.tx([0, 0.5, 0], 'graphite', 'g', { size: 10 });
      g.ring([2.4, 0, 0], [1, 0, 0], 1.6, 'g', { a: 0.5 }, 72);
      /* rings where 2d sin θ = λ for graphite's two spacings; radius on the screen L tan 2θ */
      const rs = [0.213e-9, 0.123e-9].map((dd) => L * Math.tan(2 * Math.asin(lam / (2 * dd))));
      rs.forEach((r, k) => g.ring([2.4, 0, 0], [1, 0, 0], clamp(r * 60, 0.05, 1.55), 'b', { w: 2, a: 0.9 - k * 0.2 }, 72));
      S.mem.lam = lam; S.mem.rs = rs;
    }
  };
  const NR = {
    decay(S) { const P = S.P, n = S.mem.left; return `Each nucleus decays at random: no one can say which is next, but half of them go in each half-life (${N(P.T, 1)} s) · decay constant λ = ln 2/${I('T')}½ = ${N(S.mem.lam, 3)} s⁻¹ · now ${n} of 432 left, so the activity ${I('A')} = λ${I('N')} = ${N(S.mem.lam * n, 1)} decays a second · the curve ${I('N')} = ${I('N')}₀e<sup>−λt</sup> is followed better the more nuclei there are`; },
    rutherford(S) { const P = S.P, d = S.mem.d; return `α particles at ${N(P.E, 1)} MeV come no closer than ${N(d, 1)} fm head-on (where all their kinetic energy has become electric potential energy; dashed circle) · deflection: tan(θ/2) = ${I('d')}/(2${I('b')}), so only those aimed within a few nuclear widths turn back · in the foil almost all pass far from every nucleus and go straight through: the atom is mostly empty, with its positive charge and almost all its mass in a tiny nucleus`; },
    pen(S) { const P = S.P; return `α: two protons and two neutrons; strongly ionising, stopped by paper or a few cm of air · β: a fast electron; less ionising, stopped by a few mm of aluminium · γ: an electromagnetic wave; weakly ionising, only reduced by thick lead or concrete${P.fld === 'on' ? ' · in a magnetic field α and β curve opposite ways (β much more, being far lighter); γ is uncharged and goes straight' : ''}`; },
    quarks(S) { const q = S.P.q; return { p: 'Proton: up, up, down: ⅔ + ⅔ − ⅓ = +1 · a hadron (made of quarks), and a baryon (three quarks)', n: 'Neutron: up, down, down: ⅔ − ⅓ − ⅓ = 0', bm: 'β⁻ decay: a down quark turns into an up quark, so a neutron becomes a proton, giving out an electron and an electron antineutrino: n → p + e⁻ + ν̄ · charge is conserved (0 = +1 − 1), and so are baryon and lepton numbers', bp: 'β⁺ decay: an up quark turns into a down quark, so a proton becomes a neutron, giving out a positron and an electron neutrino: p → n + e⁺ + ν' }[q]; },
    photo(S) { const P = S.P, E = S.mem.E, ke = S.mem.ke, [phi, name] = METAL[P.met], f0 = (phi * QE) / H; return `Photon energy ${I('hf')} = ${N(E, 2)} eV (λ = ${N(S.mem.nm, 0)} nm) · work function of ${name} ${N(phi, 2)} eV, threshold ${SF(f0, 3)} Hz · ${ke > 0 ? `electrons leave with at most ${I('hf')} − φ = ${N(ke, 2)} eV; brighter light frees more of them, not faster ones` : 'below the threshold: no electrons at all, however bright the light, because one photon gives its energy to one electron'} · the line on the graph has gradient ${I('h')}`; },
    levels(S) { const P = S.P, dE = S.mem.dE, nm = S.mem.nm, ser = P.lo === 1 ? 'Lyman series (ultraviolet)' : P.lo === 2 ? 'Balmer series (visible)' : 'infrared'; return `From n = ${P.up} to n = ${P.lo}: the electron loses ${N(dE, 2)} eV and gives out one photon with exactly that energy · ${I('hf')} = ${I('E')}₁ − ${I('E')}₂, so ${I('f')} = ${SF((dE * QE) / H, 3)} Hz, λ = ${N(nm, 0)} nm, ${ser} · only these energy differences exist, so the spectrum is a set of lines`; },
    be(S) { const P = S.P, b = S.mem.b; if (!b) return 'Light nuclei are irregular (the dots): helium-4 is unusually tightly bound · binding energy is the energy needed to pull a nucleus apart into separate nucleons'; const B = b * P.A; return `For ${I('A')} = ${P.A}: about ${N(b, 2)} MeV per nucleon, ${N(B, 0)} MeV in all, so the nucleus is lighter than its parts by ${N(B / 931.5, 3)} u (the mass defect, ${I('E')} = ${I('mc')}²) · the curve peaks near iron-56: joining light nuclei (fusion) or splitting heavy ones (fission) moves towards the peak, and the extra binding energy is released`; },
    debroglie(S) { const P = S.P, lam = S.mem.lam, p = H / lam; return `Electrons accelerated through ${N(P.V, 1)} kV have momentum ${I('p')} = √(2${I('meV')}) = ${SF(p, 3)} kg m/s and a de Broglie wavelength λ = ${I('h')}/${I('p')} = ${SF(lam, 3)} m, about the spacing of atoms in graphite · so they diffract into rings, like waves · higher voltage, faster electrons, shorter λ, smaller rings`; }
  };
})();
