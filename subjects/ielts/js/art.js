/* Fresh IELTS: the drawings, shared by the lessons (subjects/ielts) and the Test Room (subjects/ielts-test). All inline SVG, original.
   One idea runs through both sites: the band scale is a flight of nine steps up to a university across the sea.
     IELTSArt.climb({ band, view })   the steps, with a student standing on a band (id-free, so it can appear more than once)
     IELTSArt.moveTo(svg, band)       walks the student to another band
     IELTSArt.room()                  the exam room, with the same steps through its windows
     IELTSArt.skill(id)               the big drawing of listen, read, write, speak or lang (also takes L, R, W, S)
     IELTSArt.mark(id)                its small sign
     IELTSArt.lesson(lessonId, skill) a small drawing for each lesson
     IELTSArt.cover(testId)           the cover of a practice test, drawn from its three passages
     IELTSArt.topic(hash, skill)      the drawing of a topic (one of its lessons')
     IELTSArt.scene(skill, id, n)     the wide scene at the top of a page: the skill's place, with the drawing of lesson id (or of the skill)
     IELTSArt.tool(name)              glossary, cards, study, about; toolScene(name) is its wide scene
   Light comes from the upper left. Colours: PAL below, the same five hues as --listen … --lang in ielts.css and calm.css. */
(function (root) {
  'use strict';
  // d dark, m the hue, l light, p pale
  const PAL = {
    listen: { d: '#063f3b', m: '#0f766e', l: '#45b7a8', p: '#cdeee6' }, read: { d: '#0e2d5a', m: '#2360a5', l: '#77abe2', p: '#d8e7f9' },
    write: { d: '#43164a', m: '#8a3f8a', l: '#cf92cc', p: '#f5e2f3' }, speak: { d: '#5a1e0c', m: '#b34a24', l: '#f0a07a', p: '#fce4d8' },
    lang: { d: '#453203', m: '#85620f', l: '#dcb648', p: '#f9edc9' }
  };
  const ID = { L: 'listen', R: 'read', W: 'write', S: 'speak' }, AMB = '#ffb52e', AMD = '#e08f12', CREAM = '#fff6e2', CORAL = '#ef6a45', NIGHT = '#06302e';
  const F = 'font-family="Jost, system-ui, sans-serif"';
  let uid = 0;
  const svg = (w, h, body, cls, par) => `<svg class="art ${cls || ''}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="${par || 'xMidYMid meet'}" aria-hidden="true" focusable="false" data-fz-no="1">${body}</svg>`;
  const R = (x, y, w, h, f, r, more) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${r ? ` rx="${r}"` : ''} fill="${f}"${more ? ' ' + more : ''}/>`;
  const C = (x, y, r, f, more) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${more ? ' ' + more : ''}/>`;
  const P = (d, f, more) => `<path d="${d}" fill="${f}"${more ? ' ' + more : ''}/>`;
  const S = (d, c, w, more) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${more ? ' ' + more : ''}/>`;
  const T = (x, y, s, f, t, more) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="600" ${F} fill="${f}"${more ? ' ' + more : ''}>${t}</text>`;
  // a line of handwriting
  const hand = (x, y, w, c) => { let d = `M${x} ${y}`; for (let i = 0, a = x; a < x + w; i++) { const k = [6, 8, 5, 7, 9][i % 5], h = [-8, -5, -11, -6, -9][(i * 3 + y) % 5]; d += (i % 7 === 6) ? `m7 0` : `q${k / 2} ${h} ${k} 0`; a += k; } return S(d, c, 2.8); };
  const MID = 'text-anchor="middle"';
  const lines = (x, y, ws, gap, c, h) => ws.map((w, i) => R(x, y + i * gap, w, h || 5, c, (h || 5) / 2)).join('');

  /* ---------- the nine steps ---------- */
  const SX = 500, SY = 602, DX = 60, DY = 34;
  const treadY = k => SY - DY * k;
  function stairs(band) {
    let s = '';
    for (let k = 1; k <= 9; k++) {
      const x = SX + DX * (k - 1), y = treadY(k), on = k <= Math.floor(band), w = k === 9 ? DX + 30 : DX;
      s += `<g class="step${on ? ' on' : ''}" data-step="${k}">`
        + P(`M${x} ${y}l-30 -17v${DY}l30 17z`, '#0c4c48')                                  // the riser, in shade
        + P(`M${x} ${y}h${w}l-30 -17h${-w}z`, '#f3dfb4', 'class="tread"')                  // the tread, in the light
        + R(x, y, w, 660 - y, '#0f5e57', 0, 'class="face"')
        + R(x, y, w, 5, '#0a4541') + R(x, y, 1.6, 660 - y, '#0a4541')
        + [0, 1, 2, 3, 4].map(j => { const yy = y + 58 + j * 46 + (k % 2) * 16; return yy < 640 ? R(x + (j % 2 ? 26 : 8), yy, 24, 2.5, '#0a4541', 1, 'opacity=".55"') : ''; }).join('')
        + T(x + DX / 2, y + 36, 27, '#8fd0c2', k, MID + ' class="num"') + '</g>';
    }
    return s;
  }
  const student = `<g class="student">${P('M-30 1q32 -9 62 0q-30 7 -62 0z', '#06302e', 'opacity=".35"')}
    ${S('M-3 -34L-12 -17L-17 -2', '#0a3b52', 9)}${S('M2 -34L10 -19L9 -2', '#0f4c68', 9)}${S('M-20 -1h7M8 -1h8', '#06302e', 5)}
    ${P('M-13 -66q-12 1 -12 14v14q0 7 7 7h7z', '#e2a11c')}${P('M-13 -66q-12 1 -12 14v4h12z', AMB)}
    ${P('M-12 -64q10 -8 20 0l4 32q-14 5 -26 0z', CORAL)}${P('M2 -67q5 1 6 3l4 32q-4 1 -7 2z', '#c94d2c')}
    ${S('M4 -57L13 -46L21 -37', '#f58a68', 7)}${S('M18 -29v-7h9v7', '#5d4a21', 2.6)}${C(22, -36, 4, '#f3c39b')}
    ${R(9, -29, 28, 23, '#fff6e2', 4)}${R(9, -29, 28, 6, '#fff', 3)}${R(15, -29, 3, 23, '#b8965a')}${R(28, -29, 3, 23, '#b8965a')}
    ${R(-3, -73, 8, 9, '#dba67c')}${C(1, -80, 10.5, '#f3c39b')}${P('M-10 -78q-3 -15 11 -15q11 0 11 9q-8 -1 -11 -5q-1 7 -5 13q-2 2 -6 -2z', '#2b1a14')}</g>`;
  const at = b => { const k = Math.max(1, Math.min(9, Math.floor(b))); return [SX + DX * (k - 1) + (b % 1 ? 34 : 14), treadY(k) - 7]; };
  const place = b => { const [x, y] = at(b); return `translate(${x}px, ${y}px)`; };
  const fmt = b => (b % 1 ? b.toFixed(1) : String(b));
  const cypress = (x, y, h, f, g) => P(`M${x} ${y}q${-h * .2} ${-h * .4} 0 ${-h}q${h * .2} ${h * .6} 0 ${h}z`, f) + P(`M${x} ${y}q${h * .19} ${-h * .4} 0 ${-h}z`, g);
  const university = (() => {
    let s = P('M1010 296h290v360h-290z', '#0d534d') + P('M1010 296q60 -12 290 -9v14h-290z', '#3a9a82');
    for (let i = 0; i < 4; i++) s += P(`M${1066 + i * 58} 400v-26a17 17 0 0 1 34 0v26z`, '#083e3a') + P(`M${1066 + i * 58} 400v-26a17 17 0 0 1 17 -17v3a14 14 0 0 0 -14 14v26z`, '#f3dfb4', 'opacity=".55"');
    s += R(1050, 424, 250, 5, '#0a4541') + R(1050, 500, 250, 4, '#0a4541');
    s += cypress(1062, 292, 62, '#1d6f5f', '#124f45') ;
    // the dome, behind the hall
    s += R(1163, 132, 62, 40, '#d9c391') + R(1163, 132, 16, 40, '#fbeac4') + P('M1158 134a36 38 0 0 1 72 0z', '#2f8f80') + P('M1158 134a36 38 0 0 1 24 -34q-11 14 -11 34z', '#7fcdbb') + R(1191, 82, 6, 16, '#d9c391') + C(1194, 80, 5, AMB);
    // the hall: steps, columns, pediment
    s += R(1118, 196, 150, 92, '#c8b07a') + R(1118, 196, 150, 10, '#a68f5c');
    for (let i = 0; i < 6; i++) s += R(1123 + i * 25, 200, 14, 84, '#eedbab') + R(1123 + i * 25, 200, 5, 84, '#fff6e2');
    s += R(1182, 236, 22, 52, '#5d4a21', 0) + R(1110, 190, 166, 11, '#fdf0cf') + P('M1108 191l85 -34 85 34z', '#e9d5a3') + P('M1108 191l85 -34v6l-69 28z', '#fffaf0') + C(1193, 180, 6, '#a68f5c') + R(1108, 283, 170, 8, '#fdf0cf');
    // the clock tower
    s += R(1072, 118, 42, 172, '#e6d19d') + R(1072, 118, 13, 172, '#fff6e2') + R(1068, 112, 50, 9, '#fdf0cf') + R(1068, 176, 50, 6, '#c8b07a') + P('M1070 112l23 -56 23 56z', '#2f8f80') + P('M1070 112l23 -56v56z', '#7fcdbb') + S('M1093 57v-26', '#fdf0cf', 2.4) + P('M1094 31h26l-7 7 7 7h-26z', CORAL);
    s += C(1093, 146, 15, '#fffaf0') + C(1093, 146, 15, 'none', 'stroke="#8d7440" stroke-width="2.6"') + S('M1093 137v9l7 4', '#5d4a21', 2.6) + R(1089, 200, 8, 26, '#5d4a21', 4) + R(1089, 244, 8, 26, '#5d4a21', 4);
    return s;
  })();
  const plane = (x, y, k) => `<g transform="translate(${x} ${y}) rotate(-15) scale(${k})">${P('M-250 5q130 -10 208 -5l0 3q-90 -1 -208 2z', CREAM, 'opacity=".7"')}${P('M-46 0l-14 -21h10l20 18z', '#cfe9e2')}${P('M-50 -2q50 -10 84 -8q18 2 22 9q-6 8 -22 9h-60q-20 -2 -24 -10z', '#fffaf0')}${P('M-46 4q50 5 100 -4q-8 7 -20 8h-60q-14 0 -20 -4z', '#b9d8d0')}${P('M2 0l-32 34h13l38 -31z', '#e4f3ee')}${P('M2 -8l-16 -20h9l22 19z', '#cfe9e2')}${P('M41 -6q9 1 11 4h-12z', '#2c6c68')}</g>`;
  function backdrop() {
    const g = 'sk' + (++uid);
    return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a4441"/><stop offset=".5" stop-color="#157068"/><stop offset=".84" stop-color="#6bb69c"/><stop offset="1" stop-color="#f6d592"/></linearGradient><linearGradient id="${g}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b8d80"/><stop offset=".5" stop-color="#11635b"/><stop offset="1" stop-color="#0a4541"/></linearGradient></defs>`
      + R(-400, -400, 2100, 840, `url(#${g})`) + R(-400, -400, 2100, 402, '#0a4441')
      + C(792, 258, 112, '#ffcf6b') + P('M640 300q60 -20 118 -8t132 -6v8q-66 12 -130 6t-120 0z', '#ffe9b8', 'opacity=".75"')
      + P('M880 168q40 -16 92 -12q50 4 70 14q-80 8 -162 -2zM560 214q34 -13 74 -9q40 4 52 12q-60 6 -126 -3z', '#bfe3d6', 'opacity=".55"')
      + P('M-400 420q160 -60 330 -34t330 -30q120 -34 240 8t230 -6q150 -40 300 14t300 0v66h-1730z', '#57a894')
      + P('M-400 440q240 -56 420 -28t330 -6q150 -34 280 6t260 -8q180 -30 400 22v24h-1690z', '#2f8577')
      + R(-400, 436, 2100, 260, `url(#${g}s)`)
      + `<g fill="#ffe2a0" opacity=".6">${[[560, 446, 90], [590, 456, 70], [548, 468, 60], [600, 480, 40], [520, 494, 34]].map(a => R(a[0], a[1], a[2], 3, '#ffe2a0', 1.5)).join('')}</g>`
      + `<g opacity=".45">${[[60, 470, 70], [210, 500, 90], [360, 474, 60], [120, 540, 110], [330, 560, 80], [430, 530, 40]].map(a => R(a[0], a[1], a[2], 3, '#6fc0b0', 1.5)).join('')}</g>`;
  }
  const ferry = `<g transform="translate(436 452)">${P('M-44 0h92l-12 17h-70z', '#fff6e2')}${P('M-40 6h86l-10 11h-68z', '#d1553a')}${R(-22, -14, 46, 14, '#fff6e2', 2)}${R(-10, -25, 20, 12, '#e6d19d', 2)}${R(12, -32, 8, 18, CORAL)}${[-16, -4, 8].map(x => R(x, -10, 7, 5, '#2c6c68')).join('')}${R(-54, 18, 110, 3, '#cfe9e2', 1.5, 'opacity=".7"')}</g>`;
  const quay = P('M360 602h140v60h-140z', '#0c4c48') + P('M360 602h140l-30 -17h-116z', '#d9c391') + [380, 420, 460].map(x => R(x, 612, 26, 6, '#0a3b38', 3)).join('') + P('M392 596v-13a7 7 0 0 1 14 0v13z', '#0a3b38') + R(389, 580, 20, 5, '#0a3b38', 2);
  // the parts of the scene that never change
  const land = stairsBand => university + ferry + quay + stairs(stairsBand);
  function climb(o) {
    const b = (o && o.band) || 6.5, v = (o && o.view) || '0 0 1280 640', label = !(o && o.plain);
    return `<svg class="art climb" viewBox="${v}" preserveAspectRatio="${(o && o.par) || 'xMaxYMax slice'}" aria-hidden="true" focusable="false" data-fz-no="1">${backdrop()}${plane(914, 126, .72)}${land(b)}
      <g class="walker" style="transform:${place(b)}">${student}${label ? `<g class="pin">${P('M-31 -139a9 9 0 0 1 9 -9h47a9 9 0 0 1 9 9v22a9 9 0 0 1 -9 9h-15l-8 9 -8 -9h-16a9 9 0 0 1 -9 -9z', AMB)}<text class="pin-t" x="2" y="-119" font-size="26" font-weight="600" ${F} fill="#3a2500" text-anchor="middle">${fmt(b)}</text></g>` : ''}</g></svg>`;
  }
  function moveTo(el, b) {
    if (!el || typeof b !== 'number') return;
    const w = el.querySelector('.walker'), t = el.querySelector('.pin-t');
    if (w) w.style.transform = place(b); if (t) t.textContent = fmt(b);
    el.querySelectorAll('.step').forEach(s => s.classList.toggle('on', +s.dataset.step <= Math.floor(b)));
  }

  /* ---------- the exam room ---------- */
  function desk(x, y, k, scr, who) {
    const M = { text: lines(-46, -112, [92, 86, 90, 60], 11, '#5d9c92', 5) + R(-46, -90, 62, 5, AMB, 2.5) + lines(-46, -66, [88, 74], 11, '#5d9c92', 5), chart: [22, 36, 30, 50].map((h, i) => R(-42 + i * 24, -58 - h, 16, h, i === 3 ? AMB : '#3c9486')).join('') + R(-46, -57, 96, 3, '#0f5e57'), wave: [14, 30, 46, 24, 52, 34, 18, 40, 22].map((h, i) => R(-44 + i * 10.4, -86 - h / 2, 5, h, i < 4 ? AMB : '#3c9486', 2.5)).join('') }[scr];
    return `<g transform="translate(${x} ${y}) scale(${k})">${P('M-150 96h300l18 14h-336z', '#052624', 'opacity=".45"')}
      ${R(-134, 4, 12, 100, '#073431')}${R(122, 4, 12, 100, '#073431')}${R(-122, 10, 244, 46, '#0b4541')}
      ${P('M-126 -26h252l26 26h-304z', '#e9d1a0')}${P('M-126 -26h252l5 5h-262z', '#fff1cf')}${R(-152, 0, 304, 9, '#b8965a')}
      ${R(-9, -48, 18, 26, '#0a3b38')}${R(-34, -26, 68, 7, '#0a3b38', 3)}${R(-64, -132, 128, 88, '#0a3b38', 7)}${R(-56, -125, 112, 73, '#f4fbf8', 3)}${M}
      ${who ? '' : `${S('M88 -22a20 20 0 0 1 40 0', '#0a3b38', 6)}${R(82, -24, 11, 18, CORAL, 5)}${R(123, -24, 11, 18, CORAL, 5)}`}${P('M-116 -18h44l5 10h-54z', '#fff')}${S('M-108 -13h26', '#9bbcb5', 2)}</g>`;
  }
  const sitter = (x, y, k, top, topD, hair, long) => `<g transform="translate(${x} ${y}) scale(${k})">${R(-46, 20, 92, 78, '#0a3b38', 12)}${R(-46, 20, 92, 9, '#1a6a62', 5)}${P('M-54 78q-4 -78 34 -88q20 -6 40 0q38 10 34 88z', top)}${P('M8 -12q6 0 12 2q38 10 34 88h-24q4 -60 -22 -90z', topD)}
    ${R(-10, -30, 20, 24, '#d49a70')}${C(0, -48, 26, '#efbd93')}${long ? P('M-28 -50q0 -30 28 -30t28 30q2 34 -4 52h-48q-6 -20 -4 -52z', hair) : P('M-28 -46q-2 -34 28 -34t28 34q-4 24 -28 24t-28 -24z', hair)}
    ${S('M-29 -46a29 31 0 0 1 58 0', '#0a3b38', 7)}${R(-37, -54, 14, 26, AMB, 7)}${R(23, -54, 14, 26, AMD, 7)}</g>`;
  function room() {
    const id = 'rm' + (++uid), wins = [[592, 190], [816, 190], [1040, 190]];
    const arch = ([x, w]) => `M${x} 318V122a${w / 2} ${w / 2} 0 0 1 ${w} 0V318z`;
    return svg(1280, 560, `<defs><clipPath id="${id}"><path d="${wins.map(arch).join('')}"/></clipPath></defs>
      ${R(-300, -300, 1900, 700, '#0c4f49')}${R(-300, 336, 1900, 300, '#0a413d')}${R(-300, 326, 1900, 12, '#083733')}${R(-300, -300, 1900, 303, '#0a4541')}
      ${wins.map(([x, w]) => `<path d="M${x - 13} 330V122a${w / 2 + 13} ${w / 2 + 13} 0 0 1 ${w + 26} 0V330z" fill="#083a37"/>`).join('')}
      <g clip-path="url(#${id})"><g transform="translate(512 8) scale(.55)">${backdrop()}${plane(880, 128, .8)}${land(9)}</g></g>
      ${wins.map(([x, w]) => S(`M${x + w / 2} 20V318M${x} 122H${x + w}M${x} 220H${x + w}`, '#083a37', 6)).join('')}
      ${wins.map(([x, w]) => R(x - 20, 316, w + 40, 13, '#e6d19d') + R(x - 20, 325, w + 40, 5, '#a68f5c')).join('')}
      ${wins.map(([x]) => P(`M${x - 10} 380h196l-90 190h-250z`, '#ffe2a0', 'opacity=".13"')).join('')}
      ${[[833, 420, .62, 'wave'], [1199, 420, .62, 'text']].map(a => desk(...a)).join('')}
      ${sitter(833, 452, .62, '#3c9486', '#2a7267', '#1f1512', 1)}${sitter(1199, 452, .62, '#8a3f8a', '#6b2e6c', '#5b3a1e', 0)}
      ${desk(650, 528, 1.12, 'text')}${desk(1016, 528, 1.12, 'chart', 1)}${sitter(1016, 566, 1.14, CORAL, '#c94d2c', '#2b1a14', 0)}`, 'room', 'xMaxYMax slice');
  }

  /* ---------- the five skills, 320 by 240 ---------- */
  const WAVE = [18, 34, 58, 26, 72, 44, 96, 60, 120, 76, 104, 48, 84, 40, 64, 28, 50, 22, 32, 14];
  const person = (x, y, k, flip, skin, hair, top, topD, long) => `<g transform="translate(${x} ${y}) scale(${flip ? -k : k} ${k})">${P('M-46 92q-6 -58 22 -70q22 -9 44 2q26 13 26 68z', top)}${P('M-46 92q-6 -58 22 -70l10 -3q-20 30 -14 73z', topD)}${P('M-10 4h22v24q-12 9 -22 0z', skin[1])}
    ${long ? P('M-28 -20q-4 -38 28 -40q22 -1 27 20l-10 6 -22 60q-22 0 -23 -46z', hair) : ''}${P('M-20 -22q0 -26 24 -26q20 0 21 22l5 11 -5 3q0 20 -15 20q-30 0 -30 -30z', skin[0])}${P(long ? 'M-24 -18q-4 -36 26 -38q24 -1 25 20q-18 0 -26 -8q-6 20 -16 30z' : 'M-24 -16q-6 -40 26 -41q24 0 24 21q-14 2 -26 -4q-2 14 -10 16l-3 12z', hair)}${C(17, -18, 2.4, '#2b1a14')}${S('M18 -5q-4 4 -9 2', '#a8553b', 2.6)}</g>`;
  const shade = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#03201f" opacity=".28"/>`;
  const SKILL = {
    listen(c) {
      return WAVE.map((h, i) => R(6 + i * 15.8, 128 - h / 2, 7, h, i > 6 && i < 13 ? AMB : c.l, 3.5, i > 6 && i < 13 ? '' : 'opacity=".55"')).join('')
        + P('M60 214q100 -22 200 0q-100 20 -200 0z', c.d, 'opacity=".5"') + S('M82 140v-14a78 80 0 0 1 156 0v14', c.d, 30) + S('M82 140v-14a78 80 0 0 1 156 0v14', CREAM, 20) + S('M85 120a78 78 0 0 1 60 -68', '#fff', 6) + S('M100 118a61 64 0 0 1 120 0', '#d9c8a4', 7)
        + R(48, 122, 40, 84, c.d, 18) + R(232, 122, 40, 84, c.d, 18) + R(70, 118, 30, 92, CREAM, 15) + R(220, 118, 30, 92, '#e2d1ab', 15) + R(74, 126, 7, 74, '#fff', 3.5) + R(54, 136, 6, 54, c.l, 3) + S('M252 206q2 24 -22 26t-40 8', c.d, 6);
    },
    read(c) {
      return ''
        + P('M24 214q136 -20 272 0q-136 22 -272 0z', c.d, 'opacity=".55"') + P('M22 98l138 14 138 -14v104l-138 14 -138 -14z', c.d)
        + P('M30 88q70 -14 130 14v104q-60 -26 -130 -12z', '#fffaf0') + P('M290 88q-70 -14 -130 14v104q60 -26 130 -12z', '#f1e4c6') + P('M160 102q-12 -7 -28 -11v104q16 4 28 11z', '#dccba4') + P('M160 102q12 -7 28 -11v104q-16 4 -28 11z', '#d2bf95')
        + [0, 1, 2, 3, 4, 5].map(i => S(`M46 ${106 + i * 14}q40 -6 ${i === 5 ? 46 : 78} 6`, i === 2 ? AMB : c.l, i === 2 ? 11 : 4.5)).join('') + [0, 1, 2, 3, 4, 5].map(i => S(`M274 ${106 + i * 14}q-40 -6 ${i === 4 ? -50 : -78} 6`, c.l, 4.5)).join('')
        + S('M46 134q40 -6 78 6', c.m, 4.5) + C(236, 148, 27, '#ffffff', 'opacity=".55"') + C(236, 148, 27, 'none', `stroke="${c.d}" stroke-width="8"`) + S('M256 168l28 30', c.d, 12) + S('M258 170l24 26', AMB, 5);
    },
    write(c) {
      return P('M42 204l216 -4 22 22 -218 8z', c.d, 'opacity=".55"') + `<g transform="rotate(-6 150 120)">${R(56, 22, 186, 196, '#eadcc0', 4)}${R(50, 16, 186, 196, '#fffaf0', 4)}
        ${[26, 44, 36, 58].map((h, i) => R(70 + i * 26, 92 - h, 17, h, i === 3 ? AMB : c.l)).join('')}${R(64, 92, 116, 3, c.d)}${R(190, 40, 30, 4, c.l, 2)}${R(190, 50, 22, 4, c.l, 2)}
        ${[0, 1, 2, 3, 4].map(i => R(66, 124 + i * 18, 154, 1.6, '#e3d3e2')).join('')}${hand(68, 121, 130, c.m)}${hand(68, 139, 138, c.m)}${hand(68, 157, 62, c.m)}</g>
        <g transform="translate(152 150) rotate(-42)">${P('M6 8h150l10 6h-150z', c.d, 'opacity=".25"')}${P('M0 0l34 -13v26z', '#f3dfb4')}${P('M0 0l34 -13v13z', '#fff')}${S('M4 0h22', c.d, 2)}${R(34, -15, 30, 30, AMB, 4)}${R(34, -15, 30, 9, '#ffd98a', 4)}${R(62, -17, 122, 34, c.d, 14)}${R(68, -13, 104, 7, c.l, 3.5)}${R(112, -19, 9, 38, AMB)}${S('M118 -20h52', '#ffd98a', 5)}</g>`;
    },
    speak(c) {
      return P('M24 28h112a14 14 0 0 1 14 14v42a14 14 0 0 1 -14 14h-52l-20 20v-20h-40a14 14 0 0 1 -14 -14v-42a14 14 0 0 1 14 -14z', CREAM) + lines(30, 48, [96, 82, 60], 14, c.m, 6)
        + P('M196 8h92a13 13 0 0 1 13 13v36a13 13 0 0 1 -13 13h-28v18l-18 -18h-46a13 13 0 0 1 -13 -13v-36a13 13 0 0 1 13 -13z', AMB) + lines(200, 26, [82, 58], 14, '#7a4a00', 6)
        + person(74, 150, .92, 0, ['#efbd93', '#d49a70'], '#3d2a20', '#f3dfb4', '#d3b980', 1) + person(250, 142, .98, 1, ['#b9784e', '#99603b'], '#17100d', c.d, '#7c2e14', 0)
        + P('M0 204h320v40h-320z', c.d) + P('M20 204h280l20 10h-320z', '#f1b592') + R(136, 194, 46, 13, '#2b1a14', 4) + C(146, 200, 3, AMB) + P('M60 200h50l6 8h-62z', '#fff');
    },
    lang(c) {
      const tile = (x, y, w, f, s, t, tf, knob) => P(`M${x + 10} ${y + 10}h${w}v66h${-w}z`, c.d, 'opacity=".45"') + P(`M${x} ${y}h${w}v22${knob ? `a13 13 0 1 1 0 26` : ''}v${knob ? 18 : 44}h${-w}v-18a13 13 0 1 0 0 -26v-22z`, f) + R(x, y, w, 6, s) + T(x + w / 2 + (knob ? 4 : 6), y + 45, 31, tf, t, MID);
      return T(8, 128, 168, c.d, 'Aa', 'opacity=".42"') + P('M190 34h110v52h-110z', c.d, 'opacity=".4" transform="rotate(9 240 60)"') + `<g transform="rotate(9 240 60)">${R(184, 26, 104, 50, c.l, 0)}${T(236, 62, 29, c.d, 'do', MID)}${S('M206 66l60 -30', CORAL, 6)}</g>`
        + `<g transform="translate(8 134) rotate(-3)">${tile(136, 0, 158, AMB, '#ffdb8f', 'progress', '#3a2500')}${tile(6, 0, 126, '#fffaf0', '#fff', 'make', c.d, 1)}</g>`;
    }
  };
  const key = k => ID[k] || (PAL[k] ? k : 'listen');
  const skill = k => svg(320, 240, SKILL[key(k)](PAL[key(k)]), 'skill-art');

  /* ---------- the small signs, 32 by 32, in the colour of the text ---------- */
  const MARK = {
    listen: 'M5 19v-3a11 11 0 0 1 22 0v3" stroke-width="3.4"/><path fill="currentColor" stroke="none" d="M3.500 18.500a3 3 0 0 1 3 -3h2.500v11.500h-2.500a3 3 0 0 1 -3 -3zM28.500 18.500a3 3 0 0 0 -3 -3h-2.500v11.500h2.500a3 3 0 0 0 3 -3z',
    read: 'M16 9q-5 -4 -12 -3v18q7 -1 12 3q5 -4 12 -3v-18q-7 -1 -12 3zM16 9v18" stroke-width="2.800',
    write: 'M20.500 5.500l6 6l-14 14l-8 2l2 -8zM17 9l6 6" stroke-width="2.800',
    speak: 'M4 5h17v11h-9l-5 5v-5h-3z" stroke-width="2.800"/><path d="M25 11h3v11h-2.500v5l-5 -5h-6" stroke-width="2.800',
    lang: 'M3 25l6 -18l6 18M5.200 19h7.600M28 14v11M28 19.500a4.700 5.200 0 1 1 -9.400 0a4.700 5.200 0 1 1 9.400 0" stroke-width="2.900'
  };
  const mark = k => `<svg class="mark" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${MARK[key(k)]}"/></svg>`;

  /* ---------- one small drawing for each lesson, 200 by 130 ---------- */
  const sheet = (x, y, w, h) => R(x + 5, y + 6, w, h, 'rgba(0,0,0,.18)', 4) + R(x, y, w, h, '#fffaf0', 4);
  const chipT = (x, y, w, t, f, tf, s) => R(x, y, w, 26, f, 6) + T(x + w / 2, y + 19, s || 16, tf, t, MID);
  const tickAt = (x, y, c, k) => S(`M${x} ${y}l${5 * (k || 1)} ${6 * (k || 1)} ${10 * (k || 1)} ${-12 * (k || 1)}`, c, 4);
  const bub = (x, y, w, h, f, right) => P(`M${x + 8} ${y}h${w - 16}a8 8 0 0 1 8 8v${h - 16}a8 8 0 0 1 -8 8h${right ? -8 : -(w - 34)}l${right ? 0 : -10} 11v-11h${right ? -(w - 24) : -8}a8 8 0 0 1 -8 -8v${-(h - 16)}a8 8 0 0 1 8 -8z`, f);
  const clockAt = (x, y, r, c, seg) => C(x + 3, y + 4, r, 'rgba(0,0,0,.18)') + C(x, y, r, '#fffaf0') + (seg || '') + C(x, y, r, 'none', `stroke="${c}" stroke-width="5"`);
  const LESSON = {
    'l-1-1': c => [[2, 40], [1, 54], [3, 72], [1, 92]].map(([n, h], i) => R(18 + i * 43, 118 - h, 36, h, ['#fffaf0', '#f3e2bb', '#f3cf83', AMB][i], 5) + Array.from({ length: n }, (_, j) => C(36 + i * 43 + (j - (n - 1) / 2) * 10, 118 - h - 9, 4.500, c.p)).join('') + T(36 + i * 43, 112, 19, c.d, i + 1, MID)).join(''),
    'l-1-2': c => sheet(22, 52, 156, 60) + lines(34, 66, [40], 1, c.l, 7) + R(82, 60, 82, 20, c.p, 4, `stroke="${c.m}" stroke-width="2" stroke-dasharray="5 4"`) + T(123, 77, 18, c.m, '?', MID) + lines(34, 92, [66], 1, c.l, 7) + chipT(18, 14, 48, '9.30', c.p, c.d) + chipT(76, 8, 46, '£12', AMB, '#3a2500') + chipT(132, 16, 52, 'Smith', c.p, c.d, 15),
    'l-2-1': c => sheet(40, 10, 120, 110) + R(40, 10, 120, 18, c.l, 4) + [0, 1, 2].map(i => R(52, 42 + i * 25, 30, 6, c.l, 3) + R(90, 36 + i * 25, 58, 17, i === 1 ? AMB : '#fff', 3, `stroke="${c.m}" stroke-width="2"`)).join('') + T(119, 75, 14, '#3a2500', 'June', MID) + `<g transform="translate(152 84) rotate(-48)">${P('M0 0l14 -6v12z', '#f3dfb4')}${R(14, -6, 44, 12, CORAL, 3)}</g>`,
    'l-2-2': c => ['A', 'B', 'C'].map((t, i) => (i === 1 ? R(23, 53, 158, 32, 'rgba(0,0,0,.18)', 7) : '') + R(20, 12 + i * 37, 158, 31, i === 1 ? AMB : '#fffaf0', 7) + C(38, 27.500 + i * 37, 9, '#fff', `stroke="${c.m}" stroke-width="3"`) + T(62, 34 + i * 37, 18, c.d, t, MID) + R(78, 24 + i * 37, [70, 84, 56][i], 7, i === 1 ? '#7a4a00' : c.l, 3.5)).join('') + tickAt(31, 64, c.d),
    'l-2-3': c => S('M66 28C110 28 96 66 138 66M66 66C104 66 104 104 138 104M66 104C108 104 90 28 138 28', AMB, 5) + [0, 1, 2].map(i => C(44, 28 + i * 38, 17, '#fffaf0') + C(44, 24 + i * 38, 6, c.l) + P(`M34 ${39 + i * 38}a10 9 0 0 1 20 0z`, c.l) + R(138, 13 + i * 38, 32, 30, c.p, 6) + T(154, 35 + i * 38, 18, c.d, 'ABC'[i], MID)).join(''),
    'l-2-4': c => sheet(24, 12, 152, 106) + P('M24 74h64v-62h16v62h72v16h-60v28h-16v-28h-76z', c.p) + R(34, 24, 42, 36, c.l, 3) + R(118, 24, 44, 34, c.l, 3) + R(38, 98, 48, 14, c.l, 3) + R(124, 98, 40, 14, c.l, 3) + S('M110 116v-34h-18v-26', CORAL, 4, 'stroke-dasharray="2 8"') + P('M96 56q-15 -19 -15 -28a15 15 0 0 1 30 0q0 9 -15 28z', AMB) + C(96, 28, 5.500, '#7a4a00'),
    'l-3-1': c => bub(16, 14, 104, 40, c.p) + T(68, 40, 19, c.d, 'Tuesday', MID) + S('M28 36h80', CORAL, 5) + bub(74, 72, 112, 40, AMB, 1) + T(130, 98, 19, '#3a2500', 'Thursday', MID),
    'l-3-2': c => ['S', 'M', 'Y', 'T', 'H'].map((t, i) => R(17 + i * 34, 20, 30, 40, i === 2 ? AMB : '#fffaf0', 5) + T(32 + i * 34, 49, 24, i === 2 ? '#3a2500' : c.d, t, MID)).join('') + R(17, 76, 166, 36, c.p, 6) + T(100, 101, 20, c.d, '0 7 7 0 0', MID + ' letter-spacing="3"'),
    'r-1-1': c => [0, 1, 2].map(i => sheet(14 + i * 34, 34 - i * 10, 62, 78) + lines(22 + i * 34, 46 - i * 10, [44, 44, 30], 11, c.l, 5)).join('') + clockAt(152, 84, 32, c.d, P('M152 84V52a32 32 0 0 1 27.700 48z', AMB) + P('M152 84l27.700 16a32 32 0 0 1 -55.400 0z', c.l)) + S('M152 84V60M152 84l20 12', c.d, 4),
    'r-1-2': c => sheet(26, 8, 112, 114) + lines(38, 20, [88, 80, 88, 84, 88, 60, 86, 40], 12, c.p, 6) + R(38, 56, 40, 9, AMB, 3) + S('M40 24L118 40L42 70L112 92', CORAL, 4) + C(136, 74, 26, 'rgba(255,255,255,.75)') + C(136, 74, 26, 'none', `stroke="${c.d}" stroke-width="7"`) + T(136, 82, 22, c.d, '1956', MID + ' textLength="36" lengthAdjust="spacingAndGlyphs"') + S('M155 94l22 22', c.d, 10),
    'r-2-1': c => [['True', '#fffaf0', c.d, -5, 30], ['False', c.p, c.d, 4, 66], ['Not given', AMB, '#3a2500', -3, 102]].map(([t, f, tf, r, y], i) => `<g transform="rotate(${r} 100 ${y})">${R(33 + i * 4, y - 12, 134 - i * 8, 30, 'rgba(0,0,0,.18)', 7)}${R(30 + i * 4, y - 16, 134 - i * 8, 30, f, 7)}${T(100, y + 6, 18, tf, t, MID)}</g>`).join(''),
    'r-2-2': c => sheet(78, 10, 104, 112) + [0, 1, 2].map(i => R(88, 18 + i * 35, 60, 10, i === 1 ? AMB : c.p, 3) + lines(88, 33 + i * 35, [84, 74], 8, c.l, 4)).join('') + ['i', 'ii', 'iii'].map((t, i) => chipT(16, 16 + i * 35, 38, t, i === 1 ? AMB : '#fffaf0', c.d, 16)).join('') + S('M58 64h14l-6 -6M72 64l-6 6', AMB, 4),
    'r-2-3': c => sheet(84, 8, 98, 114) + ['A', 'B', 'C'].map((t, i) => C(98, 26 + i * 36, 9, i === 1 ? AMB : c.p) + T(98, 31 + i * 36, 13, c.d, t, MID) + lines(112, 18 + i * 36, [58, 60, 40], 8, i === 1 ? c.m : c.l, 4)).join('') + bub(12, 24, 58, 36, c.p) + lines(21, 34, [40, 28], 10, c.m, 5) + S('M48 76Q56 92 80 68', AMB, 5) + S('M70 66l11 1 -2 11', AMB, 5),
    'r-2-4': c => sheet(16, 8, 168, 50) + lines(28, 20, [144, 40, 120], 12, c.l, 5) + R(76, 30, 58, 10, AMB, 3) + S('M106 44C106 66 122 62 122 80', AMB, 5) + S('M114 73l8 9 9 -8', AMB, 5) + sheet(16, 86, 168, 34) + lines(28, 100, [50], 1, c.l, 6) + R(86, 93, 70, 20, AMB, 4) + R(162, 100, 12, 6, c.l, 3),
    'r-2-5': c => sheet(18, 10, 88, 110) + [0, 1, 2, 3].map(i => C(34, 27 + i * 25, 7, i === 2 ? c.m : '#fff', `stroke="${c.m}" stroke-width="3"`) + R(48, 23 + i * 25, [44, 36, 46, 30][i], 7, i === 2 ? AMB : c.l, 3.5)).join('') + bub(118, 26, 68, 40, AMB, 1) + T(152, 54, 24, '#3a2500', '1 2 3', MID) + lines(122, 88, [60, 40], 13, c.p, 6),
    'w-1-1': c => sheet(18, 8, 164, 114) + [24, 34, 30, 48, 62].map((h, i) => R(36 + i * 27, 100 - h, 18, h, i === 4 ? c.m : c.l)).join('') + R(28, 100, 144, 3, c.d) + S('M34 66C74 60 104 48 160 20', AMB, 7) + S('M146 19l15 1 -5 14', AMB, 7),
    'w-1-2': c => sheet(18, 8, 164, 114) + [32, 54, 76].map(y => R(34, y, 134, 1.500, '#e6d9c0')).join('') + S('M34 20v80h136', c.d, 4) + S('M38 88L68 78 98 60 128 44 160 26', c.m, 6) + S('M38 38L68 44 98 60 128 74 160 82', AMB, 6) + C(98, 60, 8, '#fffaf0', `stroke="${c.d}" stroke-width="4"`),
    'w-1-3': c => [[38, 38], [100, 38], [162, 38]].map(([x, y], i) => C(x + 3, y + 4, 23, 'rgba(0,0,0,.18)') + C(x, y, 23, i === 2 ? AMB : '#fffaf0') + T(x, y + 8, 23, c.d, i + 1, MID)).join('') + S('M65 38h7M127 38h7', c.p, 6) + sheet(16, 78, 74, 42) + sheet(110, 78, 74, 42) + R(24, 86, 18, 14, c.l) + S('M24 110h58', c.p, 5) + R(118, 86, 18, 14, c.l) + R(142, 84, 14, 18, AMB) + R(160, 90, 16, 12, c.m) + S('M118 110h58', c.p, 5) + S('M94 99h9', c.p, 6),
    'w-2-1': c => sheet(24, 8, 152, 114) + R(36, 20, 128, 38, c.p, 5) + R(36, 66, 128, 38, '#ffe6b0', 5) + lines(46, 30, [84, 60], 13, c.m, 6) + lines(46, 76, [78, 88], 13, AMD, 6) + tickAt(142, 39, c.d, 1.100) + tickAt(142, 85, c.d, 1.100),
    'w-2-2': c => S('M50 66L24 28M50 66L20 104M50 66h-32M54 66h40', c.p, 5) + C(50, 66, 20, AMB) + T(50, 73, 18, '#3a2500', 'Plan', MID + ' textLength="32" lengthAdjust="spacingAndGlyphs"') + [[24, 26], [16, 66], [22, 106]].map(([x, y]) => C(x, y, 10, '#fffaf0')).join('') + sheet(104, 8, 80, 114) + [0, 1, 2, 3].map(i => lines(114, 18 + i * 26, [60, 60, 36], 7, i === 1 || i === 2 ? c.m : c.l, 4)).join(''),
    'w-2-3': c => sheet(44, 6, 112, 118) + R(44, 6, 112, 32, AMB, 4) + R(44, 92, 112, 32, AMB, 4) + lines(56, 15, [86, 60], 10, '#7a4a00', 5) + lines(56, 48, [88, 84, 88, 50], 10, c.p, 5) + lines(56, 101, [86, 46], 10, '#7a4a00', 5),
    'w-3-1': c => [0, 1, 2].map(i => sheet(16 + i * 58, 24, 46, 82) + lines(23 + i * 58, 36, [32, 32, 24, 32, 20], 13, c.l, 5)).join('') + [68, 126].map(x => R(x - 18, 56, 28, 17, 'none', 8.500, `stroke="${AMB}" stroke-width="6"`) + R(x + 0, 56, 28, 17, 'none', 8.500, `stroke="${AMD}" stroke-width="6"`)).join(''),
    's-1-1': c => `<g transform="translate(46 62) scale(.6)">${person(0, 0, 1, 0, ['#efbd93', '#d49a70'], '#3d2a20', '#f3dfb4', '#d3b980', 1)}</g><g transform="translate(154 62) scale(.6)">${person(0, 0, 1, 1, ['#b9784e', '#99603b'], '#17100d', AMB, AMD, 0)}</g>` + R(10, 108, 180, 12, c.d, 4) + sheet(80, 40, 40, 54) + [0, 1, 2, 3].map(i => R(87, 48 + i * 11, 7, 7, i < 3 ? c.m : c.l, 2) + R(98, 49 + i * 11, 16, 5, c.l, 2)).join(''),
    's-1-2': c => bub(14, 8, 88, 32, '#fffaf0') + T(58, 30, 18, c.d, 'Do you…', MID) + bub(88, 48, 98, 32, AMB, 1) + T(137, 70, 18, '#3a2500', 'Yes, I…', MID) + bub(14, 88, 84, 28, '#fffaf0') + lines(26, 99, [56], 1, c.l, 7),
    's-1-3': c => `<g transform="rotate(-5 80 66)">${sheet(22, 14, 112, 100)}${R(34, 26, 74, 9, c.m, 4)}${[0, 1, 2, 3].map(i => C(38, 52 + i * 15, 3.500, AMB) + R(48, 49 + i * 15, [66, 54, 70, 44][i], 6, c.l, 3)).join('')}</g>` + clockAt(156, 80, 30, c.d, P('M156 80V50a30 30 0 1 1 -30 30z', AMB)) + S('M156 80V60', c.d, 5) + R(151, 40, 10, 9, c.d, 2),
    's-1-4': c => S('M52 50L100 84L148 42', c.p, 5) + bub(14, 14, 76, 42, '#fffaf0') + T(52, 43, 24, c.d, 'why?', MID) + bub(110, 10, 76, 42, AMB, 1) + T(148, 38, 22, '#3a2500', 'if…', MID) + bub(58, 74, 88, 42, c.p) + T(102, 101, 18, c.d, 'because', MID),
    's-1-5': c => R(12, 12, 176, 46, c.p, 8, 'opacity=".55"') + S('M22 35h14M52 35h6M74 28v14M88 35h20M126 30v10M142 35h6M162 35h16', c.d, 6) + R(12, 70, 176, 48, '#fffaf0', 8) + S('M22 94q13 -26 26 0t26 0 26 0 26 0 26 0 26 0', AMB, 7),
    'g-1-1': c => R(15, 36, 78, 62, 'rgba(0,0,0,.18)', 7) + P('M12 38a7 7 0 0 1 7 -7h66v18a12 12 0 1 1 0 25v18h-66a7 7 0 0 1 -7 -7z', '#fffaf0') + T(50, 69, 24, c.d, 'heavy', MID) + P('M106 31h75a7 7 0 0 1 7 7v47a7 7 0 0 1 -7 7h-75v-18a12 12 0 1 0 0 -25z', AMB) + T(152, 69, 24, '#3a2500', 'rain', MID),
    'g-1-2': c => [[40, 34], [100, 34], [160, 34], [40, 94], [100, 94], [160, 94]].map(([x, y], i) => R(x - 25, y - 25, 50, 50, i % 2 ? c.p : '#fffaf0', 9)).join('') + P('M30 46q-4 -24 22 -24q2 26 -22 24zM28 49l12 -14', c.m) + S('M100 20v28M88 48h24M90 26h20M90 26l-6 12h12zM110 26l-6 12h12z', c.m, 3) + C(160, 34, 13, 'none', `stroke="${c.m}" stroke-width="4"`) + S('M148 34h24M160 21q-10 13 0 26q10 -13 0 -26', c.m, 3) + P('M40 106l-14 -13a8 8 0 0 1 14 -9a8 8 0 0 1 14 9z', CORAL) + P('M84 88l16 -8 16 8 -16 8zM91 95v7q9 6 18 0v-7l-9 5z', c.m) + R(149, 82, 22, 24, c.m, 3) + lines(153, 87, [14, 14, 8], 6, '#fff', 2.500),
    'g-2-1': c => sheet(14, 14, 82, 34) + lines(24, 25, [62, 44], 9, c.l, 5) + sheet(104, 82, 82, 34) + lines(114, 93, [62, 36], 9, c.l, 5) + S('M56 52v13M146 66v12', AMB, 6) + R(38, 50, 126, 30, AMB, 8) + T(101, 71, 20, '#3a2500', 'although', MID),
    'g-2-2': c => sheet(14, 18, 172, 94) + T(28, 54, 21, c.d, 'He go') + S('M56 47h34', CORAL, 5) + T(100, 54, 21, '#1d7a4f', 'goes') + S('M28 70h142', '#e6d9c0', 2) + T(28, 96, 21, c.d, 'a advice') + S('M27 89h14', CORAL, 5) + tickAt(150, 90, '#1d7a4f', 1.200)
  };
  const lesson = (id, sk) => LESSON[id] ? svg(200, 130, LESSON[id](PAL[key(sk)]), 'lesson-art') : svg(320, 240, SKILL[key(sk)](PAL[key(sk)]), 'lesson-art');

  /* ---------- the covers of the practice tests, 480 by 220 ---------- */
  const stars = (list, c) => list.map(([x, y, r]) => C(x, y, r || 1.500, c || '#fff6e2')).join('');
  const pine = (x, y, h, f, g) => [0, 1, 2].map(i => P(`M${x} ${y - h + i * h * .24}l${h * (.14 + i * .05)} ${h * .34}h${-h * (.28 + i * .1)}z`, f) + P(`M${x} ${y - h + i * h * .24}l${h * (.14 + i * .05)} ${h * .34}h${-h * (.14 + i * .05)}z`, g)).join('') + R(x - h * .025, y - h * .1, h * .05, h * .1, g);
  const COVER = {
    // the shipping container, sleep, rewilding: a container ship under the moon, and a stag among the pines
    t1: () => { const cols = [CORAL, AMB, '#2f9a8c', '#e9d5a3', '#2360a5', CORAL, '#2f9a8c'];
      let box = ''; [[0, 4], [1, 4], [2, 3], [3, 4], [4, 2], [5, 3]].forEach(([i, n]) => { for (let j = 0; j < n; j++) { const f = cols[(i * 2 + j * 3) % 7], x = 74 + i * 35, y = 134 - j * 18; box += R(x, y, 33, 17, f) + R(x, y, 33, 3.500, '#fff', 0, 'opacity=".35"') + S(`M${x + 8} ${y + 5}v9M${x + 16.500} ${y + 5}v9M${x + 25} ${y + 5}v9`, 'rgba(6,30,40,.28)', 2) + R(x + 29, y, 4, 17, 'rgba(6,30,40,.25)'); } });
      return R(0, 0, 480, 220, '#102f52') + R(0, 110, 480, 60, '#1b4a70') + P('M0 132q90 -26 180 -8t170 -10 130 8v50h-480z', '#173f5e') + C(356, 54, 31, '#fff1cd') + C(368, 46, 28, '#102f52') + stars([[40, 30], [96, 22, 2], [150, 44], [214, 20], [268, 38, 2], [300, 80], [430, 28, 2], [452, 76], [20, 84]])
        + R(0, 166, 480, 60, '#0c5a5f') + box + R(292, 86, 34, 66, '#fff6e2') + R(292, 86, 9, 66, '#fff') + R(288, 80, 42, 9, '#e9d5a3') + [0, 1, 2].map(i => R(304, 95 + i * 14, 17, 6, '#24506b')).join('') + R(306, 60, 12, 20, CORAL) + P('M34 151h312l-22 38h-262z', '#7f2d1d') + P('M34 151h312l-5 9h-300z', '#d1553a') + [[20, 194, 90], [150, 202, 120], [300, 194, 60]].map(a => R(a[0], a[1], a[2], 3, '#58aaa6', 1.500)).join('')
        + P('M318 222q14 -34 62 -40t110 -14v54z', '#0b3b35') + pine(452, 180, 96, '#2a7a63', '#1a5748') + pine(424, 186, 66, '#23705a', '#164c40')
        + `<g transform="translate(384 184)" fill="#f3dfb4">${P('M-20 0l2 -20q-6 -9 0 -14q14 -5 26 -2l8 -16 11 1 4 5 -9 5 -5 14q-1 7 -5 9l1 18h-4l-3 -17h-13l-5 17z', '#f3dfb4')}${S('M12 -52q-10 -5 -9 -16M4 -60l-7 -4M15 -52q2 -10 10 -14M20 -61l8 1', '#f3dfb4', 2.600)}</g>`; },
    // the honeybee's dance, city lighting, language: a bee's figure of eight round a street lamp
    t2: () => { const win = (x, y) => R(x, y, 9, 13, (x * 7 + y) % 3 ? '#ffcf6b' : '#3b2a57', 1);
      let town = ''; [[0, 70, 100], [66, 56, 130], [118, 64, 92], [300, 58, 118], [354, 70, 146], [420, 62, 104]].forEach(([x, w, h], i) => { town += R(x, 220 - h, w, h, i % 2 ? '#4a2f63' : '#3a2452') + (i % 2 ? P(`M${x - 4} ${220 - h}l${w / 2 + 4} -24 ${w / 2 + 4} 24z`, '#5f3f7a') : R(x - 3, 216 - h, w + 6, 6, '#5f3f7a')); for (let r = 0; r < Math.floor(h / 26); r++) for (let k = 0; k < 3; k++) town += win(x + 9 + k * (w - 27) / 2, 232 - h + r * 25); });
      return R(0, 0, 480, 220, '#6b2f57') + R(0, 0, 480, 70, '#4d2452') + R(0, 118, 480, 60, '#c4583f') + R(0, 152, 480, 68, '#f0934a') + C(240, 158, 44, '#ffcf6b') + town + R(0, 206, 480, 14, '#1f1430')
        + P('M238 62l-46 146h96z', '#ffe9b0', 'opacity=".3"') + R(236, 66, 8, 142, '#160d24') + R(228, 200, 24, 10, '#160d24', 3) + P('M222 62h36l-6 -26h-24z', '#ffe08c') + P('M217 64h46v6h-46zM222 37h36l-18 -15z', '#160d24')
        + S('M240 104C190 40 96 62 122 112S214 150 240 104S356 48 370 98S290 168 240 104', '#ffe9b0', 3.500, 'stroke-dasharray="1 10"')
        + `<g transform="translate(118 84) rotate(-18)">${P('M2 -12q-22 -34 -36 -20q-8 13 30 24zM10 -12q2 -38 20 -32q14 9 -14 34z', '#eef8f4', 'opacity=".92"')}${`<ellipse cx="0" cy="0" rx="30" ry="17" fill="${AMB}"/>`}${P('M-12 -15.500q5 15 0 31q-7 -1 -11 -4q4 -12 0 -23.500zM6 -16.700q6 16 0 33.300l-10 .4q5 -16 0 -34z', '#2b1a14')}${C(30, -2, 11, '#2b1a14')}${S('M35 -11q6 -9 13 -8M31 -13q1 -10 7 -13', '#2b1a14', 2.500)}${P('M-30 -3l-9 3 9 4z', '#2b1a14')}</g>`; },
    // the bicycle, dark skies, the commons: a high-wheeler under the stars, sheep on the shared hill
    t3: () => { const wheel = (x, y, r, n) => C(x, y, r, 'none', `stroke="#fff6e2" stroke-width="5"`) + Array.from({ length: n }, (_, i) => { const a = i * Math.PI * 2 / n; return `M${x} ${y}l${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).reduce((s, d) => s + d, '<path fill="none" stroke="#cfe0ee" stroke-width="1.300" d="') + '"/>' + C(x, y, 5, AMB);
      const sheep = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${S('M-9 8v11M9 8v11', '#0b2a2c', 4)}${C(-10, 0, 10, '#f3ead2')}${C(2, -4, 12, '#fffaf0')}${C(12, 2, 9, '#e5d8b8')}${C(0, 5, 10, '#f3ead2')}${`<ellipse cx="21" cy="-6" rx="6.500" ry="8" fill="#0b2a2c"/>`}</g>`;
      return R(0, 0, 480, 220, '#0c2140') + P('M60 -20L230 -20L480 190V230H380Z', '#1d3a66', 'opacity=".75"') + P('M140 -20L200 -20L480 210V230H440Z', '#325a8c', 'opacity=".5"')
        + stars([[30, 40, 2], [64, 88], [92, 26], [118, 120, 2], [150, 22], [176, 66, 2.500], [204, 40], [236, 90], [258, 24, 2], [286, 58], [310, 98, 2], [338, 30], [356, 76, 2.500], [390, 46], [414, 104], [436, 22, 2], [456, 66], [330, 130], [20, 130], [270, 126]])
        + P('M0 170q110 -44 240 -26t240 -20v96h-480z', '#14574c') + P('M0 192q150 -34 290 -14t190 -18v60h-480z', '#1f7a63') + S('M300 178v-22M330 176v-22M360 173v-22M390 169v-22M420 165v-22M450 161v-22M290 166L470 147M290 174L470 155', '#0d3c36', 3.500)
        + wheel(150, 126, 60, 20) + wheel(240, 168, 20, 10) + S('M150 126L166 50q40 6 60 60l14 58M166 50l-26 -6q-10 0 -12 8', CORAL, 6) + P('M170 42q22 -8 40 2l-4 9q-20 -4 -34 -1z', '#7a4a22') + S('M150 126l-13 14', '#fff6e2', 5) + sheep(352, 188, 1) + sheep(414, 180, .8) + sheep(58, 196, .8); },
    // the fever tree, tree rings, repair with gold: a cut trunk, a leafy branch and a mended bowl
    t4: () => { const leaf = (x, y, a, k, f, g) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${P('M0 0q20 -22 58 0q-38 22 -58 0z', f)}${P('M0 0q20 22 58 0z', g)}${S('M3 0h48', '#d6ecc0', 1.600)}</g>`;
      return R(0, 0, 480, 220, '#c9572f') + P('M0 0h480v90q-240 60 -480 0z', '#d96b3b') + R(0, 168, 480, 52, '#6d2412') + R(0, 168, 480, 6, '#8d331b')
        + `<ellipse cx="138" cy="192" rx="112" ry="14" fill="#3f1208" opacity=".55"/>` + C(130, 104, 88, '#4c1f10') + C(126, 100, 83, '#e2ab66') + [[72, 5, '#c07f3d'], [62, 3, '#c98a47'], [53, 6, '#b06f31'], [42, 3, '#c98a47'], [34, 5, '#c07f3d'], [23, 3, '#b06f31'], [13, 5, '#c07f3d']].map(([r, w, f], i) => `<ellipse cx="${126 + i * 1.800}" cy="${100 + i}" rx="${r}" ry="${r * .96}" fill="none" stroke="${f}" stroke-width="${w}"/>`).join('') + C(139, 107, 5, '#8a4f1e') + S('M139 107L200 46', '#8a4f1e', 3) + P('M126 17a83 83 0 0 0 -83 83a86 86 0 0 1 83 -76z', '#f7cf92')
        + S('M480 26Q392 14 270 52', '#4c2a12', 7) + leaf(300, 42, 118, .95, '#4f9a5b', '#2f6e45') + leaf(330, 32, -118, .7, '#6db36c', '#3f8451') + leaf(360, 28, 72, 1.050, '#5da866', '#34774a') + leaf(402, 22, 100, .95, '#4f9a5b', '#2f6e45') + leaf(440, 22, 60, 1, '#6db36c', '#3f8451') + leaf(272, 52, 168, .8, '#6db36c', '#3f8451') + [[318, 46], [326, 54], [312, 56]].map(a => C(a[0], a[1], 5, '#ffd3c2')).join('')
        + `<ellipse cx="362" cy="192" rx="82" ry="11" fill="#3f1208" opacity=".55"/>` + P('M282 104h156q-2 62 -46 78v8h-64v-8q-44 -16 -46 -78z', '#176b66') + P('M282 104h30q2 50 34 78h-18q-44 -16 -46 -78z', '#3fa598') + `<ellipse cx="360" cy="104" rx="78" ry="14" fill="#0c4541"/><ellipse cx="360" cy="104" rx="78" ry="14" fill="none" stroke="#7fcdbb" stroke-width="4"/>`
        + S('M326 116l12 20 -8 18 20 30M338 136l30 6 16 -18 26 8M368 142l6 24 -10 18', AMB, 5); },
    // the ocean cable, the sense of smell, working from home: a cable from ship to desk, along the sea bed
    t5: () => R(0, 0, 480, 220, '#f2c878') + R(0, 0, 480, 40, '#f6d998') + C(92, 58, 26, '#fff3d2') + P('M250 34q26 -10 60 -5q30 4 38 10q-50 6 -98 -5zM20 30q20 -7 46 -4t28 8q-36 5 -74 -4z', '#fff3d2') + R(0, 92, 480, 130, '#13807a') + P('M0 124q60 -8 120 0t120 0 120 0 120 0v96h-480z', '#0d6763') + P('M0 160q80 -10 160 2t170 -6 150 2v62h-480z', '#0a4d4c')
        + P('M0 204q60 -18 130 -8t120 -4 130 -20h100v50h-480z', '#c79a5b') + P('M0 212q80 -14 170 -4t130 -10v24h-300z', '#a67c42') + S('M60 206q-8 -14 0 -24M60 194q8 -6 6 -14M250 200q-6 -12 2 -22', '#ef6a45', 4)
        + S('M196 88C214 150 128 190 190 198S300 206 330 178S352 142 372 120', '#3a2500', 8) + S('M196 88C214 150 128 190 190 198S300 206 330 178S352 142 372 120', AMB, 5)
        + P('M58 76h146l-14 26h-116z', '#8d2f1b') + P('M58 76h146l-3 7h-140z', CORAL) + R(84, 58, 60, 18, '#fff6e2') + R(84, 58, 60, 5, '#fff') + R(98, 34, 11, 24, '#3a2500') + R(98, 40, 11, 5, AMB) + S('M160 76V26M72 76V36M160 28L72 38M160 28L204 72', '#3a2500', 2.600) + C(196, 78, 10, 'none', 'stroke="#3a2500" stroke-width="5"') + [0, 1, 2].map(i => C(92 + i * 20, 69, 3.500, '#13807a')).join('') + P('M104 30q-4 -12 10 -16q18 -4 26 -12q-4 18 -20 22q-8 2 -8 8z', '#fff6e2', 'opacity=".8"')
        + P('M322 222q6 -20 16 -50q14 -46 44 -52h110v102z', '#b98a4c') + P('M382 120q-30 6 -44 52q26 -34 52 -36h100v-16z', '#7aa65a') + R(368, 112, 104, 9, '#7a4a22', 2) + R(376, 120, 7, 34, '#5a3416') + R(456, 120, 7, 34, '#5a3416') + R(392, 68, 58, 40, '#123c44', 4) + R(396, 72, 50, 31, '#dff5ee', 2) + C(412, 83, 6, '#d49a70') + P('M401 100a11 11 0 0 1 22 0z', CORAL) + C(433, 83, 6, '#8a5534') + P('M424 100a10 10 0 0 1 20 0z', '#2360a5') + P('M384 108h74l5 5h-84z', '#e8efe9')
        + P('M452 97h22l-4 15h-14z', CORAL) + S('M463 97q3 -14 -1 -28', '#3f8451', 3) + [0, 72, 144, 216, 288].map(a => `<ellipse cx="462" cy="56" rx="5.500" ry="9" fill="#d65f8c" transform="rotate(${a} 462 65)"/>`).join('') + C(462, 65, 5, AMB) + S('M448 48q-8 -8 0 -16t0 -16M466 42q-6 -8 0 -15', '#fff6e2', 3, 'opacity=".85"')
  };
  const cover = id => COVER[id] ? svg(480, 220, COVER[id](), 'cover-art', 'xMidYMid slice') : room();

  const TOPIC = { 'listening-t1': 'l-1-1', 'listening-t2': 'l-2-3', 'listening-t3': 'l-3-1', 'reading-t1': 'r-1-2', 'reading-t2': 'r-2-1', 'writing-t1': 'w-1-1', 'writing-t2': 'w-2-2', 'writing-t3': 'w-3-1', 'speaking-t1': 's-1-1', 'language-t1': 'g-1-1', 'language-t2': 'g-2-2' };
  const topic = (hash, sk) => lesson(TOPIC[hash], sk);

  /* ---------- the tools: their cards and the tops of their pages (the Test Room is room()) ---------- */
  const card = (x, y, a, f, more) => `<g transform="translate(${x} ${y}) rotate(${a})">${R(-46, -58, 98, 126, 'rgba(18,56,74,.16)', 12)}${R(-52, -64, 98, 126, f, 12)}${more || ''}</g>`;
  const TOOL = {
    glossary: ['4 6 232 172', () => shade(120, 166, 104, 9) + P('M34 30q46 -14 84 10v122q-38 -22 -84 -8z', '#fffaf0') + P('M206 30q-46 -14 -84 10v122q38 -22 84 -8z', '#f1e4c6') + P('M34 30v124q46 -14 86 9q40 -23 86 -9V30h10v134q-54 -8 -92 6h-8q-38 -14 -92 -6V30z', '#0f5e57')
      + T(52, 78, 40, '#0f766e', 'Aa') + lines(52, 96, [50, 44, 50, 30], 13, '#9fd3c8', 5) + [['A', CORAL], ['K', AMB], ['S', '#45b7a8']].map(([t, f], i) => R(204, 40 + i * 34, 26, 28, f, 5) + T(217, 60 + i * 34, 17, '#fff', t, MID)).join('') + lines(138, 52, [50, 40], 13, '#d2bf95', 5) + R(138, 80, 52, 14, AMB, 4) + lines(138, 104, [48, 52, 34], 13, '#d2bf95', 5)],
    cards: ['10 8 260 172', () => shade(140, 170, 110, 8) + card(84, 96, -14, '#77abe2', lines(-34, -36, [56, 40], 14, '#fff', 6)) + card(136, 90, -1, '#cf92cc', lines(-34, -36, [56, 40], 14, '#fff', 6)) + card(192, 94, 11, '#fffaf0', T(-3, -14, 25, '#0f5e57', 'skim', MID) + R(-36, 0, 66, 3, '#d9ecE7') + lines(-34, 14, [62, 50, 34], 13, '#9fd3c8', 6))],
    study: ['8 4 244 184', () => shade(128, 178, 100, 9) + R(46, 24, 134, 152, '#0f5e57', 12) + R(54, 34, 118, 134, '#fffaf0', 6) + R(88, 12, 50, 24, '#d9c391', 7) + C(113, 20, 5, '#fffaf0')
      + [['#0f766e', 72], ['#2360a5', 58], ['#8a3f8a', 40], ['#b34a24', 64]].map(([f, w], i) => R(66, 56 + i * 27, 12, 12, f, 4) + R(86, 58 + i * 27, 76, 8, '#e6ece9', 4) + R(86, 58 + i * 27, w, 8, f, 4)).join('') + C(200, 128, 40, 'rgba(18,56,74,.16)') + C(196, 124, 40, AMB) + S('M178 125l12 13 25 -28', '#3a2500', 9)],
    about: ['1022 24 282 274', () => university]
  };
  const tool = k => TOOL[k] ? `<svg class="art tool-art" viewBox="${TOOL[k][0]}" aria-hidden="true" focusable="false" data-fz-no="1">${TOOL[k][1]()}</svg>` : room();

  /* ---------- a wide scene for the top of a page, 1200 by 320: the skill's own place at night, the drawing large on the right.
     Words lie over its left half, so nothing that matters is drawn there. n moves the place a little, so no two pages match ---------- */
  const moon = (x, y, r, c) => C(x, y, r * 1.5, c, 'opacity=".12"') + C(x, y, r, c) + C(x - r * .3, y - r * .2, r * .16, '#000', 'opacity=".06"') + C(x + r * .25, y + r * .3, r * .22, '#000', 'opacity=".06"');
  const dim = (c, o) => { const id = 'dm' + (++uid); return `<defs><linearGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="0"/><stop offset=".4" stop-color="${c}" stop-opacity="${o}"/></linearGradient></defs>` + R(620, 0, 580, 320, `url(#${id})`); };
  const PLACE = {
    // a harbour at night, sound going out over the water
    listen: (c, n) => { const x = 610 + n * 34; return R(0, 0, 1200, 320, '#06393a') + R(0, 0, 1200, 90, '#052f32') + moon(x, 74, 38, '#ffe6a6') + stars([[520, 30, 2], [700, 26], [742, 90, 2], [820, 22], [1010, 30, 2], [1100, 20], [1170, 64, 2], [560, 120]])
      + P('M380 214q140 -54 280 -28t260 -20 280 10v60H380z', '#0d5a55') + P('M380 226q180 -30 360 -12t460 -16v40H380z', '#0a4a47') + R(0, 226, 1200, 100, '#0b6660') + R(0, 262, 1200, 60, '#095651')
      + [[x - 34, 234, 70], [x - 22, 244, 48], [x - 28, 254, 58]].map(a => R(a[0], a[1], a[2], 4, '#ffe0a0', 2, 'opacity=".75"')).join('') + [[470, 252, 60], [760, 246, 50], [900, 292, 90], [560, 290, 80], [1100, 250, 70]].map(a => R(a[0], a[1], a[2], 3, '#4bb3a5', 1.500, 'opacity=".7"')).join('')
      + `<g transform="translate(${680 + n * 12} 236) scale(.72)">${ferry.replace('translate(436 452)', 'translate(0 0)')}</g>` + [110, 150, 190].map((r, i) => C(1015, 150, r, 'none', `stroke="#2f9a8c" stroke-width="5" opacity="${.5 - i * .13}"`)).join(''); },
    // the shelves of a library
    read: (c, n) => { let s = R(0, 0, 1200, 320, '#0b2348'); const cs = ['#1b4a85', '#2c68ad', '#16396b', '#4c8ccf', '#223f74', '#d99a34', '#1f5a9c', '#b9543a']; [[96], [204], [312]].forEach(([y], r) => { let x = 400, i = r * 5 + n * 3; while (x < 1200) { const w = 15 + (i * 7) % 13, h = 58 + (i * 11) % 27; if ((i * 5 + r) % 17 === 3) { s += `<g transform="rotate(-13 ${x + w} ${y})">${R(x + 6, y - h, w, h, cs[i % 8], 2)}</g>`; x += w + 24; } else { s += R(x, y - h, w, h, cs[(i * 3 + r) % 8], 2) + R(x + 3, y - h + 9, w - 6, 4, '#ffe9bd', 1, 'opacity=".55"') + R(x + 3, y - 15, w - 6, 3, '#ffe9bd', 1, 'opacity=".4"'); x += w + 2; } i++; } s += R(380, y, 840, 11, '#8a5a2c') + R(380, y, 840, 3, '#c98d4c'); });
      return s + dim('#0b2348', .5); },
    // a desk under a tall window, the city outside
    write: (c, n) => { const x = 560 + n * 26; const win = `M${x} 262V116a92 92 0 0 1 184 0V262z`; let t = ''; [[0, 36, 74], [40, 30, 110], [74, 42, 58], [120, 28, 96], [152, 34, 66]].forEach(([a, w, h], i) => { t += R(x + a, 262 - h, w, h, i % 2 ? '#4a1f55' : '#5b2a66'); for (let k = 0; k < 6; k++) t += (k + i) % 3 ? R(x + a + 6 + (k % 2) * 13, 262 - h + 10 + (k >> 1) * 18, 7, 9, '#ffcf6b') : ''; });
      return R(0, 0, 1200, 320, '#3a1244') + R(0, 262, 1200, 60, '#6d3a1e') + R(0, 262, 1200, 6, '#a86a38') + P(`M${x - 14} 262V116a106 106 0 0 1 212 0V262z`, '#290a31') + P(win, '#8b3f7c') + P(`M${x} 262V190h184v72z`, '#c7607a') + moon(x + 64, 96, 30, '#ffe6a6') + t + S(`M${x + 92} 24V262M${x} 160h184`, '#290a31', 6)
        + `<g transform="translate(${x - 64} 262)">${R(-17, -40, 34, 40, '#2360a5', 4)}${R(-17, -40, 34, 8, '#77abe2', 3)}${S('M-8 -40L-14 -84M2 -40V-92M10 -40L18 -80', '#ffb52e', 6)}</g>` + R(790, 252, 60, 10, '#ef6a45', 2) + R(796, 242, 52, 10, '#ffb52e', 2); },
    // a warm room at dusk, lamps over the table
    speak: (c, n) => { let s = R(0, 0, 1200, 320, '#5a1c0c') + R(0, 250, 1200, 70, '#3c1006'); for (let i = 0; i < 5; i++) { const x = 440 + i * 158 + n * 14; s += P(`M${x} 250V108a58 58 0 0 1 116 0V250z`, '#3c1006') + P(`M${x + 8} 250V110a50 50 0 0 1 100 0V250z`, '#e2743a') + R(x + 8, 196, 100, 54, '#f6b061') + [0, 1, 2, 3].map(k => R(x + 10 + k * 25, 250 - [40, 66, 30, 52][(k + i) % 4], 22, [40, 66, 30, 52][(k + i) % 4], '#8c3414')).join('') + S(`M${x + 58} 60V250M${x + 8} 150h100`, '#3c1006', 4); if (i % 2 === 0) s += S(`M${x + 137} 0V36`, '#2a0a04', 4) + P(`M${x + 115} 60q4 -26 22 -26t22 26z`, '#ffb52e') + C(x + 137, 62, 7, '#fff3cf'); }
      return s + dim('#4a1509', .62); },
    // hills made of letters
    lang: (c, n) => R(0, 0, 1200, 320, '#3b2b05') + moon(600 + n * 40, 74, 36, '#ffe6a6') + [['A', 430, 250, 190, '#5d460c', -8], ['g', 560, 236, 210, '#6f5410', 6], ['&amp;', 690, 270, 200, '#5d460c', -4], ['b', 830, 210, 230, '#6f5410', 8], ['?', 960, 270, 230, '#5d460c', -10], ['M', 1040, 240, 220, '#6f5410', 5]].map(([t, x, y, s, f, a]) => `<g transform="rotate(${a} ${x} ${y})">${T(x, y, s, f, t)}</g>`).join('') + P('M0 270q300 -46 620 -20t580 -26v110H0z', '#8a6a18') + P('M0 296q340 -34 640 -14t560 -12v60H0z', '#a8842a')
  };
  function scene(sk, id, n) {
    const k = key(sk), c = PAL[k], big = !LESSON[id];
    return svg(1200, 320, PLACE[k](c, n || 0) + (big ? `<svg x="800" y="8" width="390" height="304" viewBox="0 0 320 240">${SKILL[k](c)}</svg>` : `<svg x="756" y="14" width="430" height="290" viewBox="0 0 200 130">${LESSON[id](c)}</svg>`), 'scene-art', 'xMaxYMid slice');
  }
  // the scene of a page that belongs to no skill: the harbour, with its own drawing
  const toolScene = k => svg(1200, 320, PLACE.listen(PAL.listen, 3).replace(/<circle[^>]*stroke="#2f9a8c"[^>]*>/g, '') + `<svg x="800" y="16" width="380" height="288" viewBox="${TOOL[k][0]}">${TOOL[k][1]()}</svg>`, 'scene-art', 'xMaxYMid slice');

  root.IELTSArt = { climb, moveTo, room, skill, mark, lesson, topic, cover, tool, scene, toolScene, key, TOPIC };
})(window);
