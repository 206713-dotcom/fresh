/* Fresh Sociology: the street in the evening, at the top of every page. The words stand on the dusk sky at the left; at the right is a house with
   its windows lit, and behind them the rooms of js/rooms.js. Drawn in code, 2000 x 300, used as still pictures (one address each, made once).
   Street.room(key, i)     a page or a topic: its room in one big window, the room next door in a small one (i varies the street outside)
   Street.lecture(key, n)  a lecture: a closer look at somebody in that room, a different one for each lecture
   Street.stage(keys, i)   a stage: houses with their fronts off, a room for each of its topics
   Street.win(img)         a picture as a lit window in a wall, for cards (street.css) */
(function () {
  'use strict';
  const { r, p, c, e, l, at, rep, man, dk, lt, mix, SK } = Rooms.art, inner = Rooms.inner;

  /* ---------- the street's own pieces ---------- */
  const tree = (x, y, s, f = '#4c8a63') => at(x, y, s, r(-3, -40, 6, 40, '#5b3524') + c(0, -62, 26, f) + c(-15, -48, 17, f) + c(16, -50, 18, dk(f, .16)) + c(8, -66, 18, dk(f, .1)) + c(-8, -68, 14, lt(f, .12)));
  const post = (x, y) => r(x - 2, y - 92, 4, 92, '#1f0f22') + r(x - 6, y - 6, 12, 6, '#1f0f22', 1) + l(`M${x} ${y - 92}Q${x} ${y - 102} ${x + 12} ${y - 102}`, '#1f0f22', 4) + p(`M${x + 6} ${y - 102}h16l3 7h-22z`, '#1f0f22') + r(x + 5, y - 95, 18, 3, '#ffe9bd');
  const shut = (x, y, w, h, on) => r(x - 3, y - 3, w + 6, h + 6, '#f3d9c4', 1) + r(x, y, w, h, on ? '#ffcf7d' : '#4d3459') + (on ? r(x, y, w, h * .42, '#ffe2a6') : p(`M${x} ${y + h}L${x + w * .7} ${y}H${x + w}V${y + h}z`, '#5f4470')) + r(x + w / 2 - 1, y, 2, h, '#f3d9c4') + r(x - 5, y + h + 3, w + 10, 4, '#f3d9c4');
  /* a building with its front off: floors of rooms from the ground up, each room 144 x 88 */
  const RW = 144, RH = 88;
  function house(x, floors, o) {
    const n = floors[0].length, w = n * RW + (n + 1) * 7, h = floors.length * (RH + 7) + 7, y = 380 - h, f = o.f;
    let g = r(x, y, w, h, '#fff0dd') + r(x + w - 7, y, 7, h, '#e3c6ae');
    floors.forEach((row, i) => row.forEach((k, j) => { const a = x + 7 + j * (RW + 7), b = 380 - (i + 1) * (RH + 7); g += k[0] === '=' ? r(a, b, RW, RH, f) + r(a, b + RH - 8, RW, 8, dk(f, .16)) + [14, 62, 110].map((q, z) => shut(a + q, b + 18, 22, 42, (z + j + i + k.length) % 2)).join('') : `<svg x="${a}" y="${b}" width="${RW}" height="${RH}" viewBox="0 0 360 220">${inner(k)}</svg>`; }));
    if (o.top === 'gable') g += p(`M${x - 12} ${y}L${x + w / 2} ${y - 62}L${x + w + 12} ${y}z`, o.r) + p(`M${x + w / 2} ${y - 62}L${x + w + 12} ${y}H${x + w / 2 + 16}z`, dk(o.r, .2)) + r(x + w * .72, y - 62, 18, 40, dk(o.r, .3)) + r(x + w * .72 - 3, y - 65, 24, 6, '#fff0dd') + c(x + w / 2, y - 24, 12, '#fff0dd') + c(x + w / 2, y - 24, 9, '#ffcf7d') + r(x + w / 2 - 1, y - 33, 2, 18, '#fff0dd');
    if (o.top === 'flat') g += r(x - 6, y - 14, w + 12, 14, o.r) + r(x - 6, y - 14, w + 12, 4, lt(o.r, .3)) + r(x + w * .16, y - 36, 34, 22, dk(o.r, .25)) + l(`M${x + w * .7} ${y - 14}V${y - 52}M${x + w * .7 - 10} ${y - 46}h20M${x + w * .7 - 7} ${y - 39}h14`, '#1f0f22', 2.4);
    if (o.top === 'dome') g += r(x - 6, y - 12, w + 12, 12, o.r) + r(x + w / 2 - 40, y - 26, 80, 14, '#fff0dd') + p(`M${x + w / 2 - 36} ${y - 26}Q${x + w / 2 - 34} ${y - 66} ${x + w / 2} ${y - 74}Q${x + w / 2 + 34} ${y - 66} ${x + w / 2 + 36} ${y - 26}z`, o.r) + p(`M${x + w / 2} ${y - 74}Q${x + w / 2 + 34} ${y - 66} ${x + w / 2 + 36} ${y - 26}H${x + w / 2 + 14}Q${x + w / 2 + 18} ${y - 58} ${x + w / 2} ${y - 74}z`, dk(o.r, .2)) + r(x + w / 2 - 1.5, y - 86, 3, 14, '#f2c14e');
    if (o.top === 'saw') g += rep(n * 2, i => { const a = x + i * w / (n * 2), b = w / (n * 2); return p(`M${a} ${y}V${y - 34}L${a + b} ${y}z`, o.r) + p(`M${a + 5} ${y - 6}V${y - 24}L${a + b * .55} ${y - 6}z`, '#ffcf7d'); });
    return g;
  }
  const block = (x, w, h, f, on) => r(x, 380 - h, w, h, f) + r(x + w - 10, 380 - h, 10, h, dk(f, .2)) + rep(Math.floor(h / 40) - 1, i => rep(Math.floor((w - 20) / 26), j => r(x + 12 + j * 26, 380 - h + 16 + i * 40, 12, 18, (i * 3 + j * 5 + on) % 4 ? dk(f, .3) : '#f6c27a')));
  const bus = (x, y) => r(x, y - 62, 168, 50, '#d9432f', 9) + r(x, y - 26, 168, 14, '#b0321f', 4) + rep(4, i => r(x + 10 + i * 31, y - 55, 27, 22, '#ffe2a6', 3) + (i === 2 ? '' : c(x + 23 + i * 31, y - 41, 6, SK[(i * 2 + 1) % 5]) + p(`M${x + 14 + i * 31} ${y - 33}q9-9 18 0z`, ['#2f8577', '#7a52c7', '', '#f2c14e'][i]))) + r(x + 136, y - 55, 24, 38, '#ffe2a6', 3) + r(x + 147, y - 55, 2, 38, '#b0321f') + [32, 128].map(q => c(x + q, y - 11, 12, '#1f0f22') + c(x + q, y - 11, 5, '#cfc6d6')).join('') + r(x + 162, y - 24, 6, 6, '#ffe9bd', 1);
  const bike = (x, y) => `<g fill="none" stroke="#1f0f22" stroke-width="2.6"><circle cx="${x}" cy="${y - 13}" r="13"/><circle cx="${x + 46}" cy="${y - 13}" r="13"/></g>` + l(`M${x} ${y - 13}L${x + 14} ${y - 34}H${x + 36}L${x + 20} ${y - 13}zM${x + 20} ${y - 13}L${x + 11} ${y - 40}M${x + 46} ${y - 13}L${x + 34} ${y - 42}h-7M${x + 6} ${y - 40}h10`, '#f2c14e', 3);
  const wheel = (x, y) => man(x, y - 8, { s: 78, k: 0, h: 'b', hs: 'bob', t: '#7a52c7', b: '#2f1b3a', sit: 1, L: 'out', R: 'hip', w: r(-13, -62, 26, 34, '#1f0f22', 4) }) + `<g fill="none" stroke="#1f0f22" stroke-width="3"><ellipse cx="${x - 14}" cy="${y - 18}" rx="6" ry="18"/><ellipse cx="${x + 14}" cy="${y - 18}" rx="6" ry="18"/></g>`;

  /* ---------- the evening ---------- the ground is at 262, the kerb and the road under it */
  const SKY = [['#24123f', '#5a2a63', '#b34d6b', '#f0a066'], ['#1f1645', '#4b2f74', '#a5507f', '#f2a878'], ['#2a1240', '#6a2a5c', '#c65a5c', '#f5b06a'], ['#1b1a48', '#3f3a7c', '#8f5590', '#eda184']];
  const PAL = { theory: '#8a5a9a', identity: '#b84a7e', family: '#c9683c', family2: '#b85a3c', education: '#2f7f73', education2: '#33746c', crime: '#4468a0', inequality: '#b57a2a', media: '#6a4fae', media2: '#84509e', research: '#b8485e', globe: '#2f7f9e', globe2: '#2b7f8c', religion: '#5f55a8', religion2: '#6a5a9e', exam: '#a34a38', library: '#94582f' };
  const up = g => `<g transform="translate(0 -118)">${g}</g>`;   // the houses above were drawn to stand at 380
  function sky(i, mx = 1398) {   // mx: where the moon is, clear of the words and of the houses
    const q = SKY[i % 4], sx = i % 2 ? mx : 1330;
    return `<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1">${q.map((k, n) => `<stop offset="${[0, .36, .7, 1][n]}" stop-color="${k}"/>`).join('')}</linearGradient></defs><rect width="2000" height="300" fill="url(#s)"/>`
      + (i % 2 ? p(`M${sx + 4} 32a24 24 0 1 0 20 37a20 20 0 1 1-20-37z`, '#fff0d2') : c(sx, 206, 44, '#ffd9a0') + c(sx, 206, 60, '#ffd9a0', .22))
      + rep(34, n => c((n * 173 + i * 61) % 1500, 8 + (n * 47 + i * 23) % 92, n % 4 ? 1 : 1.7, '#ffeccb', .75))
      + rep(3, n => { const x = 180 + n * 460 + i * 90, y = 120 + (n * 31 + i * 17) % 40; return p(`M${x} ${y}q26-13 58-6 30-14 62 0 34-5 52 7H${x - 14}z`, '#ffd9c2', .2); });
  }
  const far = i => up(rep(13, n => block(n * 160 - 40 + (n * 37 + i * 29) % 50, 88 + (n * 53) % 60, 74 + (n * 67 + i * 31) % 96, n % 2 ? '#57305c' : '#48264f', n + i)));
  const ground = () => r(0, 260, 2000, 10, '#e9c4a4') + r(0, 270, 2000, 4, '#a97a6a') + r(0, 274, 2000, 26, '#3a2140') + rep(18, n => r(20 + n * 116, 286, 54, 3.4, '#e9c4a4'));
  const WALK = [[2, 'hijab', '#d9673f', '#3a1743', '#f2c14e'], [1, 'short', '#5f8fc4', '#22304c'], [4, 'afro', '#f2c14e', '#2f8577'], [0, 'tail', '#c2475a', '#22304c'], [3, 'short', '#7ec4b4', '#3b2a4a'], [1, 'turban', '#fff0dd', '#22304c', '#d9673f'], [2, 'long', '#7a52c7', '#22304c'], [0, 'bald', '#2f8577', '#3b2a4a'], [4, 'bun', '#e88a55', '#3a1743'], [3, 'cap', '#c2475a', '#22304c', '#7ec4b4']];
  const walker = (x, i, y = 266, s = 76) => { const q = WALK[i % 10]; return man(x, y, { s: s + i % 3 * 3, k: q[0], hs: q[1], h: q[1] === 'bald' ? 'g' : 'k', t: q[2], b: q[3], hc: q[4], robe: q[1] === 'hijab' ? 1 : 0, f: i % 2, L: i % 3 ? 'down' : 'hip', R: i % 4 === 1 ? 'up' : i % 4 === 2 ? 'hold' : 'down' }); };
  /* what goes by outside: a bus, a bicycle, a wheelchair user, two friends */
  const PASS = [x => bus(x - 190, 292) + walker(x + 22, 1), x => bike(x - 66, 268) + walker(x - 8, 5) + walker(x + 28, 4), x => wheel(x - 52, 266) + walker(x - 6, 6) + walker(x + 30, 2), x => walker(x - 84, 8) + walker(x - 52, 3) + man(x - 26, 266, { s: 46, k: 0, hs: 'puffs', h: 'r', t: '#f2c14e', b: '#2f8577', skirt: 1, L: 'up', R: 'up' }) + bus(x - 330, 292)];

  /* a wall with a big window and a small one; what is behind them is nested so that it cannot spill */
  const pane = (x, y, w, h, k, v) => r(x - 9, y - 9, w + 18, h + 18, '#fff0dd', 3) + r(x - 9, y + h + 5, w + 18, 4, '#d9bda4') + `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${v}" preserveAspectRatio="xMidYMid slice">${inner(k)}</svg>` + r(x - 16, y + h + 9, w + 32, 8, '#fff0dd', 2) + r(x - 16, y + h + 15, w + 32, 4, '#c9a88e', 1);
  function front(k) {
    const f = PAL[k] || '#8a5a9a';
    return r(1446, 0, 554, 262, f) + rep(13, n => rep(5, j => r(1452 + j * 114 + (n % 2) * 44 + (n * 13) % 20, 14 + n * 19, 30, 7, n % 3 ? dk(f, .1) : lt(f, .1), 1))) + r(1436, 0, 564, 8, '#fff0dd') + r(1436, 8, 564, 4, dk(f, .4)) + r(1446, 0, 8, 262, '#fff0dd') + r(1454, 12, 5, 250, dk(f, .3)) + r(1446, 248, 554, 14, dk(f, .34));
  }
  const flowers = (x, y, w) => r(x, y, w, 13, '#7a3f24', 2) + rep(Math.floor(w / 13), n => c(x + 8 + n * 13, y - 3, 6, n % 2 ? '#4c8a63' : '#5f9a5c') + c(x + 8 + n * 13, y - 7, 3.6, ['#f2c14e', '#fff0dd', '#e0567a'][n % 3]));
  const NEXT = { library: 'research', research: 'library', media: 'media2', media2: 'media', education: 'education2', education2: 'library', exam: 'education', theory: 'library', identity: 'family2', family: 'family2', family2: 'family', crime: 'media', inequality: 'globe', globe: 'globe2', globe2: 'globe', religion: 'religion2', religion2: 'religion' };
  const scene = (k, i, big, small, v, s) => sky(i) + far(i) + ground() + tree(1338, 264, .96, ['#4c8a63', '#5f9a5c', '#3f7d66'][i % 3]) + post(1424, 268) + front(k) + pane(1592, 26, 380, 208, big, v) + pane(1482, 52, 74, 126, small, s) + flowers(1474, 194, 90) + PASS[i % 4](1398);
  const out = (id, g) => `<span class="band" aria-hidden="true"><img src="${Rooms.picture(id, 2000, 300, '0 0 2000 300', g)}" alt="" width="2000" height="300"></span>`;
  /* the small window looks at one person next door */
  const peek = (k, n) => { const v = Rooms.view(k, n), w = v[2] * .33, x = v[0] + v[2] * .5 - w / 2; return `${x.toFixed(1)} ${v[1]} ${w.toFixed(1)} ${(w * 1.7).toFixed(1)}`; };

  const seed = k => [...k].reduce((a, q) => a + q.charCodeAt(0), 0);
  window.Street = {
    room: (k, i = seed(k)) => out(`band-${k}-${i % 12}`, () => scene(k, i, k, NEXT[k] || 'library', '0 6 360 197', peek(NEXT[k] || 'library', i))),
    lecture: (k, n) => { const v = Rooms.view(k, n), h = v[2] * .5474, y = Math.min(218 - h, v[1]); return out(`lect-${k}-${v[4]}-${n % 4}`, () => scene(k, n + seed(k), k, NEXT[k] || 'library', `${v[0]} ${y.toFixed(1)} ${v[2]} ${h.toFixed(1)}`, peek(NEXT[k] || 'library', n + 1))); },
    stage: (ks, i) => out(`stage-${ks.join('-')}`, () => {
      const q = n => ks[n % ks.length], TOP = ['gable', 'flat', 'dome', 'saw'];
      return sky(i, 1300) + far(i) + ground() + up(house(1352, [[q(0), q(1)], [q(2), q(3)]], { f: PAL[q(0)], r: dk(PAL[q(2)], .2), top: TOP[i % 4] }) + house(1690, [[q(4), q(5)], ks.length > 7 ? [q(6), q(7)] : ks.length > 6 ? [q(6), '=b'] : ['=a', '=b']], { f: PAL[q(4)], r: dk(PAL[q(5)], .2), top: TOP[(i + 1) % 4] })) + tree(1676, 264, .9) + post(1330, 268) + PASS[(i + 1) % 4](1300) + walker(1420, i + 2, 268, 62) + walker(1580, i + 5, 268, 62) + walker(1790, i + 7, 268, 62);
    }),
    win: (img, no = '') => `<span class="win" aria-hidden="true"><span>${img}</span>${no ? `<b class="door-no">${no}</b>` : ''}</span>`
  };
})();
