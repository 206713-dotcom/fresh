/* The opening picture of the Language Studio (../wow.css, ../wow.js): the writer's desk at evening. A window on the sea with a
   lighthouse, a lamp, a cat on the sill, and a typewriter that types the opening lines of famous books, letter by letter. The
   student can press its keys, or type, and it types what they write. Drawn in code (SVG); it stops while it is off the screen.
   One set of objects, two arrangements: wide (anchored to the right, 900 high) and upright (780 wide, anchored to the bottom). */
(() => {
  'use strict';
  const host = document.getElementById('desk-scene'); if (!host) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const n = (v) => Math.round(v * 10) / 10;
  const rnd = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const rep = (k, f) => Array.from({ length: k }, (_, i) => f(i)).join('');
  const R = (x, y, w, h, f, rx = 0, o = '') => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${rx}" fill="${f}" ${o}/>`;
  const P = (d, f, o = '') => `<path d="${d}" fill="${f}" ${o}/>`;
  const S = (d, c, w = 3, o = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const C = (x, y, r, f, o = '') => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f}" ${o}/>`;
  const E = (x, y, a, b, f, o = '') => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(a)}" ry="${n(b)}" fill="${f}" ${o}/>`;
  const G = (t, s, o = '') => `<g transform="${t}" ${o}>${s}</g>`;
  const LG = (id, a, ...st) => { const [x1, y1, x2, y2] = a.split(' '); return `<linearGradient id="ds-${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${st.map(([o, c, k]) => `<stop offset="${o}" stop-color="${c}"${k == null ? '' : ` stop-opacity="${k}"`}/>`).join('')}</linearGradient>`; };
  const RG = (id, ...st) => `<radialGradient id="ds-${id}">${st.map(([o, c, k]) => `<stop offset="${o}" stop-color="${c}"${k == null ? '' : ` stop-opacity="${k}"`}/>`).join('')}</radialGradient>`;
  const u = (id) => `url(#ds-${id})`;
  const SH = 'rgba(38,14,6,.34)', BR = '#e9b84c', BD = '#a8752a', INK = '#1d2433';

  const defs = `<defs>
    ${LG('sky', '0 0 0 1', [0, '#26276b'], [.3, '#5b3f94'], [.56, '#c45f8d'], [.8, '#f7976b'], [1, '#ffd98a'])}${LG('sea', '0 0 0 1', [0, '#f0a06f'], [.16, '#a55b83'], [.5, '#4a3b7d'], [1, '#22265c'])}
    ${LG('wall', '0 0 1 0', [0, '#0a2427'], [.45, '#0f3434'], [1, '#17504a'])}${LG('desk', '0 0 0 1', [0, '#7a4323'], [.35, '#9c5a2d'], [1, '#6d3819'])}${LG('edge', '0 0 0 1', [0, '#5b2d13'], [1, '#34180a'])}
    ${LG('body', '0 0 0 1', [0, '#a3a6f4'], [.5, '#7478da'], [1, '#5054b4'])}${LG('hood', '0 0 0 1', [0, '#b7baf9'], [.4, '#8f93ec'], [1, '#666ace'])}${LG('side', '0 0 1 0', [0, '#ffffff', .28], [.16, '#ffffff', 0], [.78, '#1c1c5e', 0], [1, '#1c1c5e', .42])}
    ${LG('drum', '0 0 0 1', [0, '#4d5a68'], [.3, '#2c3542'], [1, '#11161f'])}${LG('steel', '0 0 0 1', [0, '#f6f8f7'], [.5, '#b9c4c6'], [1, '#76848a'])}${LG('brass', '0 0 0 1', [0, '#ffe08c'], [.5, BR], [1, BD])}
    ${LG('paper', '0 0 1 0', [0, '#fffaf0'], [.8, '#fdf3dc'], [1, '#ecdcb8'])}${LG('cone', '0 0 0 1', [0, '#fff0b8', .62], [.5, '#ffe49a', .2], [1, '#ffe49a', .02])}
    ${LG('shade', '0 0 1 0', [0, '#ffe07a'], [.45, '#f7c83a'], [1, '#b97f12'])}${LG('beam', '0 0 1 0', [0, '#fff6cf', .85], [1, '#fff6cf', 0])}${LG('cur', '0 0 1 0', [0, '#c4543f'], [.5, '#e58a63'], [1, '#a8412f'])}
    ${LG('mug', '0 0 1 0', [0, '#fbf6ea'], [.6, '#e6dccb'], [1, '#a99a8c'])}${LG('wood', '0 0 0 1', [0, '#fff8ea'], [1, '#e3d3b4'])}${LG('dusk', '0 0 0 1', [0, '#0a1f22', 0], [1, '#0a1f22', .55])}
    ${RG('glow', [0, '#ffd98a', .5], [.45, '#f0a860', .2], [1, '#f0a860', 0])}${RG('pool', [0, '#ffd693', .78], [.5, '#f7b567', .34], [1, '#f7b567', 0])}${RG('sun', [0, '#fff6d0', 1], [.3, '#ffe3a0', .7], [1, '#ffc27a', 0])}${RG('bulb', [0, '#fffbe6'], [.6, '#fff0b0'], [1, '#ffd45e'])}
  </defs>`;

  /* ---- the window: 700 wide and 560 high from its top left corner; the arch, the sea, the lighthouse ---- */
  const cloud = (x, y, k, f, o) => `<g class="ds-cloud" style="--t:${60 + x % 40}s">${G(`translate(${x} ${y}) scale(${k})`, P('M0 0C-6 -20 22 -30 36 -20C44 -44 84 -46 94 -22C112 -34 138 -22 134 -4C156 -8 164 6 158 12H-14C-22 8 -14 -2 0 0Z', f, `opacity="${o}"`))}</g>`;
  const gull = (x, y, k, t) => `<g class="ds-gull" style="--t:${t}s">${G(`translate(${x} ${y}) scale(${k})`, S('M-16 -4Q-8 -11 0 0Q8 -11 16 -4', '#2b2350', 3.4))}</g>`;
  function view(w, h, hz, sunX, lx) {
    const r = rnd(77);
    return R(0, 0, w, hz + 2, u('sky')) + rep(34, (i) => C(r() * w, r() * hz * .42, .8 + r() * 1.5, '#fff', `opacity="${n(.25 + r() * .6)}"${i % 4 ? '' : ` class="ds-star" style="animation-delay:-${i % 5}s"`}`))
      + C(sunX, hz - 6, 210, u('sun'), 'opacity=".75"') + cloud(w * .52, hz * .3, 1.25, '#8a5aa6', .7) + cloud(w * .04, hz * .52, 1.1, '#e27f8d', .75) + cloud(w * .62, hz * .62, .95, '#ffb58a', .8) + cloud(w * .3, hz * .74, .7, '#ffc79a', .8)
      + C(sunX, hz - 8, 54, '#fff1be') + C(sunX, hz - 8, 47, '#fffae0')
      + P(`M0 ${hz}V${hz - 22}Q${w * .1} ${hz - 40} ${w * .2} ${hz - 14}L${w * .3} ${hz}Z`, '#7b4a80') + P(`M${w} ${hz}V${hz - 30}Q${w * .9} ${hz - 34} ${w * .8} ${hz - 8}L${w * .77} ${hz}Z`, '#8d5483')
      + R(0, hz, w, h - hz, u('sea')) + P(`M${sunX - 34} ${hz}H${sunX + 34}L${sunX + 120} ${h}H${sunX - 120}Z`, '#ffd08a', 'opacity=".3"')
      + rep(44, (i) => { const d = Math.pow(r(), 1.5), y = hz + 5 + d * (h - hz - 8), near = i < 20, l = 12 + d * 62, x = near ? sunX - 40 - d * 70 + r() * (80 + d * 140) : r() * w; return R(x - l / 2, y, l, 2 + d * 3, near ? '#fff0c0' : i % 2 ? '#d98aa0' : '#7f6bb0', 2, `opacity="${near ? .9 : .5}" class="ds-glint" style="--t:${n(2.4 + r() * 3)}s;animation-delay:-${n(r() * 5)}s"`); })
      // the boat
      + `<g class="ds-boat">${G(`translate(${sunX - 128} ${hz + 40}) scale(1.05)`, E(0, 13, 36, 4, '#2a2558', 'opacity=".45"') + P('M-30 0H32L22 13H-20Z', '#2a2350') + P('M-30 0H32L30 4H-27Z', '#c65a57') + S('M0 0V-64', '#2a2350', 3) + P('M3 -62Q34 -30 30 -6H3Z', '#fff0d2') + P('M-3 -54Q-24 -26 -24 -6H-3Z', '#f3b98d'))}</g>`
      + gull(w * .36, hz * .5, .9, 17) + gull(w * .43, hz * .43, .7, 21) + gull(w * .75, hz * .36, .8, 25)
      // the headland and the lighthouse
      + G(`translate(${lx} ${hz})`, P(`M${-lx} 74V-16Q-60 -52 -22 -46Q26 -46 44 -14Q66 10 98 22Q40 60 ${-lx} 74Z`, '#35285a') + P(`M${-lx} 74V20Q-20 30 40 -10Q66 10 98 22Q40 60 ${-lx} 74Z`, '#261d47') + S(`M${-lx} -13Q-60 -49 -22 -44Q24 -44 42 -14`, '#f0997c', 2.6, 'opacity=".75"')
        + `<g class="ds-beam">${P('M0 -205L520 -262V-128L0 -191Z', u('beam'))}</g><g class="ds-beam is-b">${P('M0 -205L520 -262V-128L0 -191Z', u('beam'))}</g>`
        + P('M-17 -44L-11 -180H13L19 -44Z', '#fff2dc') + P('M3 -44L3 -180H13L19 -44Z', '#e9b798') + P('M-15.500 -78L-13.800 -112H15.200L17 -78Z', '#d3483f') + P('M-12.600 -140L-11.300 -170H13.300L14.300 -140Z', '#d3483f') + P('M3 -78V-112H15.200L17 -78ZM3 -140V-170H13.300L14.300 -140Z', '#98302f') + R(-4, -66, 9, 14, '#35285a', 4)
        + R(-19, -186, 40, 7, '#2b2350', 2) + R(-10, -208, 22, 23, '#2b2350', 2) + R(-7, -206, 16, 19, '#fff3bd', 2, 'class="ds-lamp"') + P('M-14 -208Q1 -230 16 -208Z', '#d3483f') + S('M1 -219V-228', '#2b2350', 3)
        + P('M26 -30L44 -44L62 -30V-8H26Z', '#fff0da') + P('M22 -28L44 -48L66 -28Z', '#8d3a3a') + R(38, -24, 10, 11, '#ffd66b', 1));
  }
  const frame = (w, h) => {   // painted wood: outer frame, a bar down the middle and two across
    const b = 24, arch = `M0 ${h}V130Q0 0 ${w / 2} 0Q${w} 0 ${w} 130V${h}`, inn = `M${b} ${h}V134Q${b} ${b} ${w / 2} ${b}Q${w - b} ${b} ${w - b} 134V${h}`;
    return P(`${arch}Z${inn}Z`, u('wood'), 'fill-rule="evenodd"') + S(`M${b + 2} ${h}V135Q${b + 2} ${b + 2} ${w / 2} ${b + 2}Q${w - b - 2} ${b + 2} ${w - b - 2} 135V${h}`, '#a98f6c', 3, 'opacity=".7"') + S(`M2 ${h}V130Q2 2 ${w / 2} 2`, '#fffdf4', 3, 'opacity=".8"')
      + [w / 3, w * 2 / 3].map((x) => R(x - 6, b - 4, 12, h - b, '#f6ead2') + R(x + 2, b, 4, h - b, '#cbb48d')).join('') + [h * .36, h * .72].map((y) => R(b, y - 6, w - b * 2, 12, '#f6ead2') + R(b, y + 2, w - b * 2, 4, '#cbb48d')).join('');
  };
  const curtain = (x, y, h, k) => `<g class="ds-cur" style="transform-origin:${x}px ${y}px;animation-delay:-${k > 0 ? 0 : 4}s">${G(`translate(${x} ${y}) scale(${k} 1)`, P(`M0 0H150C146 ${h * .3} 118 ${h * .52} 58 ${h * .66}C64 ${h * .8} 92 ${h * .92} 98 ${h}H-6C2 ${h * .7} -8 ${h * .3} 0 0Z`, u('cur'))
    + [[22, .5], [52, .42], [84, .34], [116, .22]].map(([a, o]) => S(`M${a} 4C${a} ${h * .34} ${a * .62} ${h * .52} ${a * .42} ${h * .64}`, '#7c2620', 5, `opacity="${o}"`)).join('') + [[37, .4], [68, .35], [100, .3]].map(([a, o]) => S(`M${a} 4C${a} ${h * .32} ${a * .66} ${h * .5} ${a * .46} ${h * .63}`, '#ffc79a', 4, `opacity="${o}"`)).join('') + S(`M14 ${h * .7}C18 ${h * .84} 18 ${h * .92} 14 ${h - 4}M40 ${h * .7}C52 ${h * .84} 60 ${h * .92} 60 ${h - 4}`, '#7c2620', 5, 'opacity=".4"')
    + P(`M-4 ${h * .632}Q30 ${h * .67} 66 ${h * .636}L64 ${h * .675}Q30 ${h * .712} -4 ${h * .672}Z`, '#ffd477') + P(`M-4 ${h * .66}Q30 ${h * .7} 65 ${h * .66}L64 ${h * .675}Q30 ${h * .712} -4 ${h * .672}Z`, '#b57a26'))}</g>`;
  // the cat: it sits on the books and watches the typing
  const cat = `<g class="ds-tail">${S('M34 -10C70 -8 74 26 62 58C56 76 40 80 34 66', '#b8622a', 17)}${S('M34 -13C66 -11 70 24 59 55', '#e8924a', 8)}${S('M36 66C41 78 55 74 60 60', '#fff0d8', 12)}</g>`
    + E(2, 3, 58, 9, SH) + P('M-46 0C-56 -48 -40 -92 -14 -108H18C48 -84 58 -40 48 0Z', '#e8924a') + P('M18 -108C48 -84 58 -40 48 0H14C36 -30 34 -80 4 -108Z', '#b8622a') + P('M-30 -100C-34 -70 -26 -52 -8 -46C12 -52 20 -72 14 -100Z', '#fff0d8') + S('M44 -58q-12 2 -18 8M49 -38q-14 0 -20 6', '#8a4218', 5)
    + P('M-34 0C-36 -30 -32 -52 -26 -58H-10V0Z', '#f3a45c') + P('M-6 0V-58H12C18 -44 20 -22 18 0Z', '#d97f3a') + E(-22, -3, 15, 8, '#fff0d8') + E(7, -3, 15, 8, '#f3dcba') + S('M-26 -1V-7M-19 -1V-7M3 -1V-7M10 -1V-7', '#c08a5c', 2)
    + `<g class="ds-head">` + P('M-44 -136L-46 -176Q-44 -182 -38 -178L-12 -158Z', '#e8924a') + P('M-39 -142L-41 -168L-20 -154Z', '#f2b3a0') + P('M40 -134L44 -174Q43 -180 36 -177L10 -158Z', '#b8622a') + P('M35 -141L38 -166L18 -153Z', '#cf8576')
    + P('M-48 -126C-50 -154 -26 -164 -2 -164C24 -164 46 -152 44 -124C42 -100 22 -90 -4 -90C-28 -90 -46 -102 -48 -126Z', '#e8924a') + P('M18 -161C36 -156 46 -146 44 -124C42 -100 22 -90 -4 -90C24 -100 34 -130 18 -161Z', '#c97030') + P('M-26 -108C-22 -96 -14 -92 -4 -92C8 -92 16 -98 18 -108C12 -118 2 -120 -4 -116C-12 -120 -22 -118 -26 -108Z', '#fff0d8') + S('M-14 -162L-12 -146M-2 -164V-144M11 -162L8 -146', '#8a4218', 5) + S('M-46 -122L-34 -120M43 -120L32 -118', '#8a4218', 4)
    + `<g class="ds-eyes">${E(-24, -127, 9.500, 10, '#2a1c14')}${E(16, -127, 9.500, 10, '#2a1c14')}${E(-24, -127, 8, 8.600, '#b9dc6a')}${E(16, -127, 8, 8.600, '#b9dc6a')}<g class="ds-look">${E(-26, -126, 4, 7, '#1b120c')}${E(14, -126, 4, 7, '#1b120c')}</g>${C(-22, -130, 2.4, '#fff')}${C(18, -130, 2.4, '#fff')}</g>` + P('M-9 -113H1L-4 -107Z', '#d9705f') + S('M-4 -107V-102M-4 -102Q-9 -98 -14 -101M-4 -102Q1 -98 6 -101', '#7a3b22', 2.2) + S('M-24 -106L-56 -112M-24 -102L-54 -98M16 -106L48 -110M16 -102L46 -96', '#fff6e4', 1.8, 'opacity=".9"') + `</g>` + S('M-45 -4C-54 -46 -40 -88 -18 -104', '#ffd9a0', 3.500, 'opacity=".8"');
  const pot = P('M-26 -44H26L20 0H-20Z', '#c8633f') + P('M6 -44H26L20 0H6Z', '#8f3f28') + R(-30, -54, 60, 14, '#dd7a52', 3) + R(6, -54, 24, 14, '#a04a30', 3)
    + [[-60, -58, 1], [-34, -92, 0], [0, -112, 1], [34, -92, 0], [58, -58, 1], [-16, -76, 0], [18, -78, 1]].map(([x, y, k]) => P(`M0 -50Q${x * .25 - y * .16} ${y * .6 - 24} ${x} ${y - 14}Q${x * .7 + y * .12} ${y * .5 - 40} 0 -50Z`, k ? '#2f7a5c' : '#1d5747')).join('');

  /* ---- on the desk ---- */
  const lamp = (k) => G(`scale(${k})`, E(6, 8, 92, 16, SH) + P('M-78 4Q-76 -24 0 -24Q76 -24 78 4Q60 14 0 14Q-60 14 -78 4Z', u('shade')) + P('M20 -23Q74 -20 78 4Q64 13 24 14Z', '#8f5f0c', 'opacity=".55"') + S('M-60 -2Q-50 -15 -12 -17', '#fff0b4', 4)
    + S('M0 -20L-56 -196', '#9a6a12', 17) + S('M-4 -20L-60 -196', '#f7cc48', 9) + S('M-56 -196L92 -330', '#9a6a12', 17) + S('M-60 -199L88 -333', '#f7cc48', 9) + S('M-20 -40L-62 -168', '#5b4a30', 2.5, 'opacity=".6"') + C(-56, -196, 17, '#8f5f0c') + C(-58, -198, 13, '#ffd95e') + C(-60, -200, 4, '#fff6cf')
    + G('translate(92 -330) rotate(-26)', R(-24, -50, 48, 34, '#8f5f0c', 8) + R(-24, -50, 34, 34, '#f0bf33', 8) + E(0, 84, 88, 21, u('bulb')) + E(4, 78, 34, 13, '#fff') + P('M-30 -26Q0 -40 30 -26L90 80Q0 116 -90 80Z', u('shade')) + P('M-90 80Q0 116 90 80Q0 101 -90 80Z', '#fff3c0') + S('M-26 -16L-72 72', '#fff3b8', 7, 'opacity=".8"')));
  const mug = E(12, 6, 74, 14, SH) + S('M50 -74C96 -78 98 -18 48 -22', '#cdbfb0', 15) + S('M50 -78C90 -80 92 -24 48 -26', '#f6efe2', 7) + P('M-58 -104H58L50 -8Q48 6 34 6H-34Q-48 6 -50 -8Z', u('mug')) + E(0, -104, 58, 13, '#fffaf0') + E(0, -103, 50, 9.500, '#4a2413') + E(-8, -104, 34, 5, '#7a4222') + P('M-55.500 -66H55.500L53.600 -44H-53.600Z', '#3f9d92') + P('M20 -66H55.500L53.600 -44H20Z', '#2a736b')
    + [[-20, 0], [4, 2.2], [24, 4.1]].map(([x, d]) => `<g class="ds-steam" style="animation-delay:-${d}s">${S(`M${x} -118C${x - 18} -142 ${x + 18} -160 ${x} -186C${x - 14} -206 ${x + 10} -222 ${x + 2} -240`, '#fff7e6', 9, 'opacity=".55"')}</g>`).join('');
  // books lying on their sides: [width, height, colour, dark, band]
  const books = (list) => { let y = 0, o = ''; for (const [x, w, h, c, d, b] of list) { y -= h; o += R(x, y, w, h, d, 5) + R(x, y, w, h - 6, c, 5) + R(x + 5, y + 3, w - 12, 3, '#fff', 2, 'opacity=".28"') + R(x + 22, y, 10, h, b) + R(x + w - 34, y, 10, h, b) + R(x + 50, y + h / 2 - 3, w * .42, 5, b, 2, 'opacity=".85"'); } return E(0, 4, 150, 15, SH) + o; };
  const specs = G('scale(1)', `<g fill="none" stroke="#2a1420" stroke-linecap="round"><ellipse cx="-34" cy="-10" rx="30" ry="21" stroke-width="7" fill="rgba(255,250,225,.4)"/><ellipse cx="36" cy="-10" rx="30" ry="21" stroke-width="7" fill="rgba(255,250,225,.4)"/><path d="M-6 -14Q1 -21 8 -14M-63 -16L-52 -42L-26 -50M65 -16L56 -42L30 -50" stroke-width="6"/></g>` + S('M-52 -18Q-46 -27 -34 -28M18 -18Q24 -27 36 -28', '#fff', 4, 'opacity=".85"'));
  const pencil = (l, c, d) => P(`M6 9H${l}V17H24Z`, SH) + P('M0 0L24 -8V8Z', '#f3d6a2') + P('M0 0L9 -3V3Z', '#2a2233') + R(24, -8, l - 46, 6, c) + R(24, -2.500, l - 46, 5, c, 0, 'opacity=".82"') + R(24, 2.400, l - 46, 5.600, d) + R(l - 22, -8, 9, 16, '#c9d1d2') + R(l - 13, -8, 14, 16, '#ef9c90', 5);
  const sheet = (w, h, ls, title) => P(`M8 10H${w + 8}V${h + 10}H8Z`, SH) + R(0, 0, w, h, u('paper'), 2) + (title ? `<text x="22" y="44" class="ds-hand">${title}</text>` : '') + ls.map((k, i) => S(`M22 ${(title ? 74 : 34) + i * 24}q${k / 8} -5 ${k / 4} 0t${k / 4} 0t${k / 4} 0t${k / 4} 0`, '#4a5a86', 2.6, 'opacity=".62"')).join('');
  const ball = (x, y, k) => G(`translate(${x} ${y}) scale(${k})`, E(5, 26, 38, 8, SH) + P('M-34 4L-28 -20L-8 -32L16 -30L34 -12L36 12L20 28L-10 30L-30 20Z', '#fbf0d8') + P('M36 12L20 28L-10 30L-4 12L18 2L34 -12Z', '#d8c296') + P('M-28 -20L-6 -10L-4 12L-30 20L-34 4Z', '#fffaf0') + S('M-6 -10L16 -30M-6 -10L18 2M-4 12L-10 30', '#bfa877', 2));
  // the pop-up book: a house, hills and a moon standing up off its page
  const story = E(6, 18, 190, 20, SH) + P('M0 -6Q-84 -30 -172 -6L-190 22Q-86 4 0 26Q86 4 190 22L172 -6Q84 -30 0 -6Z', '#7c2f3c') + P('M0 -14Q-82 -38 -164 -14L-182 14Q-84 -4 0 18Z', '#fffaf0') + P('M0 -14Q82 -38 164 -14L182 14Q84 -4 0 18Z', '#efe0c0') + rep(3, (i) => S(`M${-150 - i * 6} ${-6 + i * 8}Q-84 ${-26 + i * 8} -34 ${-10 + i * 8}`, '#b7a47c', 3)) + rep(3, (i) => S(`M${150 + i * 6} ${-6 + i * 8}Q110 ${-20 + i * 8} 84 ${-18 + i * 8}`, '#b7a47c', 3))
    + S('M104 -138V-20', '#cbb48d', 2) + P('M112 -196A30 30 0 1 0 142 -158A34 34 0 0 1 112 -196Z', '#ffe9a6') + S('M-108 -150V-24M-52 -178V-24', '#cbb48d', 2) + [[-108, -156, 9], [-52, -186, 7], [62, -170, 6]].map(([x, y, r]) => P(`M${x} ${y - r}L${n(x + r * .3)} ${n(y - r * .3)}L${x + r} ${y}L${n(x + r * .3)} ${n(y + r * .3)}L${x} ${y + r}L${n(x - r * .3)} ${n(y + r * .3)}L${x - r} ${y}L${n(x - r * .3)} ${n(y - r * .3)}Z`, '#ffd76a')).join('') + S('M62 -164V-30', '#cbb48d', 2)
    + P('M-150 -12Q-118 -86 -62 -66Q-14 -116 46 -72Q96 -96 144 -12Q70 -34 0 -12Q-76 -34 -150 -12Z', '#6d74c4') + P('M10 -66Q46 -86 70 -62Q110 -74 144 -12Q70 -34 0 -12Z', '#494f9c') + P('M-140 -11Q-70 -58 -8 -30Q60 -56 132 -11Q66 -30 0 -9Q-70 -30 -140 -11Z', '#3f8f70')
    + [[-112, -22, 1.25], [-84, -32, 1.6], [98, -26, 1.4], [122, -18, 1]].map(([x, y, k]) => G(`translate(${x} ${y}) scale(${k})`, R(-2, -4, 4, 8, '#5d3a22') + P('M0 -42L14 -16H8L17 0H-17L-8 -16H-14Z', '#2f7a5c') + P('M0 -42L14 -16H8L17 0H0Z', '#1b5243'))).join('')
    + R(-34, -92, 66, 72, '#fff6e2') + R(10, -92, 22, 72, '#dcc49c') + P('M-46 -88L-2 -136L42 -88Z', '#d25743') + P('M-2 -136L42 -88H14Z', '#963327') + R(14, -132, 11, 26, '#963327') + R(-24, -76, 20, 20, '#ffd35a', 2) + S('M-14 -76V-56M-24 -66H-4', '#6a3a22', 2.5) + P('M-6 -20V-42A11 11 0 0 1 16 -42V-20Z', '#6a3a22') + P('M-6 -20H16Q14 -8 34 -2Q14 6 20 16L0 18Q-8 4 6 -4Q-6 -10 -6 -20Z', '#f3cf83');
  const inkpot = E(6, 4, 74, 13, SH) + P('M-22 -76H26V-62Q58 -54 58 -26V-8Q58 4 44 4H-40Q-54 4 -54 -8V-26Q-54 -54 -22 -62Z', '#1f3f5a') + P('M12 -76H26V-62Q58 -54 58 -26V-8Q58 4 44 4H18Z', '#122a40') + S('M-42 -12V-28Q-42 -44 -22 -50', '#8fc0d6', 6, 'opacity=".8"') + R(-28, -92, 60, 20, u('brass'), 5) + R(-24, -36, 48, 28, '#fbf3df', 3) + S('M-14 -22q7 -8 14 0t14 0', '#1f3f5a', 3.500)
    + G('translate(2 -88) rotate(24)', S('M0 14L0 -60', '#e8dcc2', 5) + P('M0 -30C-34 -60 -40 -130 6 -210C42 -140 38 -70 0 -30Z', '#fffaf0') + P('M0 -30C10 -80 12 -140 6 -210C42 -140 38 -70 0 -30Z', '#cfd8ea') + S('M0 -30C6 -80 8 -140 6 -200', '#9fb0cc', 3) + S('M-20 -84L2 -70M-24 -112L4 -98M24 -92L4 -78', '#d9d3c4', 3));

  /* ---- the typewriter: 0,0 is the middle of its base; what turns or types has a class ---- */
  const ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM,.'], keyAt = {};
  const key = (ch, x, y) => { keyAt[ch] = [x, y]; return `<g class="ds-key" data-key="${ch}">${R(x - 30, y - 24, 60, 50, 'transparent')}${E(x, y + 9, 24, 17, '#26275f')}<g class="ds-cap">${E(x, y + 3, 24, 18, '#a8752a')}${E(x, y, 24, 18, u('brass'))}${E(x, y - .5, 20.500, 15, '#fffaf0')}<text x="${x}" y="${y + 6.500}" class="ds-k">${ch}</text></g></g>`; };
  const machine = `${E(10, 6, 372, 26, SH)}
    <g class="ds-carriage"><g class="ds-roll"><g class="ds-paper"></g></g>${''}</g>
    <g class="ds-carriage">${R(-292, -392, 584, 44, u('drum'), 10)}${R(-286, -386, 572, 6, '#8b9aa8', 3, 'opacity=".7"')}${[-1, 1].map((k) => R(k * 306 - 16, -402, 32, 62, '#0f141c', 9) + R(k * 306 - 12, -398, 9, 54, '#54616f', 4) + R(k * 290 - 5, -386, 10, 32, u('steel'), 2)).join('')}${R(-232, -404, 464, 7, u('steel'), 3)}${[-130, 0, 130].map((x) => R(x - 12, -411, 24, 20, '#141a24', 6) + R(x - 9, -408, 6, 14, '#5e6b79', 3)).join('')}${S('M-300 -372L-352 -410', '#76848a', 13)}${S('M-302 -375L-352 -412', '#eef2f2', 6)}${C(-354, -412, 12, u('brass'))}</g>
    ${P('M-276 -336Q-276 -350 -262 -350H262Q276 -350 276 -336L290 -222H-290Z', u('hood'))}${P('M-276 -336Q-276 -350 -262 -350H262Q276 -350 276 -336L290 -222H-290Z', u('side'))}
    ${C(-190, -300, 40, '#3c3f93')}${C(-190, -302, 38, '#26275f')}${C(-190, -302, 30, '#c8433b')}${C(-190, -302, 30, 'none', 'stroke="#7c2620" stroke-width="7" stroke-dasharray="3 9"')}${C(-190, -302, 10, u('steel'))}${C(190, -300, 40, '#3c3f93')}${C(190, -302, 38, '#26275f')}${C(190, -302, 30, '#c8433b')}${C(190, -302, 30, 'none', 'stroke="#7c2620" stroke-width="7" stroke-dasharray="3 9"')}${C(190, -302, 10, u('steel'))}
    ${P('M-136 -350H136C130 -262 78 -232 0 -232C-78 -232 -130 -262 -136 -350Z', '#1b1c4c')}${P('M-124 -350H124C118 -270 72 -244 0 -244C-72 -244 -118 -270 -124 -350Z', '#0e0f2b')}
    ${rep(17, (i) => { const a = (i - 8) * 14, b = (i - 8) * 6; return S(`M${a} ${-262 - Math.abs(i - 8) * 6}L${b} -330`, '#8c96ad', 4); })}<g class="ds-bar-hit">${S('M0 -256L0 -418', '#dfe6ea', 7)}${R(-10, -434, 20, 18, u('steel'), 3)}</g>
    ${R(-150, -356, 118, 14, '#c8433b', 2)}${R(32, -356, 118, 14, '#c8433b', 2)}${P('M-34 -362H-14V-338H-34ZM14 -362H34V-338H14Z', u('steel'))}
    ${P('M-290 -222H290L366 -26Q370 -8 350 -8H-350Q-370 -8 -366 -26Z', u('body'))}${P('M-290 -222H290L366 -26Q370 -8 350 -8H-350Q-370 -8 -366 -26Z', u('side'))}${P('M-290 -222H290L293 -214H-293Z', '#c9cbff', 'opacity=".8"')}${P('M-272 -204H272L330 -44Q332 -30 318 -30H-318Q-332 -30 -330 -44Z', '#33357f', 'opacity=".55"')}
    ${R(-62, -238, 124, 27, '#7a5016', 7)}${R(-62, -240, 124, 26, u('brass'), 7)}<text x="4" y="-221" class="ds-name">FRESH</text>
    ${rep(3, (i) => ROWS[i].split('').map((ch, j) => key(ch, (j - (ROWS[i].length - 1) / 2) * (56 + i * 2.5) + (i === 2 ? 0 : 0), -176 + i * 46)).join(''))}
    <g class="ds-key" data-key=" ">${R(-170, -50, 340, 26, '#26275f', 13)}<g class="ds-cap">${R(-168, -58, 336, 27, '#a8752a', 13)}${R(-168, -61, 336, 27, u('brass'), 13)}${R(-163, -58, 326, 20, '#fffaf0', 10)}</g></g>
    ${P('M-362 -14H362L370 4Q371 12 360 12H-360Q-371 12 -370 4Z', '#3b3d92')}${P('M-362 -14H362L364 -8H-364Z', '#9da0f0')}`;
  // R above has no closing for paper; the sheet itself is drawn by type()

  /* ---- the two arrangements ---- */
  const grain = (x, y, w, h, seed) => { const r = rnd(seed); return rep(26, () => { const yy = y + 12 + r() * (h - 20), xx = x + r() * w, l = 120 + r() * 420; return S(`M${n(xx)} ${n(yy)}q${n(l / 4)} ${n(-4 + r() * 8)} ${n(l / 2)} 0t${n(l / 2)} 0`, r() > .4 ? '#5a2c12' : '#c98a55', 1.6 + r() * 2, `opacity="${n(.16 + r() * .28)}"`); }); };
  const windowAt = (x, y, w, h, hz, sun, lh, sill) => G(`translate(${x} ${y})`, `<clipPath id="ds-pane"><path d="M20 ${h}V134Q20 20 ${w / 2} 20Q${w - 20} 20 ${w - 20} 134V${h}Z"/></clipPath>` + P(`M-10 ${h + 8}V134Q-10 -10 ${w / 2} -10Q${w + 10} -10 ${w + 10} 134V${h + 8}Z`, '#071d1f', 'opacity=".5"') + `<g clip-path="url(#ds-pane)">${view(w, h, hz, sun, lh)}</g>` + frame(w, h) + R(-24, h - 2, w + 48, 16, '#fff6e2', 3) + R(-24, h + 12, w + 48, 12, '#b89c72', 3) + R(-20, h + 24, w + 40, 10, 'rgba(0,0,0,.25)') + (sill || ''));
  function wide(W) {
    const X = 1600 - W;
    return `<g>${R(X - 60, -20, W + 120, 700, u('wall'))}${rep(Math.ceil((W + 200) / 74), (i) => R(1640 - i * 74, -20, 1.6, 640, '#1f5a53', 0, `opacity="${n(Math.max(.12, .5 - i * .022))}"`))}${E(900, 330, 560, 430, u('glow'))}</g>
      <g data-depth="1">${windowAt(842, 34, 690, 548, 330, 500, 132, G('translate(70 548) scale(.92)', pot))}${curtain(806, 26, 590, 1)}${curtain(1570, 26, 590, -1)}${R(770, 12, 836, 13, u('brass'), 6)}${C(770, 18, 14, u('brass'))}</g>
      <g data-depth="1.6">${R(X - 60, 616, W + 120, 330, u('desk'))}${R(X - 60, 612, W + 120, 7, '#c98a55')}${[688, 772].map((y) => R(X - 60, y, W + 120, 3, '#4e250e', 0, 'opacity=".55"')).join('')}${grain(X, 616, W, 280, 5)}${E(1010, 758, 640, 170, u('pool'))}
        ${R(X - 60, 616, W + 120, 26, u('dusk'), 0, 'opacity=".5" transform="rotate(180 ' + (X + W / 2) + ' 629)"')}</g>
      <g data-depth="2">${G('translate(1520 690)', books([[-118, 250, 40, '#2f8f86', '#1b5f59', '#f3d489'], [-98, 214, 34, '#c8513f', '#8b2f25', '#f7dfae'], [-110, 226, 30, '#e3a53c', '#a56d18', '#7a3b1b']]) + G('translate(0 -106) scale(1.12)', cat))}${P('M794 440L958 362L1440 900H560Z', u('cone'), 'opacity=".6" class="ds-cone"')}${G('translate(770 664)', lamp(1.02))}</g>
      <g data-depth="2.4">${G('translate(286 776) scale(.9)', story)}${G(`translate(${n(536 + Math.max(0, 1580 - W) * .9)} 712) scale(.98)`, inkpot)}${G('translate(470 812) rotate(-5)', sheet(236, 150, [180, 150, 176], 'Dear diary,'))}${G('translate(470 846) rotate(-24)', pencil(150, '#e0503f', '#9c2c22'))}${G('translate(700 826) scale(.98)', mug)}</g>
      <g data-depth="3" class="ds-machine">${G('translate(1118 862) scale(.93)', machine)}</g>
      <g data-depth="3.4">${G('translate(1500 868)', specs)}</g>${motes(860, 380, 420, 380)}`;
  }
  function tall(H) {
    const T = 1500 - H;
    return `<g>${R(-90, T - 30, 960, H + 60, u('wall'))}${rep(15, (i) => R(i * 66 - 70, T - 30, 1.6, H, '#1f5a53', 0, 'opacity=".34"'))}${E(300, 1010, 560, 380, u('glow'))}</g>
      <g data-depth="1">${windowAt(96, 944, 620, 282, 168, 440, 118)}${curtain(60, 932, 298, .86)}${curtain(752, 932, 298, -.86)}${R(24, 920, 736, 12, u('brass'), 6)}${C(24, 926, 13, u('brass'))}${C(760, 926, 13, u('brass'))}</g>
      <g data-depth="1.6">${R(-90, 1226, 960, 330, u('desk'))}${R(-90, 1222, 960, 7, '#c98a55')}${[1300, 1392].map((y) => R(-90, y, 960, 3, '#4e250e', 0, 'opacity=".55"')).join('')}${grain(-60, 1226, 900, 270, 9)}${E(390, 1370, 470, 160, u('pool'))}</g>
      <g data-depth="2">${G('translate(72 1274) scale(.7)', books([[-118, 250, 40, '#2f8f86', '#1b5f59', '#f3d489'], [-98, 214, 34, '#c8513f', '#8b2f25', '#f7dfae']]) + G('translate(4 -76) scale(1.2)', cat))}</g>
      <g data-depth="3" class="ds-machine">${G('translate(404 1424) scale(.86)', machine)}</g>${motes(180, 1000, 420, 300)}`;
  }
  const motes = (x, y, w, h) => { const r = rnd(31); return `<g class="ds-motes">${rep(16, () => C(x + r() * w, y + r() * h, 1.4 + r() * 2.2, '#ffe9b4', `class="ds-mote" style="--t:${n(9 + r() * 9)}s;animation-delay:-${n(r() * 16)}s"`))}</g>`; };

  /* ---- typing ---- */
  // the first lines of books long out of copyright
  const OPENINGS = [
    ['It was the best of', 'times, it was the', 'worst of times,', '', '   Charles Dickens'],
    ['Call me Ishmael.', '', '   Herman Melville'],
    ['It is a truth', 'universally', 'acknowledged,', '', '       Jane Austen'],
    ['There was no', 'possibility of taking', 'a walk that day.', '', '  Charlotte Brontë'],
    ['Marley was dead: to', 'begin with.', '', '   Charles Dickens'],
    ['No one would have', 'believed...', '', '       H. G. Wells'],
  ];
  const COLS = 21, CW = 16.2, LH = 32, PW = 400;   // a letter is .6 of its size wide in every typewriter face: 27 units
  let svg, paper, car, bar, L = [''], book = 0, own = false, away = false, timer = 0, idle = 0;
  const esc = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
  function carriage(fast) { const c = Math.min(COLS, L[L.length - 1].length); car.forEach((g) => { g.style.transitionDuration = fast ? '.32s' : '.07s'; g.style.transform = `translateX(${n((COLS / 2 - c) * CW)}px)`; }); }
  function draw() {   // the paper hangs from the roller up: the line being typed is just above it
    const h = 100 + L.length * LH, top = -372 - h;
    paper.innerHTML = R(-PW / 2 + 7, top + 8, PW, h + 20, 'rgba(30,14,40,.25)', 2) + R(-PW / 2, top, PW, h + 30, u('paper'), 2) + S(`M${-PW / 2 + 2} ${top + 2}H${PW / 2 - 2}`, '#fff', 3) + L.map((s, i) => `<text x="${n(-COLS / 2 * CW)}" y="${n(-426 - (L.length - 1 - i) * LH)}" class="ds-type" xml:space="preserve">${esc(s)}</text>`).join('');
  }
  const flash = (el, cls, ms) => { if (!el) return; el.classList.add(cls); setTimeout(() => el.classList.remove(cls), ms); };
  function put(ch) {
    if (ch === '\n' || L[L.length - 1].length >= COLS) {   // a word that does not fit goes down whole
      const m = ch !== '\n' && ch !== ' ' && ch !== '\b' && /^(.*) (\S{1,14})$/.exec(L[L.length - 1]); if (m) L[L.length - 1] = m[1];
      if (ch !== '\b') { L.push(m ? m[2] : ''); if (own && L.length > 5) L.shift(); draw(); carriage(true); if (ch === '\n' || ch === ' ') return; } }
    if (ch === '\b') { L[L.length - 1] = L[L.length - 1].slice(0, -1); if (!L[L.length - 1] && L.length > 1) L.pop(); draw(); carriage(); return; }
    L[L.length - 1] += ch; draw(); carriage();
    const k = ch.toUpperCase().normalize('NFD')[0]; flash(svg.querySelector(`[data-key="${k === '"' || k === '\\' ? '.' : k}"]`), 'is-down', 110); if (ch !== ' ') flash(bar, 'is-hit', 80);
  }
  function fresh(then) {   // the sheet is pulled out and a new one rolled in
    const roll = svg.querySelector('.ds-roll'); roll.classList.add('is-out');
    setTimeout(() => { L = ['']; draw(); carriage(true); roll.classList.remove('is-out'); roll.classList.add('is-in'); setTimeout(() => { roll.classList.remove('is-in'); if (then) then(); }, 480); }, 520);
  }
  function auto(text, i = 0) {
    clearTimeout(timer); if (own) return;
    if (away) { timer = setTimeout(auto, 600, text, i); return; }
    if (i >= text.length) { timer = setTimeout(() => fresh(() => { book = (book + 1) % OPENINGS.length; auto(OPENINGS[book].join('\n')); }), 4200); return; }
    const ch = text[i]; put(ch); timer = setTimeout(auto, ch === '\n' ? 420 : /[,.:]/.test(ch) ? 330 : 92 + (i * 37 % 5) * 16, text, i + 1);
  }
  function student(ch) {   // the student writes: a clean sheet first, and after a while the books come back
    clearTimeout(idle); idle = setTimeout(() => { own = false; fresh(() => auto(OPENINGS[book].join('\n'))); }, 14000);
    if (own) { put(ch); return; }
    own = true; clearTimeout(timer); L = ['']; draw(); carriage(true); if (ch !== '\b') put(ch);
  }

  let begun = false;
  function begin() {
    if (still) { L = OPENINGS[0].slice(); draw(); carriage(); return; }
    L = OPENINGS[0].slice(0, 2).concat(''); draw(); carriage(); timer = setTimeout(auto, 1100, OPENINGS[0].join('\n'), OPENINGS[0].slice(0, 2).join('\n').length + 1);
  }
  function build() {
    const b = host.getBoundingClientRect(); if (!b.width || b.height < 60) return;   // not laid out yet: the observer below calls again
    const up = b.width < 861 && b.height > b.width * .9 || b.width < 621, k = b.width / b.height;
    const key2 = `${up}${Math.round(k * 40)}`; if (host.dataset.at === key2) return; host.dataset.at = key2;
    const W = up ? (k > .65 ? 900 : 780) : 900 * k, H = up ? W / k : 900;
    host.innerHTML = `<svg class="ds" viewBox="${n(up ? (780 - W) / 2 : 1600 - W)} ${n(up ? 1500 - H : 0)} ${n(W)} ${n(H)}" preserveAspectRatio="xMidYMax slice">${defs}${up ? tall(H) : wide(W)}</svg>`;
    svg = host.firstChild; paper = svg.querySelector('.ds-paper'); car = [...svg.querySelectorAll('.ds-carriage')]; bar = svg.querySelector('.ds-bar-hit');
    draw(); carriage(); if (!begun) { begun = true; begin(); }   // the site may open on another page: the desk is then drawn when its own is first shown
    svg.addEventListener('pointerdown', (e) => { const g = e.target.closest('.ds-key'); if (!g) return; e.preventDefault(); const c = g.dataset.key; student(L[L.length - 1] && own ? c.toLowerCase() : c); });
    if (window.WOW) WOW.find();
  }
  build(); if (window.ResizeObserver) new ResizeObserver(build).observe(host); addEventListener('resize', build); addEventListener('hashchange', () => setTimeout(build, 30));
  addEventListener('keydown', (e) => {
    if (away || !svg || e.ctrlKey || e.metaKey || e.altKey || !host.getClientRects().length || e.target.closest?.('input, textarea, select, button, a, [contenteditable], dialog[open]') || document.querySelector('.menu:not([hidden])')) return;
    if (e.key === '/' && !own) return;
    if (e.key.length === 1 && (e.key !== ' ' || own)) { student(e.key); e.preventDefault(); } else if (own && e.key === 'Enter') student('\n'); else if (own && e.key === 'Backspace') { student('\b'); e.preventDefault(); }
  });
  if (still) return;
  if (window.WOW) WOW.on((on) => { away = !on; });
  document.addEventListener('visibilitychange', () => { away = document.hidden; });
})();
