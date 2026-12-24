/* Twistor visual lecture — Cambridge IGCSE 0625 6.2.1–6.2.2 The Sun as a star, and stars and their life cycle. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const TAU = 2 * Math.PI;

  const rng = (seed) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const FIELD = (() => { const R = rng(21); return Array.from({ length: 220 }, () => [R() * 960, 110 + R() * 360, 0.4 + R() * 1.6, R() * TAU]); })();
  /* a two-armed spiral galaxy: [radius, angle, size] */
  const GAL = (() => { const R = rng(9), out = []; for (let i = 0; i < 900; i++) { const arm = i % 2, rr = 12 + 200 * Math.pow(R(), 0.8), th = arm * Math.PI + Math.log(rr / 12) * 2.2 + (R() - 0.5) * 0.7; out.push([rr, th, 0.8 + R() * 1.2]); } for (let i = 0; i < 260; i++) { const rr = 40 * Math.pow(R(), 1.5); out.push([rr, R() * TAU, 1 + R()]); } return out; })();
  const planck = (lam) => { const x = 1.4388e-2 / (lam * 1e-9 * 5800); return 1 / (Math.pow(lam / 500, 5) * (Math.exp(x) - 1)); }, PK = planck(500);
  const star = (r, x, y, R, col, a = 1) => { r.glow(x, y, R * 2.2, col, 0.45 * a); r.dot(x, y, { r: R, c: col, a }); };

  const hook = {
    say: ['On a clear, dark night you can see a few thousand stars. Every one of them is a sun, like ours. Most are so far away that the light reaching you tonight set out years ago.', ['This lecture is about stars: what our Sun is, where it sits in the Milky Way, and how a star is born, lives and dies.', 1]],
    draw(r, S) {
      const c = C(), t = S.w;
      V.head(r, S, 'Stars · 0625 6.2.1–6.2.2', 'Every star is a sun');
      FIELD.forEach(([x, y, s, ph]) => r.dot(x, y, { r: s, c: '#e8ecf5', a: 0.35 + 0.35 * Math.sin(t * 1.5 + ph) ** 2 }));
      const a1 = S.at(0, 0.6, 2); if (a1 > 0) { star(r, 640, 230, 5, c.yellow, a1); r.circle(640, 230, 18, { c: c.yellow, w: 1.5, a: a1 }); r.txt('a sun, very far away', 664, 231, { size: 14, sans: true, c: c.yellow, a: a1 }); }
    }
  };

  const sunScene = {
    say: ['The Sun is a star: a medium-sized one, made mostly of hydrogen, with some helium.', 'It radiates most of its energy as infrared, visible light and ultraviolet. Its spectrum peaks in the visible, but about half of the energy is infrared.', ['It is powered by nuclear fusion. In its core, hydrogen nuclei fuse to make helium, releasing energy. All stable stars shine this way.', 1]],
    draw(r, S) {
      const c = C(), t = S.w;
      V.head(r, S, 'The Sun', 'A medium-sized star');
      star(r, 170, 280, 70, c.yellow);
      const a0 = S.at(0, 0.6, 1); if (a0 > 0) [['hydrogen', 0.73, c.blueA], ['helium', 0.25, c.orange], ['other', 0.02, c.greyB]].reduce((x0, [n, f, col], i) => { const w = 260 * f; r.rect(40 + x0, 400, w, 18, { fill: col, fa: 0.8, stroke: false, a: a0 }); if (i < 2) r.txt(n, 40 + x0 + w / 2, 434, { size: 13, sans: true, align: 'center', c: col, a: a0 }); return x0 + w; }, 0);
      const a1 = S.at(1, 0.8);
      if (a1 > 0) {
        const G = V.graph(r, { x: 380, y: 400, w: 440, h: 220, xr: [0, 2500], yr: [0, 1.15], xl: 'wavelength / nm', yl: 'energy radiated', grid: false, xt: 500, ytl: false }); G.draw(a1);
        for (let lam = 400; lam <= 700; lam += 6) { const hue = (700 - lam) * 0.9; r.line(G.X(lam), G.Y(0), G.X(lam), G.Y(planck(lam) / PK), { c: `hsl(${hue}, 85%, 58%)`, w: 2.6, a: 0.55 * a1 }); }
        G.fill((l) => planck(l) / PK, 120, 400, { c: c.purple, fa: 0.3, a: a1 }); G.fill((l) => planck(l) / PK, 700, 2500, { c: c.red, fa: 0.25, a: a1 });
        G.curve((l) => planck(l) / PK, 120, 2500, { c: c.ink, w: 2.5, p: a1 });
        G.text('UV', 290, 0.66, { c: c.purpleA, size: 14, align: 'center', a: a1 }); G.text('visible', 550, 1.1, { c: c.ink, size: 14, align: 'center', a: a1 }); G.text('infrared', 1400, 0.45, { c: c.red, size: 14, align: 'center', a: a1 });
      }
      const a2 = S.at(2, 0.6);
      if (a2 > 0) { const ph = (t % 4) / 4, k = ease(clamp(ph * 2)); [[-1, c.blueA], [1, c.blueA]].forEach(([s, col]) => r.dot(170 + s * 34 * (1 - k), 280, { r: 6, c: col, a: a2 * (1 - clamp((ph - 0.5) * 4)) })); if (ph > 0.5) { r.glow(170, 280, 24, '#ffffff', 0.6 * a2 * (1 - ph)); r.dot(170, 280, { r: 8, c: c.orange, a: a2 }); } r.txt('H + H → He + energy', 170, 190, { size: 14, sans: true, align: 'center', c: c.ink, a: a2 }); }
    }
  };

  const galaxy = {
    say: ['The Sun is one star in a galaxy called the Milky Way: a huge, spinning disc of many billions of stars, held together by gravity.', 'The other stars in the Milky Way are much further away than the Sun is. Even the nearest, Proxima Centauri, is more than two hundred and fifty thousand times further away.', ['Distances like these are measured in light-years. A light-year is the distance light travels in one year: about nine point five times ten to the fifteen metres.', 1]],
    draw(r, S) {
      const c = C(), cx = 300, cy = 290, rot = S.w * 0.04, q = 0.55;
      V.head(r, S, 'The Milky Way', 'Billions of stars, and light-years');
      GAL.forEach(([rr, th, s]) => { const u = th + rot; r.dot(cx + rr * Math.cos(u), cy + q * rr * Math.sin(u), { r: s, c: rr < 45 ? '#ffe9b0' : '#cfe0ff', a: 0.55 }); });
      r.glow(cx, cy, 50, '#ffe9b0', 0.35);
      const su = 0 + Math.log(140 / 12) * 2.2 + rot, sx = cx + 140 * Math.cos(su), sy = cy + q * 140 * Math.sin(su); r.circle(sx, sy, 9, { c: c.yellow, w: 2 }); r.txt('the Sun', sx + 14, sy - 12, { size: 13, sans: true, c: c.yellow });
      r.txt('about 100 000 light-years across', cx, 470 - 10, { size: 13, sans: true, align: 'center', c: c.greyB, a: S.at(0, 0.6, 1.5) });
      const a1 = S.at(1, 0.6); if (a1 > 0) { star(r, 620, 250, 9, c.yellow, a1); r.txt('Sun', 620, 278, { size: 13, sans: true, align: 'center', c: c.yellow, a: a1 }); r.dot(632, 250, { r: 2, c: c.blueA, a: a1 }); star(r, 880, 250, 4, c.red, a1); r.txt('Proxima Centauri', 880, 278, { size: 13, sans: true, align: 'center', c: c.red, a: a1 }); r.arrow(640, 236, 870, 236, { c: c.greyB, w: 1.2, head: 8, both: true, a: a1 }); r.txt('4.2 light-years: 270 000 × Sun–Earth', 750, 214, { size: 13, sans: true, align: 'center', c: c.greyB, a: a1 }); }
      V.eq(r, S, 2, '1\\ \\text{ly} = 3.0 \\times 10^{8} \\times (365 \\times 24 \\times 3600)', 740, 350, { size: 18 });
      V.eq(r, S, 2, '\\approx 9.5 \\times 10^{15}\\ \\text{m}', 740, 410, { size: 22, c: WL.C.green });
    }
  };

  /* the life cycle of a star */
  const N = { neb: [95, 290], proto: [225, 290], stable: [370, 290], giant: [540, 180], dwarf: [740, 180], super: [530, 380], nova: [690, 380], remnant: [860, 300], neb2: [860, 410] };
  const lifecycle = {
    say: ['Stars are born in nebulae: vast clouds of gas and dust. Gravity pulls a clump of the cloud together, and it heats up as it collapses, becoming a protostar.', 'When its centre is hot enough, hydrogen fuses into helium and the star becomes stable: the inward pull of gravity is balanced by the outward pressure from the energy released. The Sun is at this stage now.', 'When the hydrogen in its core runs out, a star like the Sun swells into a red giant. Later it throws off its outer layers as a planetary nebula, leaving a small, hot core: a white dwarf.', 'A star with much more mass becomes a red supergiant, then explodes as a supernova. What is left becomes a neutron star or, for the most massive stars, a black hole.', ['The supernova blasts its material, including heavier elements made inside the star, out into space as a new nebula. New stars and planets form from it: the atoms in your body were made in stars.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, A = (k, d = 0) => S.at(k, 0.6, d);
      V.head(r, S, 'The life cycle of a star', 'From nebula to white dwarf, neutron star or black hole');
      const node = ([x, y], name, a, draw) => { if (a <= 0) return; draw(x, y, a); r.txt(name, x, y + 46, { size: 13, sans: true, align: 'center', c: c.ink, a }); };
      const link = (p, q, a, col) => { if (a <= 0) return; const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy); r.arrow(p[0] + (dx / L) * 38, p[1] + (dy / L) * 38, q[0] - (dx / L) * 38, q[1] - (dy / L) * 38, { c: col || c.greyB, w: 1.8, head: 9, a }); };
      node(N.neb, 'nebula', A(0), (x, y, a) => { for (let i = 0; i < 40; i++) r.dot(x + 28 * Math.cos(i * 2.4) * Math.sqrt(i / 40), y + 22 * Math.sin(i * 2.4) * Math.sqrt(i / 40), { r: 2.5, c: c.purpleA, a: 0.6 * a }); });
      link(N.neb, N.proto, A(0, 1)); node(N.proto, 'protostar', A(0, 1.5), (x, y, a) => star(r, x, y, 10, c.orange, a));
      link(N.proto, N.stable, A(1)); node(N.stable, 'stable star', A(1, 0.4), (x, y, a) => { star(r, x, y, 16, c.yellow, a); const b = A(1, 1.5) * (1 - A(2, 0.5)); if (b > 0) for (let k = 0; k < 8; k++) { const u = (k / 8) * TAU; r.arrow(x + 44 * Math.cos(u), y + 44 * Math.sin(u), x + 24 * Math.cos(u), y + 24 * Math.sin(u), { c: c.blueA, w: 1.5, head: 6, a: b }); r.arrow(x + 26 * Math.cos(u + 0.39), y + 26 * Math.sin(u + 0.39), x + 46 * Math.cos(u + 0.39), y + 46 * Math.sin(u + 0.39), { c: c.orange, w: 1.5, head: 6, a: b }); } });
      const bb = A(1, 1.5) * (1 - A(2, 0.5)); if (bb > 0) { r.txt('gravity in', N.stable[0], N.stable[1] - 70, { size: 12, sans: true, align: 'center', c: c.blueA, a: bb }); r.txt('pressure out', N.stable[0], N.stable[1] + 72, { size: 12, sans: true, align: 'center', c: c.orange, a: bb }); }
      link(N.stable, N.giant, A(2)); node(N.giant, 'red giant', A(2, 0.4), (x, y, a) => star(r, x, y, 26, c.red, a));
      link(N.giant, N.dwarf, A(2, 1.4)); node(N.dwarf, 'planetary nebula + white dwarf', A(2, 1.8), (x, y, a) => { r.circle(x, y, 26, { c: c.teal, w: 3, a: 0.6 * a }); star(r, x, y, 4, '#ffffff', a); });
      link(N.stable, N.super, A(3)); node(N.super, 'red supergiant', A(3, 0.4), (x, y, a) => star(r, x, y, 34, c.red, a));
      link(N.super, N.nova, A(3, 1.2)); node(N.nova, 'supernova', A(3, 1.6), (x, y, a) => { r.glow(x, y, 50 + 8 * Math.sin(t * 6), '#ffffff', 0.6 * a); star(r, x, y, 12, '#ffffff', a); });
      link(N.nova, N.remnant, A(3, 2.4)); node(N.remnant, 'neutron star or black hole', A(3, 2.8), (x, y, a) => { r.circle(x - 16, y, 5, { c: c.blueA, fill: c.blueA, fa: 1, a }); r.circle(x + 16, y, 9, { c: c.greyB, w: 2, fill: '#000000', fa: 1, a }); });
      link(N.nova, N.neb2, A(4)); node(N.neb2, 'new nebula, heavier elements', A(4, 0.4), (x, y, a) => { for (let i = 0; i < 40; i++) r.dot(x + 28 * Math.cos(i * 2.4) * Math.sqrt(i / 40), y + 18 * Math.sin(i * 2.4) * Math.sqrt(i / 40), { r: 2.5, c: i % 3 ? c.purpleA : c.gold, a: 0.6 * a }); });
      const a4 = A(4, 1); if (a4 > 0) r.poly([[N.neb2[0] - 36, N.neb2[1] + 14], [N.neb2[0] - 80, 452], [120, 452], [N.neb[0], N.neb[1] + 58]], { c: c.purpleA, w: 1.4, dash: [5, 5], a: 0.7 * a4 });
    }
  };

  const exam = {
    say: ['An exam-style question. The star Sirius is eight point six light-years from the Earth.', ['Calculate this distance in metres, and state how long ago the light we now see from Sirius left the star. Pause and try.', 6], 'One light-year is nine point five times ten to the fifteen metres, so the distance is eight point six times that: about eight point two times ten to the sixteen metres.', ['A light-year is the distance light travels in one year, so the light left Sirius about eight point six years ago.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Light-years');
      star(r, 200, 290, 10, '#cfe0ff'); r.txt('Sirius', 200, 320, { size: 14, sans: true, align: 'center', c: c.ink }); r.dot(780, 290, { r: 6, c: c.blue }); r.txt('Earth', 780, 316, { size: 14, sans: true, align: 'center', c: c.blue });
      r.arrow(216, 290, 770, 290, { c: c.yellow, w: 1.5, head: 9, dash: [6, 6] }); r.txt('8.6 light-years', 490, 270, { size: 15, sans: true, align: 'center', c: c.ink });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(110, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 136, 151, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'd = 8.6 \\times 9.5 \\times 10^{15} \\approx 8.2 \\times 10^{16}\\ \\text{m}', 480, 380, { size: 22 });
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('the light left Sirius 8.6 years ago', 480, 440, { size: 17, sans: true, align: 'center', c: c.green, a: a3 });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'The Sun is a medium-sized star of hydrogen and helium. It radiates infrared, visible light and ultraviolet, powered by fusing hydrogen into helium.', 'It is one of billions of stars in the Milky Way. Distances to stars are measured in light-years; one light-year is about nine point five times ten to the fifteen metres.', ['Stars form from nebulae and shine stably for most of their lives. Then they end as white dwarfs or, if massive, as supernovae that leave neutron stars or black holes, and seed new nebulae.', 1]],
    draw(r, S) {
      const c = C(), a1 = S.at(1, 0.8), a3 = S.at(3, 0.8);
      V.head(r, S, 'Summary', 'Stars');
      if (a1 > 0) { star(r, 200, 260, 40, c.yellow, a1); r.txt('H, He · fusion', 200, 340, { size: 15, sans: true, align: 'center', c: c.ink, a: a1 }); r.txt('IR, visible, UV', 200, 366, { size: 15, sans: true, align: 'center', c: c.ink, a: a1 }); }
      V.eq(r, S, 2, '1\\ \\text{ly} \\approx 9.5 \\times 10^{15}\\ \\text{m}', 560, 200, { size: 24, box: [300, 60] });
      if (a3 > 0) { r.txt('nebula → protostar → stable star', 620, 300, { size: 15, sans: true, align: 'center', c: c.ink, a: a3 }); r.txt('→ red giant → white dwarf', 620, 330, { size: 15, sans: true, align: 'center', c: c.orange, a: a3 }); r.txt('→ red supergiant → supernova → neutron star / black hole', 620, 360, { size: 15, sans: true, align: 'center', c: c.red, a: a3 }); }
    }
  };

  WL.vizDef('gcse-stars', {
    hook: [hook], demo: false,
    plan: ['The Sun as a star', 'The Milky Way and light-years', 'The life cycle of a star'],
    chapters: [['The Sun', [sunScene]], ['Galaxies and light-years', [galaxy]], ['The life cycle of a star', [lifecycle]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
