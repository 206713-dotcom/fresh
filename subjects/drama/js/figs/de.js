/* Fresh Drama figures: staging and design (format in js/fig.js). Sound is made in the browser (Web Audio), and only after Play sound is pressed. */
(function (F) {
  'use strict';
  F.def('de-areas', { t: 'The areas of the stage', k: 'dia', h: 370, c: 'Left and right belong to the actor, who is facing the audience. Hide the labels and test yourself.',
    draw(f) {
      const C = f.C; f.rect(0, 0, 640, 370, { fill: C.house, stroke: 'none' }); const X = y => 60 - (y - 30) * .13;
      f.poly([[74, 34], [566, 34], [610, 262], [30, 262]], { fill: C.floor, stroke: C.floor2, 'stroke-width': 3 });
      const at = (u, v) => { const y = 34 + v * 228, l = 74 - v * 44, r = 566 + v * 44; return [l + u * (r - l), y]; };
      [1 / 3, 2 / 3].forEach(u => { const a = at(u, 0), b = at(u, 1); f.line(a[0], a[1], b[0], b[1], { stroke: 'rgba(80,45,20,.35)', 'stroke-dasharray': '5 5' }); }); [1 / 3, 2 / 3].forEach(v => { const a = at(0, v), b = at(1, v); f.line(a[0], a[1], b[0], b[1], { stroke: 'rgba(80,45,20,.35)', 'stroke-dasharray': '5 5' }); });
      const N = [['Up right', 'Up centre', 'Up left'], ['Right', 'Centre', 'Left'], ['Down right', 'Down centre', 'Down left']], D = [['Far from the audience, on the actor’s right. Good for a distant or secret moment.', 'A strong place for an entrance: everyone sees who arrives.', 'Far away, on the actor’s left.'], ['On the actor’s right.', 'Visible to all. Useful for the main action.', 'On the actor’s left.'], ['Close to the audience, on the actor’s right. Good for something intimate.', 'The strongest position: close and central.', 'Close to the audience, on the actor’s left.']];
      N.forEach((r, i) => r.forEach((n, j) => { const p = at(1 / 6 + j / 3, 1 / 6 + i / 3); f.label(p[0], p[1] + 5, n, { at: [p[0], p[1] + 5], al: 'middle', dot: false, d: D[i][j] }); }));
      for (let r = 0; r < 2; r++) for (let i = 0; i < 15; i++) f.path(`M${64 + i * 36.5 - 11} ${312 + r * 30}a11 11 0 0 1 22 0v9h-22z`, { fill: r ? C.seat2 : C.seat, stroke: 'none' });
      f.text(320, 288, 'Audience', { al: 'middle', cls: 'sm', fill: '#fff' });
    } });

  F.def('de-stages', { t: 'Types of staging: who can see the actor’s face?', k: 'sim', h: 400, c: 'Seen from above. Choose a type of staging, drag the actor and turn them round. Gold seats can see the front of the face. A simple model: anyone within 80° of where the actor faces.',
    draw(f) {
      const C = f.C; let T = 0, ax = 320, ay = 190, ang = 90; f.rect(0, 0, 640, 400, { fill: C.house, stroke: 'none' }); const g = f.g(), sg = f.g();
      const row = (x, y, n, dx, dy) => Array.from({ length: n }, (_, i) => [x + i * dx, y + i * dy]);
      const TY = [
        ['Proscenium arch', [150, 60, 340, 180], [...row(140, 300, 11, 36, 0), ...row(122, 336, 12, 36, 0), ...row(140, 372, 11, 36, 0)], 'The audience is on one side, looking through a frame. Easy to hide scene changes; harder to feel close.'],
        ['End-on', [150, 60, 340, 180], [...row(140, 290, 11, 36, 0), ...row(122, 326, 12, 36, 0), ...row(140, 362, 11, 36, 0)], 'One side, with no arch. Simple and clear, and possible in almost any hall.'],
        ['Thrust', [230, 40, 180, 250], [...row(230, 324, 6, 36, 0), ...row(212, 360, 7, 36, 0), ...row(192, 92, 6, 0, 36), ...row(156, 92, 6, 0, 36), ...row(448, 92, 6, 0, 36), ...row(484, 92, 6, 0, 36)], 'Three sides. The audience is close, and there is still a back wall for the set.'],
        ['In the round', [220, 110, 200, 180], [...row(230, 324, 6, 36, 0), ...row(212, 360, 7, 36, 0), ...row(230, 76, 6, 36, 0), ...row(212, 40, 7, 36, 0), ...row(184, 128, 5, 0, 36), ...row(148, 128, 5, 0, 36), ...row(456, 128, 5, 0, 36), ...row(492, 128, 5, 0, 36)], 'Every side. Nobody is far away, but someone always sees a back. Keep turning, and avoid tall set.'],
        ['Traverse', [80, 140, 480, 120], [...row(104, 294, 13, 36, 0), ...row(104, 330, 13, 36, 0), ...row(104, 106, 13, 36, 0), ...row(104, 70, 13, 36, 0)], 'Two sides, facing each other, like a street or a tennis court. The audience can see the other half reacting.'],
        ['Promenade', [40, 40, 560, 320], [[120, 250], [150, 280], [190, 262], [230, 300], [260, 270], [300, 310], [345, 290], [390, 306], [430, 268], [470, 290], [500, 245], [160, 230], [215, 232], [400, 240], [455, 225]], 'The audience stands and follows the action from place to place. Exciting, but moving people safely needs planning.']];
      const upd = () => {
        const [n, r, seats, t] = TY[T]; f.clear(g); f.clear(sg); f.rect(r[0], r[1], r[2], r[3], { fill: C.floor, stroke: C.floor2, 'stroke-width': 3, rx: 4 }, g);
        if (T === 0) { f.path('M112 60H150V246H112zM490 60H528V246H490z', { fill: C.plum, stroke: 'none' }, g); f.path('M112 244H176M464 244H528', { stroke: C.amber, 'stroke-width': 7 }, g); }
        if (T < 3) f.line(r[0], r[1], r[0] + r[2], r[1], { stroke: C.wall, 'stroke-width': 8 }, g);
        ax = f.clamp(ax, r[0] + 18, r[0] + r[2] - 18); ay = f.clamp(ay, r[1] + 18, r[1] + r[3] - 18);
        const a = ang * Math.PI / 180; f.path(`M${ax} ${ay}L${ax + Math.cos(a - .45) * 74} ${ay + Math.sin(a - .45) * 74}A74 74 0 0 1 ${ax + Math.cos(a + .45) * 74} ${ay + Math.sin(a + .45) * 74}Z`, { fill: 'rgba(240,166,58,.35)', stroke: 'none' }, g);
        let see = 0; seats.forEach(s => { let d = Math.abs(Math.atan2(s[1] - ay, s[0] - ax) - a) % (2 * Math.PI); if (d > Math.PI) d = 2 * Math.PI - d; const ok = d < 80 * Math.PI / 180; if (ok) see++; f.circle(s[0], s[1], 11, { fill: ok ? C.amber : C.house2, stroke: ok ? '#fff' : '#6d5a78', 'stroke-width': 1.5 }, sg); });
        f.set(A, { transform: `translate(${ax} ${ay}) rotate(${ang})` }); f.out(`<b>${n}: ${see} of ${seats.length} seats see the face.</b> ${t}`);
      };
      const A = f.g(); f.path('M-9 -21Q12 0 -9 21Q-17 0 -9 -21Z', { fill: C.plum, stroke: '#fff', 'stroke-width': 1.5 }, A); f.circle(0, 0, 12, { fill: C.skin, stroke: '#fff', 'stroke-width': 1.5 }, A); f.path('M11 -4L18 0L11 4Z', { fill: C.skin, stroke: 'none' }, A);
      f.drag(A, { label: 'The actor', on: (x, y) => { ax = x; ay = y; upd(); }, key: (dx, dy) => { ax += dx * 12; ay += dy * 12; upd(); } });
      f.choice({ l: 'Staging', o: TY.map(x => x[0]), on: i => { T = i; const r = TY[i][1]; ax = r[0] + r[2] / 2; ay = r[1] + r[3] / 2; upd(); } }); f.slider({ l: 'The actor faces', min: 0, max: 345, step: 15, v: ang, on: v => { ang = v; upd(); }, fmt: v => v === 90 ? 'downstage' : v === 270 ? 'upstage' : v + '°' }); upd();
    } });

  F.def('de-plan', { t: 'A ground plan for The Last Ferry', k: 'dia', h: 390, c: 'One designer’s answer, drawn from above on a thrust stage. Each label gives the reason as well as the thing. Yours could be quite different.',
    draw(f) {
      const C = f.C; f.rect(0, 0, 640, 390, { fill: C.paper, stroke: 'none' }); f.path('M130 48H510V330H130Z', { fill: '#f0e2cd', stroke: 'none' }); f.path('M130 330V48H416M476 48H510V330', { stroke: C.ink, 'stroke-width': 6 });
      f.path('M476 48A60 60 0 0 0 416 108L416 48', { stroke: C.ink2, 'stroke-dasharray': '4 4' }); f.line(416, 48, 416, 108, { stroke: C.ink, 'stroke-width': 3 });
      f.rect(300, 44, 40, 9, { fill: C.amber, stroke: C.ink }); f.path('M133 128H232V52', { stroke: C.clay, 'stroke-width': 8 }); f.rect(160, 124, 44, 9, { fill: '#fff', stroke: C.ink });
      f.rect(176, 240, 120, 30, { fill: '#c79a62', stroke: C.ink }); f.rect(396, 166, 34, 22, { fill: C.coat, stroke: C.ink }); f.line(508, 160, 508, 250, { stroke: C.blue, 'stroke-width': 9 });
      f.path('M210 208Q330 210 440 118', { stroke: C.rose, 'stroke-width': 2, 'stroke-dasharray': '6 5' }); f.arrow(430, 126, 444, 114, { stroke: C.rose, 'stroke-width': 2 });
      f.label(320, 48, 'Clock', { at: [320, 26], d: 'High on the back wall, up centre, and lit all scene, so the deadline is never forgotten.' }); f.label(446, 58, 'Door to jetty', { at: [470, 26], al: 'start', d: 'Up left, so Nell must cross the whole space to leave. White light and wind come through it.' });
      f.label(182, 132, 'Ticket hatch', { at: [118, 100], al: 'end', d: 'Mara is framed and shut in until line 99, when she finally steps out.' }); f.label(236, 256, 'Bench', { at: [118, 262], al: 'end', d: 'Down right. “Your mother sat there. Same bench.” It is close to the audience.' });
      f.label(413, 178, 'Suitcase', { at: [528, 130], al: 'start', d: 'Between brother and sister for most of the scene.' }); f.label(508, 220, 'Window', { at: [528, 236], al: 'start', d: 'Rain by sound and light. The ferry’s beam sweeps through here at line 77.' });
      f.label(318, 202, 'Nell’s last walk', { at: [350, 236], al: 'start', col: C.rose, d: 'The longest move in the extract, kept clear of furniture.' });
      const s = { fill: C.seat, stroke: 'none' }; for (let i = 0; i < 9; i++) f.circle(168 + i * 38, 358, 10, s); for (let i = 0; i < 3; i++) { f.circle(98, 300 + i * 27 - 8, 9, s); f.circle(542, 300 + i * 27 - 8, 9, s); } f.text(320, 385, 'Audience on three sides', { al: 'middle', cls: 'sm mute' });
    } });

  F.def('de-costume', { t: 'A labelled costume design: Mrs Pemberton-Smythe', k: 'dia', h: 430, c: 'What a quick exam sketch can do: every label says what it is, and tapping it says why.',
    draw(f) {
      const C = f.C, O = { stroke: C.ink, 'stroke-width': 2 }; f.rect(0, 0, 640, 430, { fill: C.paper, stroke: 'none' });
      f.path('M262 402Q272 292 292 224L286 146Q320 130 354 146L348 224Q370 292 384 402Q350 414 320 404Q290 414 262 402Z', { ...O, fill: '#7d3f97' }); f.path('M292 224Q320 236 348 224', O); f.path('M286 382Q300 372 312 384M334 386Q350 374 364 388', { stroke: C.ink2 });
      f.path('M286 148Q262 172 252 214L262 232', { ...O, 'stroke-width': 12, stroke: C.skin }); f.path('M354 148Q392 158 404 120L398 96', { ...O, 'stroke-width': 12, stroke: C.skin }); f.path('M253 206L262 232', { ...O, 'stroke-width': 13, stroke: '#f3ecf5' }); f.path('M404 128L398 96', { ...O, 'stroke-width': 13, stroke: '#f3ecf5' });
      f.path('M312 116H328V138H312Z', { fill: C.skin, stroke: 'none' }); f.circle(320, 92, 27, { ...O, fill: C.skin }); f.path('M292 92Q284 46 320 40Q360 44 348 94Q342 66 320 68Q300 68 292 92Z', { ...O, fill: '#b98a4a' }); f.circle(322, 34, 13, { ...O, fill: '#b98a4a' });
      f.path('M338 30Q352 8 372 14Q360 26 344 38', { ...O, fill: C.teal }); f.circle(311, 92, 2.4, { fill: C.ink, stroke: 'none' }); f.circle(330, 92, 2.4, { fill: C.ink, stroke: 'none' }); f.path('M310 104Q320 110 330 103', { stroke: C.bad, 'stroke-width': 3 });
      for (let i = 0; i < 9; i++) { const a = Math.PI * (.12 + i * .095); f.circle(320 + Math.cos(a) * 25, 130 + Math.sin(a) * 19, 4, { fill: '#fff', stroke: C.ink2, 'stroke-width': 1 }); } f.path('M296 406L286 420H304M346 406L352 420H336', O);
      f.label(366, 16, 'Feather', { at: [440, 34], d: 'Slightly bent. It bounces when she is excited, so it does some of the comedy.' }); f.label(301, 48, 'Piled-up hair', { at: [196, 52], d: 'Very grand, held by too many pins. By line 83 it has collapsed.' });
      f.label(340, 143, 'Fake pearls', { at: [446, 176], d: 'Large enough for the back row to see that they are not real.' }); f.label(256, 218, 'White gloves', { at: [186, 206], d: 'Spotless at the start. She pulls them straight whenever she is nervous.' });
      f.label(352, 264, 'Evening dress', { at: [440, 264], d: 'Purple satin, worn at breakfast. The wrong clothes for the time of day show how hard she is trying.' }); f.label(300, 378, 'Mended hem', { at: [196, 358], d: 'Different thread, seen on the stairs. The money has run out.' }); f.label(346, 414, 'Worn-out shoes', { at: [440, 392], d: 'Flat and old, for running up and down stairs. Practical for the actor, and the truth under the dress.' });
    } });

  F.def('de-light', { t: 'Light the stage', k: 'sim', h: 340, c: 'A simple model of one actor in a bare room. In a real theatre a state is built from several lanterns at once.',
    draw(f) {
      const C = f.C, id = 'dl' + Math.random().toString(36).slice(2, 7), COL = [['Amber', '#ffb545', 'warmth, safety, evening'], ['Steel blue', '#7fb0e8', 'cold, night, distance'], ['White', '#fff6e6', 'truth, exposure, daylight'], ['Red', '#e8503f', 'danger, passion or anger'], ['Green', '#7fcf8a', 'something unnatural or unwell']];
      const DIR = [['Front', 'the face is clear and honest'], ['Side', 'the body is sculpted: half seen, half hidden'], ['Back', 'only a silhouette, so we wonder who it is'], ['Top', 'the eyes are in shadow, and the person looks alone'], ['Below', 'huge shadows and a strange face']]; let c = 0, d = 0, I = 70, w = 60;
      f.defs.insertAdjacentHTML('beforeend', `<radialGradient id="${id}"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`);
      f.rect(0, 0, 640, 340, { fill: '#120c17', stroke: 'none' }); const g = f.g();
      const upd = () => {
        f.clear(g); const col = COL[c][1], k = I / 100, wd = 60 + w * 2.1, face = d === 2 ? 0 : d === 3 ? .35 : d === 1 ? .7 : 1;
        f.rect(0, 0, 640, 250, { fill: col, stroke: 'none', opacity: (.06 + (d === 0 ? .2 : .05) * w / 60) * k }, g); f.path('M0 250H640V340H0Z', { fill: '#4a3425', stroke: 'none' }, g); f.path('M0 250H640V340H0Z', { fill: col, stroke: 'none', opacity: .14 * k }, g);
        const beam = { fill: col, stroke: 'none', opacity: .24 * k + .02 }, pool = (x, rx, o) => f.set(f.circle(0, 0, 1, { fill: col, stroke: 'none', opacity: o * k, transform: `translate(${x} 292) scale(${rx} ${rx * .17})` }, g), {});
        if (d === 0) { f.path(`M300 -40L${320 - wd} 300H${320 + wd}L340 -40Z`, { ...beam, opacity: .12 * k }, g); pool(320, wd, .6); }
        if (d === 1) { f.path(`M-10 60L-10 96L640 ${190 + w}V${150 - w * .6}Z`, beam, g); pool(400, wd * 1.2, .4); }
        if (d === 2) { f.path(`M312 20L${320 - wd} 262L${320 - wd * 1.4} 340H${320 + wd * 1.4}L${320 + wd} 262L328 20Z`, beam, g); f.circle(320, 22, 9 + 8 * k, { fill: col, stroke: 'none', opacity: .4 + .6 * k }, g); }
        if (d === 3) { f.path(`M312 -10L${320 - wd * .7} 294H${320 + wd * .7}L328 -10Z`, beam, g); pool(320, wd * .7, .75); }
        if (d === 4) { f.path(`M310 336L${320 - wd * 1.5} 0H${320 + wd * 1.5}L330 336Z`, { ...beam, opacity: .16 * k }, g); f.path('M262 0Q250 120 280 250H360Q390 120 378 0Z', { fill: '#0a060d', stroke: 'none', opacity: .55 }, g); }
        const P = 'M313 140H327V150Q345 151 351 160Q357 172 361 206Q362 214 357 215Q351 215 350 208L343 176L342 208L345 250L347 291Q354 293 354 297H330L322 226H318L310 297H286Q286 293 293 291L295 250L298 208L297 176L290 208Q289 215 283 215Q278 214 279 206Q283 172 289 160Q295 151 313 150Z', H = { fill: '#1b1420', stroke: 'none' };
        f.path(P, H, g); f.circle(320, 124, 21, H, g); f.path(P, { fill: col, stroke: 'none', opacity: .72 * k * (d === 2 ? .03 : d === 3 ? .45 : 1) }, g); f.circle(320, 124, 21, { fill: col, stroke: 'none', opacity: .95 * k * face }, g);
        if (d === 1) { f.path('M320 103A21 21 0 0 1 320 145Z', { fill: '#120c17', stroke: 'none', opacity: .85 }, g); f.path('M320 140H327V150Q345 151 351 160Q357 172 361 206Q362 214 357 215Q351 215 350 208L343 176L342 208L345 250L347 291Q354 293 354 297H330L322 226H320Z', { fill: '#120c17', stroke: 'none', opacity: .8 }, g); }
        if (d === 3) { f.path('M301 122Q320 112 339 122V136Q320 146 301 136Z', { fill: '#120c17', stroke: 'none', opacity: .75 }, g); f.path('M302 113A21 21 0 0 1 338 113', { stroke: col, 'stroke-width': 4, opacity: k }, g); }
        if (d === 2) f.path('M299 122A21 21 0 1 1 341 122M280 202Q283 172 289 160Q295 151 312 150M328 150Q345 151 351 160Q357 172 360 202', { stroke: col, 'stroke-width': 3, opacity: k }, g);
        if (d === 0 || d === 4) { f.circle(312, 122, 2.4, { fill: '#1b1420', stroke: 'none' }, g); f.circle(328, 122, 2.4, { fill: '#1b1420', stroke: 'none' }, g); if (d === 4) f.path('M308 114L316 117M332 114L324 117M311 135Q320 131 329 135', { stroke: '#1b1420', 'stroke-width': 2.4 }, g); }
        const inten = I < 35 ? 'low' : I > 75 ? 'high' : 'medium'; f.out(`<b>${COL[c][0]} ${['front light', 'side light', 'back light', 'top light', 'light from below'][d]}, ${inten} intensity, ${w < 35 ? 'tight' : w > 75 ? 'wide' : 'medium'} beam.</b> It could suggest ${COL[c][2]}; ${DIR[d][1]}.${w < 35 ? ' The tight beam cuts them off from the world.' : ''}`);
      };
      f.choice({ l: 'Colour', o: COL.map(x => x[0]), on: i => { c = i; upd(); } }); f.choice({ l: 'Direction', o: DIR.map(x => x[0]), on: i => { d = i; upd(); } });
      f.slider({ l: 'Intensity', min: 10, max: 100, step: 5, v: I, on: v => { I = v; upd(); }, fmt: v => v + '%' }); f.slider({ l: 'Beam', min: 10, max: 100, step: 5, v: w, on: v => { w = v; upd(); }, fmt: v => v < 35 ? 'tight' : v > 75 ? 'wide' : 'medium' }); upd();
    } });

  F.def('de-sound', { t: 'Mix the storm', k: 'sim', h: 230, c: 'Press Play sound, then balance the layers for The Last Ferry. The sounds are made by your browser, so they are only sketches of the real thing. Wear headphones in class.',
    draw(f) {
      const C = f.C, L = [['Rain', '#7fa6d9', 45], ['Wind', '#a98bb5', 40], ['Clock', '#f0a63a', 30]], v = L.map(x => x[2]); let ac = null, gains = [], on = false, timer = 0, clk = null, horn = 0;
      f.rect(0, 0, 640, 230, { fill: C.house, stroke: 'none' }); const bars = L.map((x, i) => { f.text(24, 52 + i * 62, x[0], { cls: 'b', fill: '#fff' }); f.rect(110, 34 + i * 62, 500, 28, { fill: C.house2, stroke: 'none', rx: 8 }); return f.path('', { stroke: x[1], 'stroke-width': 3 }); });
      const say = () => { const m = v.indexOf(Math.max(...v)); f.out(Math.max(...v) < 8 ? '<b>Almost silence.</b> After a storm this will feel enormous. Which line would you place in it?' : v[2] > 55 && v[2] >= v[0] ? '<b>The clock leads.</b> The scene is now about time running out.' : v[0] + v[1] > 140 ? '<b>The storm is winning.</b> Exciting, but could the audience still hear Nell? Lower it under the lines.' : m === 1 ? '<b>The wind leads.</b> Lonely and exposed. A gust on “It is only the wind” would make them look at the door.' : m === 2 ? '<b>A quiet tick on top.</b> It nags at the audience without covering the actors.' : '<b>The rain leads.</b> It places us indoors, sheltered for now.'); };
      const draw = t => bars.forEach((b, i) => { const y = 48 + i * 62, a = v[i] / 100 * 12; let d = `M112 ${y}`; for (let x = 112; x <= 608; x += 4) { const s = i === 0 ? Math.sin(x * 1.7 + t * 9) * Math.sin(x * .37 + t * 3) : i === 1 ? Math.sin(x * .03 + t * 1.3) * (.6 + .4 * Math.sin(x * .011 - t)) : Math.exp(-(((x - t * 60) % 62 + 62) % 62) / 5) * Math.cos(x); d += `L${x} ${(y + s * a).toFixed(1)}`; } f.set(b, { d }); });
      const level = () => { if (ac) gains.forEach((g, i) => g.gain.setTargetAtTime(on ? Math.pow(v[i] / 100, 1.5) * [.5, .9, .8][i] : 0, ac.currentTime, .08)); };
      function start() {
        const A = window.AudioContext || window.webkitAudioContext; if (!A) return false; ac = new A(); const n = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate), z = n.getChannelData(0); for (let i = 0; i < z.length; i++) z[i] = Math.random() * 2 - 1;
        gains = L.map(() => { const g = ac.createGain(); g.gain.value = 0; g.connect(ac.destination); return g; });
        const src = () => { const s = ac.createBufferSource(); s.buffer = n; s.loop = true; s.start(); return s; }, fil = (type, fr, q) => { const b = ac.createBiquadFilter(); b.type = type; b.frequency.value = fr; b.Q.value = q || .7; return b; };
        const hp = fil('highpass', 1400), lp = fil('lowpass', 7000); src().connect(hp); hp.connect(lp); lp.connect(gains[0]);
        const bp = fil('bandpass', 420, 2.4), lfo = ac.createOscillator(), lg = ac.createGain(); lfo.frequency.value = .13; lg.gain.value = 210; lfo.connect(lg); lg.connect(bp.frequency); lfo.start(); src().connect(bp); bp.connect(gains[1]);
        let k = 0; clk = setInterval(() => { if (!on) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.type = 'square'; o.frequency.value = k++ % 2 ? 1500 : 1900; g.gain.setValueAtTime(.35, t); g.gain.exponentialRampToValueAtTime(.001, t + .04); o.connect(g); g.connect(gains[2]); o.start(t); o.stop(t + .05); }, 1000); return true;
      }
      const b = f.btn('Play sound', () => { if (!ac && !start()) { f.out('This browser cannot make sound here.'); return; } ac.resume(); on = !on; b.textContent = on ? 'Stop sound' : 'Play sound'; level(); });
      f.btn('Ship’s horn', () => { if (!ac && !start()) return; ac.resume(); const t = ac.currentTime; [98, 147].forEach(h => { const o = ac.createOscillator(), g = ac.createGain(), q = ac.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = 520; o.type = 'sawtooth'; o.frequency.value = h; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.22, t + .25); g.gain.setValueAtTime(.22, t + 1.6); g.gain.exponentialRampToValueAtTime(.001, t + 2.6); o.connect(q); q.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + 2.7); }); f.out('<b>A spot effect.</b> One sound, at an exact moment: line 77. Did it interrupt anyone?'); });
      L.forEach((x, i) => f.slider({ l: x[0], min: 0, max: 100, step: 5, v: x[2], fmt: n => n + '%', on: n => { v[i] = n; level(); say(); if (!lp0.on) draw(0); } }));
      const lp0 = f.loop(t => draw(t)); f.done(() => { on = false; clearInterval(clk); if (ac) ac.close(); }); say();
    } });

  F.def('de-prop', { t: 'What does the suitcase say?', k: 'sim', h: 330,
    c: 'One prop, three decisions. Read the character from the object before you read a line of the play.',
    draw(f) {
      f.room(262, 'd'); const g = f.g(), v = [0, 1, 0];
      const A = [['new', '#c98b4a'], ['worn', '#8a5a3a'], ['held with string', '#6d5444']], B = ['far too small', 'right', 'far too big'], H = ['carried easily', 'hugged', 'dragged'];
      const upd = () => { const s = [.62, 1, 1.5][v[1]], K0 = A[v[0]];
        f.scene(g, k => { const K = k.K; k.beam(320, 320, 140, K.cream, .38, 296); const box = (x, y, r) => k.group(`translate(${x} ${y}) rotate(${r || 0}) scale(${s})`, () => { k.path('M-12 0q0 -12 12 -12t12 12', 'none', 'stroke="#1c1420" stroke-width="4"'); k.rect(-38, 0, 76, 50, K0[1], 5); if (v[0] < 2) k.path('M-22 0v50M22 0v50', 'none', 'stroke="#3a2418" stroke-width="5"'); if (v[0] === 0) { k.path('M-27 20h10M17 20h10', 'none', `stroke="${K.gold}" stroke-width="6"`); } if (v[0] === 1) k.path('M-34 40l12 -8M20 8l10 6M-6 44l8 -5', 'none', 'stroke="#c9a789" stroke-width="2.4"'); if (v[0] === 2) { k.path('M-38 16H38M-38 34H38M0 0V50', 'none', 'stroke="#f1e2c4" stroke-width="2.6"'); k.path('M0 16l-9 -8M0 16l9 -8', 'none', 'stroke="#f1e2c4" stroke-width="2.6"'); k.rect(16, 24, 18, 14, '#8b6d58'); } });
          const hy = 296; const o = { y: hy, s: 1.4, top: '#3f7a4f', leg: '#26302b', skin: K.skin[2], skirt: 1, cut: 'long' };
          if (v[2] === 0) { k.man(300, Object.assign({ pose: 'still' }, o)); box(312, 212 - 0, 0); }
          if (v[2] === 1) { k.man(300, Object.assign({}, o, { pose: 'hold', p: { h: 18, a: [[30, 96], [34, 100]] } })); box(334, 150 - 12 * s, 0); k.path('M300 172Q330 190 352 176', 'none', 'stroke="#3f7a4f" stroke-width="11" stroke-linecap="round"'); }
          if (v[2] === 2) { box(238 - 20 * s, 296 - 52 * s, 0); k.man(330, Object.assign({}, o, { pose: 'walk', p: { t: 22, a: [[-46, -62], [-40, -58]] } })); } });
        const who = v[0] === 0 ? 'Somebody has bought this for the journey: money, or a proud parent.' : v[0] === 1 ? 'It has been on journeys before, perhaps with somebody else.' : 'There was no money for another, and somebody took care to mend it.', sz = v[1] === 0 ? ' So small that she is not planning to stay away, or is leaving in a hurry.' : v[1] === 2 ? ' Too big for her: it may be borrowed, or she is not coming back.' : '', hd = v[2] === 0 ? '' : v[2] === 1 ? ' She holds it like a person. Whatever is inside matters more than the journey.' : ' Dragging it makes the exit slow, and gives everybody time to stop her.';
        f.out(`<b>${A[v[0]][0][0].toUpperCase() + A[v[0]][0].slice(1)}, ${B[v[1]]}, ${H[v[2]]}.</b> ${who}${sz}${hd}`); };
      f.choice({ l: 'Condition', o: A.map(x => x[0]), on: i => { v[0] = i; upd(); } }); f.choice({ l: 'Size', o: B, v: 1, on: i => { v[1] = i; upd(); } }); f.choice({ l: 'Handling', o: H, on: i => { v[2] = i; upd(); } }); upd();
    } });
})(typeof window !== 'undefined' ? window.DramaFig : globalThis.DramaFig);
