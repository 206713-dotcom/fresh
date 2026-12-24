/* Fresh Geography figures, topic 3: Environmental risks and benefits (ecosystems: Antarctica and tropical rainforests). Format: js/fig.js. */
(function (G) {
  'use strict';
  const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];

  /* ---------- s3-1 Antarctica ---------- */
  G.def('t3-antarctica-map', {
    t: 'Antarctica through the year', k: 'sim', h: 420,
    c: 'A map looking down on the South Pole. Move through the year and watch the sea ice spread in winter and melt in summer. Tap a label to see what it means. A sketch, not to exact scale.',
    draw(f) {
      const C = f.C, cx = 232, cy = 214, K = 4.7, ROT = 62;
      const P = (lon, c) => { const a = (lon + ROT) * Math.PI / 180, r = c * K; return [cx + r * Math.sin(a), cy - r * Math.cos(a)]; };
      f.rect(0, 0, f.W, f.H, { fill: C.sea, stroke: 'none' });
      f.poly([P(-80, 50), P(-76, 36.5), P(-70, 35), P(-65, 35.3), P(-61, 36.8), P(-57, 50)], { fill: C.land, stroke: C.land2, 'stroke-width': 1.2 });
      const coast = [[0, 20], [20, 20.5], [40, 21], [60, 23], [80, 23.5], [100, 24], [120, 23.5], [140, 23], [155, 22], [165, 19], [172, 13], [180, 11.5], [195, 11], [210, 13], [225, 15], [245, 17], [262, 18], [278, 18.5], [288, 21.5], [293, 24.5], [296, 27.3], [298.5, 27], [299.5, 24], [302, 19.5], [310, 14], [322, 12.5], [335, 15], [348, 19]];
      const coastR = lon => {
        for (let i = 0; i < coast.length; i++) {
          const a = coast[i], b = coast[(i + 1) % coast.length], bl = b[0] < a[0] ? b[0] + 360 : b[0];
          if (lon >= a[0] && lon <= bl) return f.lerp(a[1], b[1], (lon - a[0]) / (bl - a[0] || 1));
        }
        return 20;
      };
      const LONS = []; for (let l = 0; l < 360; l += 10) LONS.push(l);
      const winter = LONS.map(l => 29 + 2 * Math.cos((l - 330) * Math.PI / 180));
      const bump = (l, at, h) => { const d = ((l - at + 540) % 360) - 180; return Math.abs(d) < 30 ? h * Math.cos(d * 3 * Math.PI / 180) : 0; };
      const summer = LONS.map(l => coastR(l) + 0.8 + bump(l, 318, 7) + bump(l, 235, 3));
      const ice = f.path('', { fill: '#d6e9ee', stroke: C.ink3, 'stroke-width': 1, 'stroke-dasharray': '4 3' });
      f.circle(cx, cy, 30 * K, { stroke: C.clay, 'stroke-width': 1.2, 'stroke-dasharray': '2 4' });
      const conv = LONS.concat([360]).map(l => P(l, 34.5 + 2 * Math.sin((2 * l + 40) * Math.PI / 180)));
      f.path(f.smooth(conv.slice(0, -1), true), { stroke: C.teal, 'stroke-width': 1.6, 'stroke-dasharray': '9 5' });
      const land = f.smooth(coast.map(q => P(q[0], q[1])), true);
      f.path(land, { fill: '#ffffff', stroke: C.ink2, 'stroke-width': 1.5 });
      [[52, 18], [30, 9]].forEach(([r, w]) => { const c0 = P(90, 5); f.path(f.smooth([0, 60, 120, 180, 240, 300].map((a, i) => [c0[0] + (r + (i % 2 ? w / 3 : 0)) * Math.sin(a * Math.PI / 180) * 1.15, c0[1] - (r - (i % 2 ? 0 : w / 4)) * Math.cos(a * Math.PI / 180)]), true), { stroke: C.line, 'stroke-width': 1 }); });
      f.circle(cx, cy, 23.5 * K, { stroke: C.ink3, 'stroke-width': 1.2, 'stroke-dasharray': '6 4' });
      f.circle(cx, cy, 3.5, { fill: C.ink, stroke: 'none' });
      f.label(cx, cy, 'South Pole', { at: [cx, cy + 22], dot: false, d: 'the most southerly point on Earth, near the middle of the continent.' });
      f.label(cx - 30, cy + 60, 'Ice sheet', { dot: false, d: 'almost all of the continent is covered by an ice sheet, on average about 2 km thick.' });
      const ac = P(5, 23.5); f.label(ac[0], ac[1], 'Antarctic Circle', { at: [440, 70], d: 'the line at about 66.5° S. South of it there is at least one day of 24-hour daylight and one of 24-hour darkness each year.' });
      const s60 = P(45, 30); f.label(s60[0], s60[1], '60° S', { at: [470, 128], d: 'the Antarctic Treaty covers everything south of 60° S.' });
      const cv = P(110, 34.5 + 2 * Math.sin((260) * Math.PI / 180)); f.label(cv[0], cv[1], 'Antarctic\nConvergence', { at: [470, 250], d: 'where cold Antarctic water meets warmer water from the north, at about 50 to 60° S: the northern edge of the Antarctic ecosystem.' });
      f.label(500, 370, 'Southern Ocean', { dot: false, d: 'the ocean that surrounds Antarctica.' });
      const pt = P(297, 26.5); f.label(pt[0], pt[1], 'Antarctic\nPeninsula', { at: [120, 104], d: 'a long arm of land that reaches north towards the southern tip of South America.' });
      f.label(160, 26, 'South America', { dot: false, d: 'the nearest continent, across the Drake Passage.' });
      const dp = P(-64, 31); f.label(dp[0], dp[1], 'Drake Passage', { at: [300, 34], d: 'the stretch of sea between the Antarctic Peninsula and South America.' });
      const sw = P(322, 16); f.label(sw[0], sw[1], 'Sea ice', { at: [92, 196], d: 'frozen seawater floating on the ocean. In winter it spreads over an area larger than the continent, then mostly melts in summer.' });
      const NM = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
      const ICE = [0.15, 0, 0.1, 0.3, 0.5, 0.68, 0.83, 0.95, 1, 0.95, 0.7, 0.38];
      const month = f.slider({ l: 'Month', min: 1, max: 12, step: 1, v: 9, fmt: v => NM[v - 1], on: upd });
      function upd() {
        const m = month.get(), s = ICE[m - 1];
        ice.setAttribute('d', f.smooth(LONS.map((l, i) => P(l, f.lerp(summer[i], winter[i], s))), true));
        const season = [12, 1, 2].includes(m) ? 'Summer' : [3, 4, 5].includes(m) ? 'Autumn' : [6, 7, 8].includes(m) ? 'Winter' : 'Spring';
        const light = [12, 1].includes(m) ? 'Inside the Antarctic Circle the sun does not set: <b>24-hour daylight</b>.' : [6, 7].includes(m) ? 'Inside the Antarctic Circle the sun does not rise: <b>24-hour darkness</b>.' : [2, 3, 4, 5].includes(m) ? 'The days are getting shorter.' : 'The days are getting longer.';
        const ic = s >= 0.95 ? 'The <b>sea ice</b> is near its largest, covering an area larger than the continent itself.' : s <= 0.15 ? 'Most of the <b>sea ice</b> has melted, apart from a few sheltered seas.' : s > ICE[(m + 10) % 12] ? 'The <b>sea ice</b> is spreading out from the coast.' : 'The <b>sea ice</b> is melting back towards the coast.';
        f.out(`<b>${NM[m - 1]} (${season}).</b> ${light} ${ic}`);
      }
      upd();
    }
  });

  G.def('t3-ice-sheet-section', {
    t: 'Why Antarctica is so cold and dry', k: 'dia', h: 340,
    c: 'A slice through the ice sheet from coast to coast. Tap a label, or press Hide labels and name the parts. Heights are stretched a lot so the shape shows.',
    draw(f) {
      const C = f.C, SL = 250;
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      f.rect(0, SL, f.W, f.H - SL, { fill: C.sea, stroke: 'none' });
      const bed = [[66, 330], [66, 262], [120, 256], [180, 268], [250, 246], [320, 236], [390, 252], [460, 262], [520, 254], [560, 266], [560, 340], [66, 340]];
      const top = [[60, 252], [95, 214], [150, 160], [230, 112], [320, 96], [410, 112], [490, 160], [545, 222], [566, 240]];
      f.path(f.smooth(top) + 'L566 266 L560 266' + 'L' + bed.slice(0, -2).reverse().map(p => p.join(' ')).join(' L') + 'Z', { fill: C.snow, stroke: C.ink3, 'stroke-width': 1.3 });
      f.path(f.smooth(bed.slice(1, 10)) + 'L560 340 L66 340Z', { fill: C.rock, stroke: C.rock2, 'stroke-width': 1.3 });
      f.path('M560 240 L630 242 L630 262 L560 266Z', { fill: C.ice, stroke: C.ink3, 'stroke-width': 1.2 });
      f.rect(0, 246, 52, 6, { fill: C.ice, stroke: C.ink3, 'stroke-width': 1 });
      f.path('M0 250 L60 250 M566 250 L640 250', { stroke: C.water2, 'stroke-width': 1 });
      [[270, 12], [320, 8], [370, 12]].forEach(([x, y]) => f.arrow(x, y, x, y + 46, { stroke: C.cool, 'stroke-width': 2 }));
      f.arrowPath('M330 92 Q240 104 168 150 Q120 184 82 226', { stroke: C.cool, 'stroke-width': 2.2, 'stroke-dasharray': '7 4' });
      f.arrowPath('M330 92 Q420 104 480 148 Q520 180 552 222', { stroke: C.cool, 'stroke-width': 2.2, 'stroke-dasharray': '7 4' });
      f.circle(26, 226, 13, { fill: C.sun, stroke: 'none' });
      [[44, 220, 150, 196], [44, 230, 120, 214]].forEach(r => f.arrow(r[0], r[1], r[2], r[3], { stroke: C.sun, 'stroke-width': 1.6 }));
      [[200, 56], [450, 60], [520, 84]].forEach(([x, y]) => f.text(x, y, '*', { cls: 'sm mute nochk', al: 'middle' }));
      f.label(372, 30, 'Sinking air', { at: [420, 30], dot: false, al: 'start', d: 'cold, dense air sinks over the continent. Sinking air is dry and stops clouds forming, so very little snow falls: Antarctica is a <b>polar desert</b>.' });
      f.label(320, 68, 'High pressure', { dot: false, d: 'sinking air makes a permanent area of high pressure over the ice sheet, with dry, settled weather.' });
      f.label(130, 172, 'Katabatic wind', { at: [56, 120], al: 'start', d: 'cold, dense air flows down the slopes of the ice sheet towards the coast under gravity, as strong winds.' });
      f.label(330, 170, 'Ice sheet', { dot: false, d: 'a huge mass of ice, on average about 2 km thick. Its surface is often 2 to 4 km above sea level, which makes the interior even colder.' });
      f.label(300, 270, 'Bedrock', { dot: false, d: 'the rock of the continent, pressed down under the weight of the ice.' });
      f.label(600, 252, 'Ice shelf', { at: [600, 196], d: 'thick floating ice attached to the land, fed by glaciers flowing off the ice sheet.' });
      f.label(26, 249, 'Sea ice', { at: [24, 300], al: 'start', d: 'frozen seawater floating on the ocean, much thinner than the ice sheet.' });
      f.label(26, 226, 'Low sun', { at: [24, 186], al: 'start', d: 'at high latitudes the sun is always low, so its energy is spread over a large area and passes through more atmosphere. The bright ice reflects most of it (high <b>albedo</b>).' });
      f.text(604, 318, 'Sea', { cls: 'sm mute', al: 'middle' });
    }
  });

  G.def('t3-antarctic-food-web', {
    t: 'The Antarctic food web', k: 'sim', h: 430,
    c: 'Arrows point from the food to the animal that eats it. Tap an animal to see what it eats and what eats it. Then take krill away and watch the knock-on effects. Circle size shows numbers in a simple model, not real data.',
    draw(f) {
      const C = f.C;
      const N = {
        phy: { n: 'Phytoplankton\nand algae', x: 300, y: 392, col: C.veg, side: 1 },
        kri: { n: 'Krill', x: 300, y: 316, col: C.hot, side: 1 },
        fis: { n: 'Fish', x: 150, y: 244, col: C.cool },
        alb: { n: 'Albatross', x: 66, y: 150, col: C.slate },
        pen: { n: 'Penguins', x: 248, y: 150, col: C.ink2 },
        cra: { n: 'Crabeater seal', x: 410, y: 150, col: C.rock2 },
        wha: { n: 'Whales', x: 566, y: 150, col: C.deep },
        leo: { n: 'Leopard seal', x: 180, y: 50, col: C.clay },
        orc: { n: 'Orca', x: 450, y: 50, col: C.ink }
      };
      const E = [['phy', 'kri'], ['kri', 'fis'], ['kri', 'alb'], ['kri', 'pen'], ['kri', 'cra'], ['kri', 'wha'], ['kri', 'leo'], ['fis', 'alb'], ['fis', 'pen'], ['fis', 'leo'], ['pen', 'leo'], ['pen', 'orc'], ['cra', 'leo'], ['cra', 'orc'], ['leo', 'orc'], ['wha', 'orc']];
      const eG = f.g(), nG = f.g();
      const edges = E.map(([a, b]) => ({ a, b, el: f.line(0, 0, 0, 0, { stroke: C.ink3, 'stroke-width': 1.3, 'marker-end': f.marker(C.ink3) }, eG) }));
      let sel = null;
      Object.keys(N).forEach(k => {
        const o = N[k], g = f.g({ cls: 'gl', tabindex: 0, role: 'button', 'aria-label': o.n.replace('\n', ' ') }, nG);
        o.c = f.circle(o.x, o.y, 18, { fill: o.col, stroke: C.paper, 'stroke-width': 1.5 }, g);
        o.t = o.side ? f.text(o.x + 30, o.y + (o.n.includes('\n') ? -4 : 5), o.n, { cls: 'sm b halo', al: 'start' }, g) : f.text(o.x, o.y + 40, o.n, { cls: 'sm b halo', al: 'middle' }, g);
        const pick = () => { sel = sel === k ? null : k; paint(); tell(); };
        g.addEventListener('click', pick); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
      });
      const catchS = f.slider({ l: 'Krill caught by fishing', min: 0, max: 90, step: 10, v: 0, u: '%', on: () => { sel = null; upd(); } });
      const iceS = f.slider({ l: 'Winter sea ice', min: 20, max: 100, step: 10, v: 100, fmt: v => v + '% of normal', on: () => { sel = null; upd(); } });
      const L = {};
      const name = k => N[k].n.replace('\n', ' ').toLowerCase();
      function paint() {
        Object.keys(N).forEach(k => { const o = N[k]; o.r = 6 + 15 * Math.max(0.04, Math.min(1, L[k])); f.set(o.c, { r: o.r.toFixed(1), stroke: sel === k ? C.sun : C.paper, 'stroke-width': sel === k ? 3 : 1.5 }); o.t.style.fill = sel === k ? C.sun : ''; });
        edges.forEach(e => {
          const A = N[e.a], B = N[e.b], dx = B.x - A.x, dy = B.y - A.y, d = Math.hypot(dx, dy);
          const col = !sel ? C.ink3 : e.b === sel ? C.cool : e.a === sel ? C.warm : C.faint;
          f.set(e.el, { x1: (A.x + dx / d * (A.r + 2)).toFixed(1), y1: (A.y + dy / d * (A.r + 2)).toFixed(1), x2: (B.x - dx / d * (B.r + 4)).toFixed(1), y2: (B.y - dy / d * (B.r + 4)).toFixed(1), stroke: col, 'stroke-width': sel && col !== C.faint ? 2.4 : 1.3, 'marker-end': f.marker(col) });
        });
      }
      function tell() {
        if (!sel) return say();
        const eats = E.filter(e => e[1] === sel).map(e => name(e[0])), by = E.filter(e => e[0] === sel).map(e => name(e[1]));
        f.out(`<b>${N[sel].n.replace('\n', ' ')}</b>. ${eats.length ? `<span style="color:${C.cool}">Eats</span> ${list(eats)}.` : 'Makes its own food by <b>photosynthesis</b> in the long summer days.'} ${by.length ? `<span style="color:${C.warm}">Eaten by</span> ${list(by)}.` : 'A <b>top predator</b>: nothing here eats it.'}`);
      }
      function say() {
        const k = L.kri;
        f.out(k > 0.95 ? 'A healthy food web. Almost everything depends on <b>krill</b>, directly or through fish and penguins: it is a <b>keystone species</b>. Tap an animal, or take krill away.'
          : `Krill down to <b>${Math.round(k * 100)}%</b>${iceS.get() < 100 ? ' (less sea ice means less algae under the ice for young krill)' : ''}. Whales and crabeater seals, which eat mostly krill, fall the most. Penguins, fish and albatrosses lose food too, so the <b>top predators</b>, leopard seals and orcas, decline as well.`);
      }
      function upd() {
        const k = (0.3 + 0.7 * iceS.get() / 100) * (1 - catchS.get() / 100);
        L.phy = 1; L.kri = k; L.fis = 0.4 + 0.6 * k; L.wha = k; L.cra = k;
        L.pen = 0.75 * k + 0.25 * L.fis; L.alb = 0.5 * k + 0.5 * L.fis;
        L.leo = (L.pen + L.fis + k + L.cra) / 4; L.orc = (L.pen + L.cra + L.leo + L.wha) / 4;
        paint(); say();
      }
      upd();
    }
  });

  /* ---------- s3-2 Threats and management ---------- */
  G.def('t3-albedo-feedback', {
    t: 'Melting ice: a positive feedback', k: 'sim', h: 330,
    c: 'Step round the loop. Bright ice reflects sunlight; dark sea absorbs it. Each time round there is less ice, so the sea absorbs more energy and warms further.',
    draw(f) {
      const C = f.C, SY = 200;
      f.rect(0, 0, 310, SY, { fill: C.sky, stroke: 'none' });
      const sea = f.rect(0, SY, 310, f.H - SY, { fill: C.sea, stroke: 'none' });
      f.circle(36, 34, 17, { fill: C.sun, stroke: 'none' });
      const iceR = f.rect(14, SY - 7, 250, 14, { fill: C.snow, stroke: C.ink3, 'stroke-width': 1.2 });
      const rays = f.g();
      f.text(296, 316, 'Sea', { cls: 'sm mute', al: 'end' });
      const B = [[480, 48, 'Warmer air\nand sea'], [562, 166, 'Ice and snow\nmelt'], [480, 284, 'Darker sea and\nrock uncovered'], [398, 166, 'More sunlight\nabsorbed']];
      const boxes = B.map(([x, y, s]) => { const w = y > 200 ? 170 : 140, r = f.rect(x - w / 2, y - 30, w, 60, { fill: '#fff', stroke: C.ink3, 'stroke-width': 1.3, rx: 10 }); const t = f.text(x, y - 4, s, { cls: 'sm', al: 'middle' }); return { r, t }; });
      ['M552 56 Q600 66 598 134', 'M598 198 Q602 256 568 274', 'M392 274 Q358 256 364 198', 'M364 136 Q364 62 408 54'].forEach(d => f.arrowPath(d, { stroke: C.clay, 'stroke-width': 1.8 }));
      const IW = [250, 250, 170, 170, 170, 96];
      f.steps([
        ['Start.', 'Bright <b>ice and snow</b> reflect most of the sun’s energy back to space: a high <b>albedo</b>.'],
        ['Warming.', 'The air and sea get a little warmer, for example through <b>climate change</b>.'],
        ['Melting.', 'Ice shelves break up and sea ice melts, so there is less bright ice.'],
        ['Darker surface.', 'Dark sea and rock are uncovered. They have a low <b>albedo</b>.'],
        ['More absorbed.', 'The dark surface absorbs more of the sun’s energy, so the sea warms more.'],
        ['Round again.', 'More warming melts more ice: a <b>positive feedback</b>, where a change causes more change in the same direction.']
      ], i => {
        const iw = IW[i]; iceR.setAttribute('width', iw); if (abs) abs.setAttribute('opacity', iw < 250 ? 1 : 0); sea.setAttribute('fill', i >= 3 ? '#9fc6cb' : C.sea);
        boxes.forEach((b, k) => { const on = i > 0 && (i - 1) % 4 === k; f.set(b.r, { fill: on ? '#fff1de' : '#fff', stroke: on ? C.sun : C.ink3, 'stroke-width': on ? 2.4 : 1.3 }); b.t.classList.toggle('b', on); });
        f.clear(rays);
        [50, 92, 134, 176, 218, 260].forEach(x => {
          f.line(x - 46, 66, x, SY - 8, { stroke: C.sun, 'stroke-width': 1.6 }, rays);
          if (x < 14 + iw) f.arrow(x, SY - 8, x + 34, 96, { stroke: C.sun, 'stroke-width': 1.6, 'stroke-dasharray': '4 3' }, rays);
          else { f.arrow(x, SY - 8, x + 12, SY + 34, { stroke: C.warm, 'stroke-width': 2 }, rays); f.circle(x + 15, SY + 44, 4, { fill: C.warm, stroke: 'none' }, rays); }
        });
      });
      f.text(156, 120, 'Reflected', { cls: 'sm halo', al: 'middle', fill: C.ink2 });
      const abs = f.text(200, 290, 'Absorbed', { cls: 'sm halo', al: 'middle', fill: C.warm });
    }
  });

  G.def('t3-antarctic-management', {
    t: 'Threats to Antarctica and how they are managed', k: 'sim', h: 380,
    c: 'Tap a threat to see which agreement deals with it, or tap an agreement to see what it does and how well it works.',
    draw(f) {
      const C = f.C, LX = 205, RX = 432;
      const R = [
        ['Antarctic Treaty', 'The <b>Antarctic Treaty</b> (signed 1959 by 12 countries, in force 1961) keeps Antarctica for peace and science, bans military activity and nuclear explosions and waste, and freezes territorial claims. It has kept the peace for over 60 years, but decisions need consensus, which is slow, and not every country has signed.'],
        ['Madrid Protocol', 'The <b>Madrid Protocol</b> (signed 1991, in force 1998) makes Antarctica a natural reserve. It bans mining except for research, controls waste, protects wildlife, stops non-native species being brought in and needs an <b>environmental impact assessment</b> before any activity. But countries check themselves: there is no Antarctic police force.'],
        ['CCAMLR', '<b>CCAMLR</b> (1980) sets catch limits for krill and toothfish using an <b>ecosystem approach</b> that allows for the predators that need them, and has created marine protected areas such as the Ross Sea Region MPA (2016). Illegal fishing still happens and new protected areas are hard to agree.'],
        ['IWC moratorium', 'The International Whaling Commission’s <b>moratorium</b> on commercial whaling (from 1986) and the Southern Ocean Whale Sanctuary (1994) have let some whale populations start to recover.'],
        ['IAATO rules', '<b>IAATO</b>, the tour operators’ association, limits landings to 100 passengers at one site at a time, keeps visitors away from wildlife and makes them clean boots and clothes. It works for its members, but the rules are voluntary and visitor numbers keep rising.'],
        ['Global action', 'Only <b>global cuts in greenhouse gases</b> can slow climate change. No agreement about Antarctica can do it: the main weakness of all these strategies.']
      ];
      const T = [
        ['Mining', [1], 'Mining for minerals, oil and gas is banned by the <b>Madrid Protocol</b>, except for scientific research. Demand for resources could put pressure on the ban in the future.'],
        ['Overfishing', [2], 'Krill and toothfish catches are limited by <b>CCAMLR</b>. Illegal, unreported fishing still threatens the food web, and albatrosses are caught on fishing lines.'],
        ['Whaling', [3], 'Whales were hunted almost to extinction. The <b>moratorium</b> on commercial whaling has let some populations start to recover.'],
        ['Tourism', [4, 1], 'Visitors can trample mosses, disturb penguins and bring in seeds. <b>IAATO rules</b> limit landings, and the <b>Madrid Protocol</b> needs an impact assessment for visits.'],
        ['Invasive species', [1, 4], 'The <b>Madrid Protocol</b> stops non-native species being brought in, and IAATO visitors clean boots and clothes so seeds are not carried ashore.'],
        ['Research bases', [1], 'Stations produce waste and use fuel. Under the <b>Madrid Protocol</b> new stations need an <b>environmental impact assessment</b>, and waste is controlled.'],
        ['Military use', [0], 'The <b>Antarctic Treaty</b> bans military activity and nuclear explosions, and freezes territorial claims, so Antarctica stays peaceful.'],
        ['Climate change', [5], 'Ice shelves are breaking up and krill are affected. <b>No Antarctic agreement can stop it</b>: it needs global cuts in greenhouse gases.']
      ];
      f.text(24, 22, 'Threats', { cls: 'sm b mute' }); f.text(616, 22, 'Management', { cls: 'sm b mute', al: 'end' });
      const lG = f.g();
      const links = []; T.forEach((t, i) => t[1].forEach(j => links.push({ i, j, el: f.line(0, 0, 0, 0, { stroke: C.line, 'stroke-width': 1.3, 'stroke-dasharray': j === 5 ? '4 4' : null }, lG) })));
      const ty = i => 54 + i * 44, ry = j => 62 + j * 60;
      links.forEach(l => f.set(l.el, { x1: LX, y1: ty(l.i), x2: RX, y2: ry(l.j) }));
      let selT = -1, selR = -1;
      const row = (x, y, s, al, on) => {
        const g = f.g({ tabindex: 0, role: 'button', 'aria-label': s, style: 'cursor:pointer' });
        f.rect(al === 'start' ? x - 14 : x - 190, y - 20, 204, 40, { fill: '#fff', 'fill-opacity': 0.001, stroke: 'none' }, g);
        const dot = f.circle(al === 'start' ? LX : RX, y, 4.5, { fill: C.ink3, stroke: 'none' }, g);
        const t = f.text(x, y + 5, s, { cls: 'sm', al }, g);
        g.addEventListener('click', on); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); on(); } });
        return { t, dot };
      };
      const tr = T.map((t, i) => row(24, ty(i), t[0], 'start', () => { selT = i; selR = -1; paint(); f.out(`<b>${t[0]}.</b> ${t[2]}`); }));
      const rr = R.map((r, j) => row(616, ry(j), r[0], 'end', () => { selR = j; selT = -1; paint(); f.out(r[1]); }));
      function paint() {
        links.forEach(l => { const on = l.i === selT || l.j === selR; f.set(l.el, { stroke: on ? C.teal : C.line, 'stroke-width': on ? 2.6 : 1.3 }); });
        tr.forEach((r, i) => { const on = i === selT || (selR >= 0 && T[i][1].includes(selR)); r.t.classList.toggle('b', on); r.dot.setAttribute('fill', on ? C.teal : C.ink3); });
        rr.forEach((r, j) => { const on = j === selR || (selT >= 0 && T[selT][1].includes(j)); r.t.classList.toggle('b', on); r.dot.setAttribute('fill', on ? C.teal : C.ink3); });
      }
      f.out('<span class="gfig-hint">Tap a threat or an agreement.</span>');
    }
  });

  /* ---------- s3-3 Tropical rainforest ---------- */
  G.def('t3-convectional-rain', {
    t: 'A day of convectional rainfall', k: 'sim', h: 370,
    c: 'Move through the day near the Equator. The same pattern happens almost every day: a hot, sunny morning, then towering clouds and heavy rain in the afternoon.',
    draw(f) {
      const C = f.C, GY = 300, CX = 440, CB = 206;
      const sky = f.rect(0, 0, f.W, GY, { fill: C.sky, stroke: 'none' });
      const sun = f.circle(0, 0, 18, { fill: C.sun, stroke: 'none' });
      const canopy = []; for (let x = 0; x <= f.W; x += 40) canopy.push([x, GY - 22 - 8 * Math.sin(x / 23) - 6 * Math.sin(x / 9)]);
      f.path(f.smooth(canopy) + `L${f.W} ${GY + 6} L0 ${GY + 6}Z`, { fill: C.leaf, stroke: C.veg2, 'stroke-width': 1.3 });
      f.rect(0, GY + 6, f.W, f.H - GY - 6, { fill: C.soil, stroke: 'none' });
      f.path(`M120 ${GY + 6} Q170 ${GY + 22} 230 ${GY + 16} T340 ${GY + 30}`, { stroke: C.water2, 'stroke-width': 4 });
      const cloud = f.g();
      const anvil = f.path('M-74 -146 Q-110 -150 -142 -162 L-142 -176 Q-70 -198 0 -194 Q70 -198 150 -176 L150 -162 Q112 -150 74 -146Z', { fill: '#fff', stroke: C.ink3, 'stroke-width': 1.4, 'vector-effect': 'non-scaling-stroke' }, cloud);
      f.path('M-96 0 L96 0 Q122 -22 96 -46 Q118 -76 80 -98 Q100 -122 70 -142 Q60 -172 0 -174 Q-60 -172 -70 -142 Q-100 -120 -80 -98 Q-116 -74 -94 -46 Q-122 -22 -96 0Z', { fill: '#fff', stroke: C.ink3, 'stroke-width': 1.4, 'vector-effect': 'non-scaling-stroke' }, cloud);
      const cloudShade = f.path('M-96 0 L96 0 Q104 -12 96 -20 L-94 -20 Q-106 -12 -96 0Z', { fill: C.grey, stroke: 'none', opacity: 0.5 }, cloud);
      const bolt = f.path(`M${CX + 30} ${CB + 6} l-16 34 h14 l-14 34`, { stroke: C.sun, 'stroke-width': 3, opacity: 0 });
      const ups = f.g(); [[CX - 60, 268], [CX - 10, 262], [CX + 40, 268]].forEach(([x, y]) => f.arrow(x, y, x + 6, y - 50, { stroke: C.warm, 'stroke-width': 2 }, ups));
      const R = f.rand(5), vap = [], drops = [];
      const vG = f.g(), dG = f.g();
      for (let i = 0; i < 30; i++) vap.push({ x: 40 + R() * 560, y: GY - 30 - R() * 120, s: 14 + R() * 14, el: f.circle(0, 0, 2.2, { fill: C.water2, stroke: 'none', opacity: 0 }, vG) });
      for (let i = 0; i < 46; i++) drops.push({ x: CX - 90 + R() * 180, y: CB + R() * 140, el: f.line(0, 0, 0, 0, { stroke: C.cool, 'stroke-width': 1.6 }, dG) });
      const note = f.text(24, 30, '', { cls: 'sm b halo', al: 'start' });
      let hr = 6, g = 0, rain = 0, evap = 0;
      const PH = [
        [8, 'Early morning', 'The sun rises and starts to heat the ground. The sky is clear.'],
        [11, 'Morning', 'The strong sun is high in the sky and heats the ground. Water <b>evaporates</b> from the land and rivers, and leaves give off water vapour (<b>transpiration</b>).'],
        [13, 'Midday', 'Warm, moist air <b>rises</b>. As it rises it cools, and the water vapour <b>condenses</b> into clouds.'],
        [16, 'Afternoon', 'Towering <b>cumulonimbus</b> clouds give heavy <b>convectional rainfall</b>, often with thunder.'],
        [18, 'Evening', 'The rain stops and the clouds break up. Tomorrow the same thing happens again.']
      ];
      const time = f.slider({ l: 'Time', min: 6, max: 18, step: 0.5, v: 9, fmt: v => String(Math.floor(v)).padStart(2, '0') + ':' + (v % 1 ? '30' : '00'), on: upd });
      function upd() {
        hr = time.get();
        const a = Math.PI * (hr - 6) / 12; f.set(sun, { cx: (60 + (hr - 6) / 12 * 520).toFixed(1), cy: (GY - 40 - Math.sin(a) * 186).toFixed(1) });
        g = hr < 11 ? 0 : hr < 14 ? 0.12 + 0.88 * (hr - 11) / 3 : hr <= 16 ? 1 : Math.max(0.15, 1 - (hr - 16) / 2.2);
        rain = hr >= 14 && hr <= 16.5 ? 1 : 0; evap = hr >= 9 && hr < 14 ? 1 : 0;
        cloud.setAttribute('transform', `translate(${CX} ${CB}) scale(${(0.35 + 0.65 * g).toFixed(3)} ${g.toFixed(3)})`); cloud.setAttribute('opacity', g < 0.1 ? 0 : 1); anvil.setAttribute('opacity', g > 0.75 && hr <= 16.5 ? 1 : 0);
        cloudShade.setAttribute('opacity', rain ? 0.6 : 0);
        bolt.setAttribute('opacity', rain && hr >= 14.5 && hr <= 15.5 ? 1 : 0);
        ups.setAttribute('opacity', hr >= 11 && hr < 14.5 ? 1 : 0);
        sky.setAttribute('fill', rain ? '#d5dedd' : C.sky);
        const p = PH.find(q => hr <= q[0]) || PH[4];
        f.say(note, p[1]); f.out(`<b>${p[1]}.</b> ${p[2]}`);
      }
      upd();
      f.loop((t, dt) => {
        vap.forEach(v => { v.y -= v.s * dt; if (v.y < CB + 10) v.y = GY - 26; f.set(v.el, { cx: (v.x + Math.sin(t + v.s) * 4).toFixed(1), cy: v.y.toFixed(1), opacity: evap ? 0.7 : 0 }); });
        drops.forEach(d => { d.y += 260 * dt; if (d.y > GY - 20) d.y = CB + 4; f.set(d.el, { x1: d.x, y1: d.y.toFixed(1), x2: d.x - 3, y2: (d.y + 10).toFixed(1), opacity: rain }); });
      });
    }
  });

  G.def('t3-rainforest-layers', {
    t: 'Layers of the tropical rainforest', k: 'dia', h: 430,
    c: 'A side view of the forest, with heights in metres. Tap a label, or press Hide labels and name the layers and the adaptations.',
    draw(f) {
      const C = f.C, Y = m => 392 - m * 6.6;
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      f.text(8, 22, 'Height (m)', { cls: 'sm b', al: 'start' });
      f.line(46, Y(0), 46, Y(52), { stroke: C.ink3, 'stroke-width': 1 });
      for (let m = 0; m <= 50; m += 10) { f.line(42, Y(m), 46, Y(m), { stroke: C.ink3, 'stroke-width': 1 }); f.text(38, Y(m) + 4, String(m), { cls: 'sm mute', al: 'end' }); }
      f.rect(0, Y(0), f.W, f.H - Y(0), { fill: C.soil, stroke: 'none' });
      f.rect(50, Y(0) - 3, 430, 4, { fill: C.soil2, stroke: 'none' });
      const trunk = (x, h, w) => f.rect(x - w / 2, Y(h), w, Y(0) - Y(h), { fill: C.soil2, stroke: 'none' });
      const crown = (x, y, w, h, col) => f.path(f.smooth([[x - w / 2, y + h * 0.12], [x - w * 0.4, y - h * 0.34], [x - w * 0.14, y - h * 0.52], [x + w * 0.16, y - h * 0.48], [x + w * 0.42, y - h * 0.3], [x + w / 2, y + h * 0.14], [x + w * 0.24, y + h * 0.46], [x - w * 0.26, y + h * 0.44]], true), { fill: col, stroke: C.veg2, 'stroke-width': 1.2 });
      [[95, 18, 4], [205, 22, 5], [320, 30, 6], [440, 28, 6], [270, 14, 4], [385, 12, 4]].forEach(([x, h, w]) => trunk(x, h, w));
      trunk(160, 46, 9); trunk(420, 44, 8);
      f.path(`M138 ${Y(0)} Q152 ${Y(0) - 6} 156 ${Y(4)} L164 ${Y(4)} Q168 ${Y(0) - 6} 184 ${Y(0)}Z`, { fill: C.soil2, stroke: 'none' });
      crown(160, Y(47.5), 96, 40, C.veg); crown(420, Y(45.5), 84, 38, C.veg);
      f.path(f.smooth([[56, Y(30)], [80, Y(35)], [120, Y(33)], [150, Y(36)], [200, Y(34)], [250, Y(37)], [300, Y(34)], [350, Y(36)], [400, Y(33)], [440, Y(36)], [476, Y(31)], [470, Y(26)], [420, Y(25)], [360, Y(26.5)], [300, Y(24.5)], [240, Y(26)], [180, Y(25)], [120, Y(26)], [70, Y(25.5)]], true), { fill: C.leaf, stroke: C.veg2, 'stroke-width': 1.2 });
      crown(110, Y(17), 64, 42, C.veg); crown(270, Y(15), 70, 40, C.veg); crown(385, Y(13), 56, 38, C.veg); crown(456, Y(16), 46, 36, C.veg);
      [[80, 3], [205, 2.5], [330, 3.2], [455, 2.6]].forEach(([x, m]) => crown(x, Y(m), 44, 30, C.moss));
      f.path(`M236 ${Y(0)} Q250 ${Y(4)} 238 ${Y(8)} Q226 ${Y(12)} 240 ${Y(16)} Q252 ${Y(20)} 238 ${Y(24)}`, { stroke: C.veg2, 'stroke-width': 2.4 });
      f.line(160, Y(40), 190, Y(42.5), { stroke: C.soil2, 'stroke-width': 3 });
      f.path(`M184 ${Y(42.5)} l4 -12 l3 10 l5 -11 l2 12 l6 -8 l-1 9Z`, { fill: C.good, stroke: C.veg2, 'stroke-width': 1 });
      const lay = (y, s, d) => f.label(476, y, s, { at: [500, y], d });
      lay(Y(45), 'Emergents', 'the tallest trees, up to about 50 m or more, rising above the canopy in strong sun and wind.');
      lay(Y(30), 'Canopy', 'a dense, almost continuous layer of treetops about 30 m up. Most animals live here and most sunlight is caught here.');
      lay(Y(15), 'Under canopy', 'the understorey: younger trees and smaller species growing in shade.');
      lay(Y(4), 'Shrub layer', 'shrubs and young plants a few metres high, in deep shade.');
      f.label(476, Y(0) + 1, 'Forest floor', { at: [500, Y(0) + 16], d: 'dark and damp, as very little sunlight gets through. Covered in a thin layer of leaf litter that decomposes quickly.' });
      f.label(178, Y(0.6), 'Buttress roots', { at: [204, 410], al: 'start', d: 'large roots that spread out from the base of a tall tree to support it, as its other roots are shallow.' });
      f.label(240, Y(12), 'Liana', { at: [300, Y(9)], al: 'start', d: 'a woody climber rooted in the ground that grows up trees to reach the light.' });
      f.label(194, Y(44), 'Epiphyte', { at: [262, Y(41.5)], al: 'start', d: 'a plant, such as an orchid or bromeliad, that grows on a branch high up to reach light and takes water from the air.' });
    }
  });

  G.def('t3-nutrient-cycle', {
    t: 'The rainforest nutrient cycle', k: 'sim', h: 380,
    c: 'Circles show how many nutrients each store holds; arrow widths show how fast they move. Clear the forest and watch the stores shrink. The sizes come from a simple model, not measurements.',
    draw(f) {
      const C = f.C, P = { B: [320, 110], L: [168, 282], S: [472, 282] };
      const fat = col => {   // a thick arrow whose head grows with it
        const line = f.path('', { stroke: col }), head = f.path('', { fill: col, stroke: 'none' });
        return (S, Q, E, w, op) => {
          const dx = E[0] - Q[0], dy = E[1] - Q[1], d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d, hl = 7 + w * 1.1, hw = 4 + w * 0.8;
          const bx = E[0] - ux * hl, by = E[1] - uy * hl;
          f.set(line, { d: `M${S[0].toFixed(1)} ${S[1].toFixed(1)} Q${Q[0].toFixed(1)} ${Q[1].toFixed(1)} ${(bx + ux * 2).toFixed(1)} ${(by + uy * 2).toFixed(1)}`, 'stroke-width': w.toFixed(1), opacity: op == null ? 1 : op, 'stroke-linecap': 'butt' });
          f.set(head, { d: `M${E[0].toFixed(1)} ${E[1].toFixed(1)} L${(bx - uy * hw).toFixed(1)} ${(by + ux * hw).toFixed(1)} L${(bx + uy * hw).toFixed(1)} ${(by - ux * hw).toFixed(1)}Z`, opacity: op == null ? 1 : op });
        };
      };
      const A = { fall: fat(C.veg2), dec: fat(C.soil2), up: fat(C.veg2), rain: fat(C.cool), wea: fat(C.rock2), lea: fat(C.bad), run: fat(C.bad) };
      const circ = { B: f.circle(0, 0, 10, { fill: C.leaf, stroke: C.veg2, 'stroke-width': 1.4 }), L: f.circle(0, 0, 10, { fill: C.soil, stroke: C.soil2, 'stroke-width': 1.4 }), S: f.circle(0, 0, 10, { fill: C.clay, stroke: C.soil2, 'stroke-width': 1.4 }) };
      f.text(P.B[0], P.B[1] + 5, 'Biomass', { cls: 'b halo', al: 'middle' }); f.text(P.L[0], P.L[1] + 5, 'Litter', { cls: 'b halo', al: 'middle' }); f.text(P.S[0], P.S[1] + 5, 'Soil', { cls: 'b halo', al: 'middle' });
      f.text(190, 176, 'Fallout', { cls: 'sm halo', al: 'end' }); f.text(450, 176, 'Uptake', { cls: 'sm halo', al: 'start' }); f.text(320, 330, 'Decomposition', { cls: 'sm halo', al: 'middle' });
      f.text(334, 26, 'Nutrients in rain', { cls: 'sm halo mute', al: 'start' }); f.text(486, 366, 'Weathering', { cls: 'sm halo mute', al: 'start' });
      f.text(600, 236, 'Leaching', { cls: 'sm halo', al: 'end', fill: C.bad }); f.text(40, 236, 'Runoff', { cls: 'sm halo', al: 'start', fill: C.bad });
      const sl = f.slider({ l: 'Forest cleared', min: 0, max: 100, step: 5, v: 0, u: '%', on: upd });
      function upd() {
        const c = sl.get() / 100;
        const st = { B: 100 * (1 - c) + 1, L: 10 * (1 - c) + 1.5, S: 26 * (1 - 0.65 * c) };
        const fl = { fall: 30 * (1 - c), dec: 30 * (1 - c) + 2, up: 32 * (1 - c), rain: 3, wea: 4, lea: 5 + 22 * c, run: 1 + 16 * c };
        const r = {}; Object.keys(st).forEach(k => { r[k] = 7 * Math.sqrt(st[k]); f.set(circ[k], { cx: P[k][0], cy: P[k][1], r: r[k].toFixed(1) }); });
        const w = v => 1.5 + v * 0.28;
        const edge = (a, b, ra, rb, bend, key) => {
          const [x1, y1] = P[a], [x2, y2] = P[b], dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d;
          A[key]([x1 + ux * (ra + 6), y1 + uy * (ra + 6)], [(x1 + x2) / 2 - uy * bend, (y1 + y2) / 2 + ux * bend], [x2 - ux * (rb + 6), y2 - uy * (rb + 6)], w(fl[key]), fl[key] > 0.5 ? 1 : 0.15);
        };
        edge('B', 'L', r.B, r.L, 26, 'fall'); edge('L', 'S', r.L, r.S, 24, 'dec'); edge('S', 'B', r.S, r.B, 26, 'up');
        A.rain([320, 8], [320, 30], [320, P.B[1] - r.B - 6], w(fl.rain));
        A.wea([P.S[0], 374], [P.S[0], 340], [P.S[0], P.S[1] + r.S + 6], w(fl.wea));
        A.lea([P.S[0] + r.S * 0.8, P.S[1] + r.S * 0.6], [590, P.S[1] + 24], [616, P.S[1] + 84], w(fl.lea));
        A.run([P.L[0] - r.L * 0.8, P.L[1] + r.L * 0.6], [60, P.L[1] + 24], [26, P.L[1] + 84], w(fl.run));
        f.out(c === 0 ? 'Standing forest: most nutrients are stored in the <b>biomass</b>. Leaves fall, <b>decompose</b> quickly in the heat and wet, and shallow roots take the nutrients up again at once, so the <b>litter</b> and <b>soil</b> stores stay small.'
          : c < 0.6 ? `<b>${Math.round(c * 100)}% cleared.</b> With fewer trees the <b>biomass</b> store shrinks and less leaf litter falls. Heavy rain <b>leaches</b> nutrients out of the bare soil and washes them away in <b>runoff</b>.`
            : `<b>${Math.round(c * 100)}% cleared.</b> The cycle is broken: there is almost no biomass or litter to recycle nutrients, and heavy rain leaches and erodes the soil. Within a few years the soil is <b>infertile</b>.`);
      }
      upd();
    }
  });

  /* ---------- s3-4 Deforestation ---------- */
  G.def('t3-deforestation-causes', {
    t: 'Causes of deforestation', k: 'dia', h: 380,
    c: 'A rainforest from above. Each cleared patch has a different cause. Tap a label, or press Hide labels and name the causes.',
    draw(f) {
      const C = f.C, R = f.rand(11);
      f.rect(0, 0, f.W, f.H, { fill: C.leaf, stroke: 'none' });
      const roadY = x => 256 - x * 0.06 + 6 * Math.sin(x / 90);
      f.path('M20 268 L250 262 L256 362 L24 368Z', { fill: '#c9d39a', stroke: C.veg2, 'stroke-width': 1 });
      f.path('M20 316 L254 312 M136 266 L140 366', { stroke: C.soil2, 'stroke-width': 1, 'stroke-dasharray': '3 3' });
      f.path('M452 248 L624 238 L626 348 L456 354Z', { fill: C.sand, stroke: C.land2, 'stroke-width': 1 });
      for (let i = 0; i < 9; i++) f.line(460, 260 + i * 10.5, 622, 250 + i * 10.5, { stroke: C.land2, 'stroke-width': 1 });
      f.path(f.smooth([[226, 60], [300, 54], [330, 96], [300, 140], [236, 140], [208, 100]], true), { fill: C.land2, stroke: C.rock2, 'stroke-width': 1 });
      [[268, 98, 46, 30], [268, 98, 30, 18], [268, 98, 14, 8]].forEach(([x, y, rx, ry]) => f.path(`M${x - rx} ${y} a${rx} ${ry} 0 1 0 ${rx * 2} 0 a${rx} ${ry} 0 1 0 ${-rx * 2} 0`, { fill: C.rock, stroke: C.rock2, 'stroke-width': 1 }));
      f.path(f.smooth([[440, 26], [540, 30], [566, 70], [520, 104], [440, 102], [414, 66]], true), { fill: C.water, stroke: C.water2, 'stroke-width': 1.2 });
      f.path('M440 30 Q500 20 560 34', { stroke: C.veg2, 'stroke-width': 1, 'stroke-dasharray': '2 3' });
      f.line(456, 104, 506, 104, { stroke: C.ink, 'stroke-width': 4 });
      f.path(f.smooth([[480, 106], [470, 150], [420, 186], [400, 240], [384, 300], [396, 380]]), { stroke: C.water2, 'stroke-width': 4 });
      f.path('M300 120 Q350 150 424 180', { stroke: C.mud, 'stroke-width': 2.4 });
      f.path(f.smooth([[530, 130], [610, 124], [626, 180], [580, 206], [520, 196]], true), { fill: C.land, stroke: C.land2, 'stroke-width': 1 });
      for (let i = 0; i < 14; i++) f.circle(540 + R() * 70, 140 + R() * 52, 2.2, { fill: C.soil2, stroke: 'none' });
      for (let i = 0; i < 160; i++) {
        const x = R() * f.W, y = R() * f.H, inside = (x < 262 && y > 258) || (x > 448 && y > 234 && y < 358) || (x > 200 && x < 336 && y > 50 && y < 146) || (x > 408 && x < 572 && y < 112) || (x > 512 && y > 120 && y < 212) || Math.abs(y - roadY(x)) < 16 || (x > 290 && x < 380 && y > 210 && y < 250);
        if (!inside) f.circle(x, y, 3 + R() * 3, { fill: C.veg2, stroke: 'none', opacity: 0.55 });
      }
      [[90, 210], [160, 206], [570, 214]].forEach(([x, y]) => f.path(`M${x} ${roadY(x)} L${x + 8} ${y - 40}`, { stroke: C.road, 'stroke-width': 1.6 }));
      let d = ''; for (let x = 0; x <= f.W; x += 20) d += (x ? 'L' : 'M') + x + ' ' + roadY(x).toFixed(1); f.path(d, { stroke: C.road, 'stroke-width': 3.5 });
      f.path(`M566 ${roadY(566)} L560 200`, { stroke: C.road, 'stroke-width': 1.6 });
      f.path(`M262 ${roadY(262)} L264 142`, { stroke: C.road, 'stroke-width': 1.6 });
      [[300, 222], [316, 230], [334, 220], [350, 230], [366, 222], [306, 238], [340, 238]].forEach(([x, y]) => f.rect(x - 5, y - 4, 10, 8, { fill: C.built, stroke: C.ink3, 'stroke-width': 0.8 }));
      for (let i = 0; i < 18; i++) f.circle(40 + R() * 200, 280 + R() * 76, 2.4, { fill: C.ink2, stroke: 'none' });
      f.label(130, 286, 'Cattle ranch', { dot: false, d: 'large areas are cleared for grazing land. In the Amazon it is the biggest cause of deforestation.' });
      f.label(540, 298, 'Soya fields', { dot: false, d: 'forest is cleared for commercial crops such as soya and palm oil.' });
      f.label(268, 98, 'Mine', { at: [196, 40], al: 'end', d: 'gold, iron ore and bauxite are mined, clearing forest and polluting rivers.' });
      f.label(481, 104, 'HEP dam', { at: [488, 66], d: 'a dam for hydroelectric power floods a large area of forest behind it.' });
      f.label(570, 128, 'Logging', { dot: false, d: 'valuable hardwoods such as mahogany and teak are cut for timber, often illegally. Logging roads open the forest to others.' });
      f.label(40, roadY(40), 'Road', { at: [30, 230], al: 'start', d: 'roads and railways open up remote forest to loggers, farmers and settlers, so more forest is cleared along them.' });
      f.label(334, 228, 'Settlement', { at: [340, 196], d: 'growing populations and resettlement schemes move people into the forest, who clear land for homes and farms.' });
      f.label(420, 182, 'Polluted river', { at: [404, 156], al: 'end', d: 'waste from mining pollutes rivers.' });
    }
  });

  G.def('t3-deforestation-effects', {
    t: 'What happens when the forest is cleared', k: 'sim', h: 380,
    c: 'Clear more of the forest and watch what happens to the rain, the soil and the river. The bars come from a simple model, not real data.',
    draw(f) {
      const C = f.C, gy = x => 170 + x * 0.36, N = 9;
      f.rect(0, 0, 384, f.H, { fill: C.sky, stroke: 'none' });
      const soil = f.path('', { fill: C.soil2, stroke: 'none' });
      f.path(`M0 ${gy(0) + 40} L326 ${gy(326) + 40} L326 ${f.H} L0 ${f.H}Z`, { fill: C.rock, stroke: 'none' });
      const river = f.path('M326 300 Q352 330 384 300 L384 380 L326 380Z', { fill: C.water, stroke: C.water2, 'stroke-width': 1.2 });
      const top = f.path('', { fill: C.soil, stroke: C.soil2, 'stroke-width': 1.2 });
      const ORDER = [4, 1, 7, 2, 6, 0, 8, 3, 5], trees = [];
      for (let i = 0; i < N; i++) {
        const x = 22 + i * 34, y = gy(x), g = f.g();
        f.rect(x - 2.5, y - 34, 5, 34, { fill: C.soil2, stroke: 'none' }, g);
        f.circle(x, y - 46, 17, { fill: C.leaf, stroke: C.veg2, 'stroke-width': 1.2 }, g);
        const stump = f.rect(x - 3, y - 6, 6, 6, { fill: C.soil2, stroke: 'none', opacity: 0 });
        trees.push({ x, y, g, stump });
      }
      const runA = f.arrowPath('', { stroke: C.water2 }), infA = f.g();
      const R = f.rand(3), drops = []; const dG = f.g();
      for (let i = 0; i < 40; i++) drops.push({ x: 8 + R() * 316, y: R() * 200, el: f.line(0, 0, 0, 0, { stroke: C.cool, 'stroke-width': 1.4 }, dG) });
      const BARS = [['Interception', C.leaf], ['Transpiration', C.veg2], ['Carbon stored', C.ink2], ['Surface runoff', C.water2], ['Soil erosion', C.soil2]];
      const bars = BARS.map(([s, col], i) => { const y = 34 + i * 68; f.text(404, y, s, { cls: 'sm b', al: 'start' }); f.rect(404, y + 10, 220, 16, { fill: C.faint, stroke: 'none', rx: 4 }); return f.rect(404, y + 10, 10, 16, { fill: col, stroke: 'none', rx: 4 }); });
      let c = 0;
      const sl = f.slider({ l: 'Forest cleared', min: 0, max: 100, step: 10, v: 0, u: '%', on: upd });
      function upd() {
        c = sl.get() / 100;
        trees.forEach((t, i) => { const gone = ORDER.indexOf(i) < Math.round(c * N); t.g.setAttribute('opacity', gone ? 0 : 1); t.stump.setAttribute('opacity', gone ? 1 : 0); });
        const ero = Math.pow(c, 1.2), th = 26 - 18 * ero;
        top.setAttribute('d', `M0 ${gy(0)} L326 ${gy(326)} L326 ${gy(326) + th} L0 ${gy(0) + th}Z`);
        soil.setAttribute('d', `M0 ${gy(0)} L326 ${gy(326)} L326 ${gy(326) + 40} L0 ${gy(0) + 40}Z`);
        river.setAttribute('fill', c > 0.35 ? (c > 0.7 ? '#b3a888' : '#a9b9a8') : C.water);
        const run = 0.12 + 0.88 * c;
        f.set(runA, { d: `M60 ${gy(60) - 6} L300 ${gy(300) - 6}`, 'stroke-width': (1 + run * 5).toFixed(1), opacity: 0.4 + 0.6 * run });
        f.clear(infA); [70, 170, 270].forEach(x => f.arrow(x, gy(x) + 4, x, gy(x) + 4 + 30 * (1 - 0.75 * c), { stroke: C.cool, 'stroke-width': 1.6 }, infA));
        [1 - c, 1 - c, 1 - c, run, 0.05 + 0.95 * ero].forEach((v, i) => bars[i].setAttribute('width', Math.max(6, 220 * v).toFixed(1)));
        f.out(c === 0 ? 'Standing forest: the canopy <b>intercepts</b> much of the rain, and roots and leaf litter help it soak in. Trees <b>transpire</b> water that forms clouds and rain, and store a lot of <b>carbon</b>.'
          : `<b>${Math.round(c * 100)}% cleared.</b> Less <b>interception</b>, so rain hits bare ground and more flows over it as <b>surface runoff</b>, carrying soil away (<b>soil erosion</b>). ${c >= 0.4 ? 'Rivers fill with sediment, so they flood more. ' : ''}Less <b>transpiration</b> means less local rain, and burning or rotting trees release <b>carbon dioxide</b>.`);
      }
      upd();
      f.loop((t, dt) => {
        drops.forEach(d => {
          d.y += 240 * dt;
          const tree = trees.find(q => q.g.getAttribute('opacity') !== '0' && Math.abs(q.x - d.x) < 16);
          const stop = tree ? tree.y - 60 : gy(d.x);
          if (d.y > stop) d.y = -10 - R() * 40;
          f.set(d.el, { x1: d.x, y1: d.y.toFixed(1), x2: d.x - 2, y2: (d.y + 8).toFixed(1) });
        });
      });
    }
  });
})(window.GeoFig);
