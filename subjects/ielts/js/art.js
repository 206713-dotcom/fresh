/* Fresh IELTS: the drawings, shared by the lessons (subjects/ielts) and the Test Room (subjects/ielts-test). All inline SVG, original,
   each cut to the object so it sits in the picture slots of ../format.css (class "qa").
     IELTSArt.climb({ band, plain })  the band scale: nine steps up to a university, with a student standing on a band
     IELTSArt.moveTo(svg, band)       walks the student to another band
     IELTSArt.skill(id)               the big drawing of listen, read, write, speak or lang (also takes L, R, W, S)
     IELTSArt.mark(id)                its small sign
     IELTSArt.lesson(lessonId, skill) a small drawing for each lesson; a topic uses one of its lessons' (TOPIC)
     IELTSArt.cover(testId)           a practice test, drawn from its three passages
     IELTSArt.tool(name)              room, glossary, cards, study (your results) and about
   Light comes from the upper left. Colours: PAL below, the same five hues as --listen to --lang. */
(function (root) {
  'use strict';
  // d dark, m the hue, l light, p pale
  const PAL = {
    listen: { d: '#063f3b', m: '#0f766e', l: '#45b7a8', p: '#b3e0d5' }, read: { d: '#0e2d5a', m: '#2360a5', l: '#77abe2', p: '#bfd8f3' },
    write: { d: '#43164a', m: '#8a3f8a', l: '#cf92cc', p: '#e9cbe6' }, speak: { d: '#5a1e0c', m: '#b34a24', l: '#f0a07a', p: '#f7c8b1' },
    lang: { d: '#453203', m: '#85620f', l: '#dcb648', p: '#f0dc9f' }
  };
  const ID = { L: 'listen', R: 'read', W: 'write', S: 'speak' }, AMB = '#ffb52e', AMD = '#e08f12', CREAM = '#fff6e2', CORAL = '#ef6a45';
  const F = 'font-family="Jost, system-ui, sans-serif"';
  const svg = (box, body, cls) => `<svg class="qa ${cls || ''}" viewBox="${box}" aria-hidden="true" focusable="false" data-fz-no="1">${body}</svg>`;
  const shade = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#12384a" opacity=".13"/>`;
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
      const x = SX + DX * (k - 1), y = treadY(k), w = k === 9 ? DX + 30 : DX;
      s += `<g class="step${k <= Math.floor(band) ? ' on' : ''}" data-step="${k}">` + P(`M${x} ${y}l-30 -17v${DY}l30 17z`, '#12655c')   // the riser, in shade
        + P(`M${x} ${y}h${w}l-30 -17h${-w}z`, '#fbe9c2') + R(x, y, w, 652 - y, '#2f9a8c', 0, 'class="face"') + R(x, y, w, 5, '#12655c', 0, 'opacity=".45"')
        + T(x + DX / 2, y + 38, 28, '#fff', k, MID + ' class="num"') + '</g>';
    }
    return s;
  }
  const student = `<g class="student">${P('M-30 1q32 -9 62 0q-30 7 -62 0z', '#06302e', 'opacity=".28"')}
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
    let s = P('M1010 296h270a16 16 0 0 1 16 16v340h-286z', '#7cc4b7') + P('M1010 296q60 -12 270 -9q14 4 16 22h-286z', '#3a9a82');
    for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) s += P(`M${1074 + i * 54} ${410 + r * 110}v-30a16 16 0 0 1 32 0v30z`, '#23786d') + P(`M${1074 + i * 54} ${410 + r * 110}v-30a16 16 0 0 1 16 -16v4a12 12 0 0 0 -12 12v30z`, '#fbe9c2');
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
  function climb(o) {
    const b = (o && o.band) || 6.5;
    return `<svg class="qa climb" viewBox="456 24 850 632" data-fz-no="1" aria-hidden="true" focusable="false">${shade(880, 650, 420, 8)}${university}${stairs(b)}
      <g class="walker" style="transform:${place(b)}"><g transform="scale(1.5)">${student}${o && o.plain ? '' : `<g class="pin">${P('M-31 -139a9 9 0 0 1 9 -9h47a9 9 0 0 1 9 9v22a9 9 0 0 1 -9 9h-15l-8 9 -8 -9h-16a9 9 0 0 1 -9 -9z', AMB)}<text class="pin-t" x="2" y="-119" font-size="26" font-weight="600" ${F} fill="#3a2500" text-anchor="middle">${fmt(b)}</text></g>`}</g></g></svg>`;
  }
  function moveTo(el, b) {
    if (!el || typeof b !== 'number') return;
    const w = el.querySelector('.walker'), t = el.querySelector('.pin-t');
    if (w) w.style.transform = place(b); if (t) t.textContent = fmt(b);
    el.querySelectorAll('.step').forEach(s => s.classList.toggle('on', +s.dataset.step <= Math.floor(b)));
  }

  /* ---------- a desk in the exam room ---------- */
  function desk(x, y, k, scr) {
    const M = { text: lines(-46, -112, [92, 86, 90, 60], 11, '#5d9c92', 5) + R(-46, -90, 62, 5, AMB, 2.5) + lines(-46, -66, [88, 74], 11, '#5d9c92', 5), chart: [22, 36, 30, 50].map((h, i) => R(-42 + i * 24, -58 - h, 16, h, i === 3 ? AMB : '#3c9486')).join('') + R(-46, -57, 96, 3, '#0f5e57'), wave: [14, 30, 46, 24, 52, 34, 18, 40, 22].map((h, i) => R(-44 + i * 10.4, -86 - h / 2, 5, h, i < 4 ? AMB : '#3c9486', 2.5)).join('') }[scr];
    return `<g transform="translate(${x} ${y}) scale(${k})">${P('M-150 96h300l18 14h-336z', '#12384a', 'opacity=".13"')}
      ${R(-134, 4, 12, 100, '#073431')}${R(122, 4, 12, 100, '#073431')}${R(-122, 10, 244, 46, '#0b4541')}
      ${P('M-126 -26h252l26 26h-304z', '#e9d1a0')}${P('M-126 -26h252l5 5h-262z', '#fff1cf')}${R(-152, 0, 304, 9, '#b8965a')}
      ${R(-9, -48, 18, 26, '#0a3b38')}${R(-34, -26, 68, 7, '#0a3b38', 3)}${R(-64, -132, 128, 88, '#0a3b38', 7)}${R(-56, -125, 112, 73, '#f4fbf8', 3)}${M}
      ${S('M88 -22a20 20 0 0 1 40 0', '#0a3b38', 6)}${R(82, -24, 11, 18, CORAL, 5)}${R(123, -24, 11, 18, CORAL, 5)}${P('M-116 -18h44l5 10h-54z', '#fff')}${S('M-108 -13h26', '#9bbcb5', 2)}</g>`;
  }
  /* ---------- the five skills, 320 by 240 ---------- */
  const WAVE = [18, 34, 58, 26, 72, 44, 96, 60, 120, 76, 104, 48, 84, 40, 64, 28, 50, 22, 32, 14];
  const person = (x, y, k, flip, skin, hair, top, topD, long) => `<g transform="translate(${x} ${y}) scale(${flip ? -k : k} ${k})">${P('M-46 92q-6 -58 22 -70q22 -9 44 2q26 13 26 68z', top)}${P('M-46 92q-6 -58 22 -70l10 -3q-20 30 -14 73z', topD)}${P('M-10 4h22v24q-12 9 -22 0z', skin[1])}
    ${long ? P('M-28 -20q-4 -38 28 -40q22 -1 27 20l-10 6 -22 60q-22 0 -23 -46z', hair) : ''}${P('M-20 -22q0 -26 24 -26q20 0 21 22l5 11 -5 3q0 20 -15 20q-30 0 -30 -30z', skin[0])}${P(long ? 'M-24 -18q-4 -36 26 -38q24 -1 25 20q-18 0 -26 -8q-6 20 -16 30z' : 'M-24 -16q-6 -40 26 -41q24 0 24 21q-14 2 -26 -4q-2 14 -10 16l-3 12z', hair)}${C(17, -18, 2.4, '#2b1a14')}${S('M18 -5q-4 4 -9 2', '#a8553b', 2.6)}</g>`;
  const SKILL = {
    listen(c) {
      return WAVE.map((h, i) => R(6 + i * 15.8, 128 - h / 2, 7, h, i > 6 && i < 13 ? AMB : c.l, 3.5, i > 6 && i < 13 ? '' : 'opacity=".55"')).join('')
        + shade(160, 214, 104, 10) + S('M82 140v-14a78 80 0 0 1 156 0v14', c.d, 30) + S('M82 140v-14a78 80 0 0 1 156 0v14', CREAM, 20) + S('M85 120a78 78 0 0 1 60 -68', '#fff', 6) + S('M100 118a61 64 0 0 1 120 0', '#d9c8a4', 7)
        + R(48, 122, 40, 84, c.d, 18) + R(232, 122, 40, 84, c.d, 18) + R(70, 118, 30, 92, CREAM, 15) + R(220, 118, 30, 92, '#e2d1ab', 15) + R(74, 126, 7, 74, '#fff', 3.5) + R(54, 136, 6, 54, c.l, 3) + S('M252 206q2 24 -22 26t-40 8', c.d, 6);
    },
    read(c) {
      return shade(160, 216, 140, 10) + P('M22 98l138 14 138 -14v104l-138 14 -138 -14z', c.d)
        + P('M30 88q70 -14 130 14v104q-60 -26 -130 -12z', '#fffaf0') + P('M290 88q-70 -14 -130 14v104q60 -26 130 -12z', '#f1e4c6') + P('M160 102q-12 -7 -28 -11v104q16 4 28 11z', '#dccba4') + P('M160 102q12 -7 28 -11v104q-16 4 -28 11z', '#d2bf95')
        + [0, 1, 2, 3, 4, 5].map(i => S(`M46 ${106 + i * 14}q40 -6 ${i === 5 ? 46 : 78} 6`, i === 2 ? AMB : c.l, i === 2 ? 11 : 4.5)).join('') + [0, 1, 2, 3, 4, 5].map(i => S(`M274 ${106 + i * 14}q-40 -6 ${i === 4 ? -50 : -78} 6`, c.l, 4.5)).join('')
        + S('M46 134q40 -6 78 6', c.m, 4.5) + C(236, 148, 27, '#ffffff', 'opacity=".55"') + C(236, 148, 27, 'none', `stroke="${c.d}" stroke-width="8"`) + S('M256 168l28 30', c.d, 12) + S('M258 170l24 26', AMB, 5);
    },
    write(c) {
      return shade(158, 226, 116, 9) + `<g transform="rotate(-6 150 120)">${R(56, 22, 186, 196, '#eadcc0', 4)}${R(50, 16, 186, 196, '#fffaf0', 4)}
        ${[26, 44, 36, 58].map((h, i) => R(70 + i * 26, 92 - h, 17, h, i === 3 ? AMB : c.l)).join('')}${R(64, 92, 116, 3, c.d)}${R(190, 40, 30, 4, c.l, 2)}${R(190, 50, 22, 4, c.l, 2)}
        ${[0, 1, 2, 3, 4].map(i => R(66, 124 + i * 18, 154, 1.6, '#e3d3e2')).join('')}${hand(68, 121, 130, c.m)}${hand(68, 139, 138, c.m)}${hand(68, 157, 62, c.m)}</g>
        <g transform="translate(152 150) rotate(-42)">${P('M6 8h150l10 6h-150z', c.d, 'opacity=".25"')}${P('M0 0l34 -13v26z', '#f3dfb4')}${P('M0 0l34 -13v13z', '#fff')}${S('M4 0h22', c.d, 2)}${R(34, -15, 30, 30, AMB, 4)}${R(34, -15, 30, 9, '#ffd98a', 4)}${R(62, -17, 122, 34, c.d, 14)}${R(68, -13, 104, 7, c.l, 3.5)}${R(112, -19, 9, 38, AMB)}${S('M118 -20h52', '#ffd98a', 5)}</g>`;
    },
    speak(c) {
      return P('M24 28h112a14 14 0 0 1 14 14v42a14 14 0 0 1 -14 14h-52l-20 20v-20h-40a14 14 0 0 1 -14 -14v-42a14 14 0 0 1 14 -14z', CREAM) + lines(30, 48, [96, 82, 60], 14, c.m, 6)
        + P('M196 8h92a13 13 0 0 1 13 13v36a13 13 0 0 1 -13 13h-28v18l-18 -18h-46a13 13 0 0 1 -13 -13v-36a13 13 0 0 1 13 -13z', AMB) + lines(200, 26, [82, 58], 14, '#7a4a00', 6)
        + person(74, 150, .92, 0, ['#efbd93', '#d49a70'], '#3d2a20', '#f3dfb4', '#d3b980', 1) + person(250, 142, .98, 1, ['#b9784e', '#99603b'], '#17100d', c.d, '#7c2e14', 0)
        + R(4, 206, 312, 26, c.d, 8) + P('M20 202h280l16 11h-312z', '#f1b592') + R(136, 194, 46, 13, '#2b1a14', 4) + C(146, 200, 3, AMB) + P('M60 200h50l6 8h-62z', '#fff');
    },
    lang(c) {
      const tile = (x, y, w, f, s, t, tf, knob) => P(`M${x + 10} ${y + 10}h${w}v66h${-w}z`, c.d, 'opacity=".18"') + P(`M${x} ${y}h${w}v22${knob ? `a13 13 0 1 1 0 26` : ''}v${knob ? 18 : 44}h${-w}v-18a13 13 0 1 0 0 -26v-22z`, f) + R(x, y, w, 6, s) + T(x + w / 2 + (knob ? 4 : 6), y + 45, 31, tf, t, MID);
      return T(8, 132, 160, c.l, 'Aa', 'opacity=".7"') + P('M190 34h110v52h-110z', c.d, 'opacity=".18" transform="rotate(9 240 60)"') + `<g transform="rotate(9 240 60)">${R(184, 26, 104, 50, c.l, 0)}${T(236, 62, 29, c.d, 'do', MID)}${S('M206 66l60 -30', CORAL, 6)}</g>`
        + `<g transform="translate(8 134) rotate(-3)">${tile(136, 0, 158, AMB, '#ffdb8f', 'progress', '#3a2500')}${tile(6, 0, 126, '#fffaf0', '#fff', 'make', c.d, 1)}</g>`;
    }
  };
  const key = k => ID[k] || (PAL[k] ? k : 'listen');
  const SBOX = { listen: '0 38 320 202', read: '8 72 304 158', write: '30 2 280 236', speak: '0 0 320 236', lang: '0 6 320 206' };
  const skill = k => svg(SBOX[key(k)], SKILL[key(k)](PAL[key(k)]));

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
  const sheet = (x, y, w, h) => R(x + 5, y + 6, w, h, 'rgba(18,56,74,.16)', 4) + R(x, y, w, h, '#fffaf0', 4);
  const chipT = (x, y, w, t, f, tf, s) => R(x, y, w, 26, f, 6) + T(x + w / 2, y + 19, s || 16, tf, t, MID);
  const tickAt = (x, y, c, k) => S(`M${x} ${y}l${5 * (k || 1)} ${6 * (k || 1)} ${10 * (k || 1)} ${-12 * (k || 1)}`, c, 4);
  const bub = (x, y, w, h, f, right) => P(`M${x + 8} ${y}h${w - 16}a8 8 0 0 1 8 8v${h - 16}a8 8 0 0 1 -8 8h${right ? -8 : -(w - 34)}l${right ? 0 : -10} 11v-11h${right ? -(w - 24) : -8}a8 8 0 0 1 -8 -8v${-(h - 16)}a8 8 0 0 1 8 -8z`, f);
  const clockAt = (x, y, r, c, seg) => C(x + 3, y + 4, r, 'rgba(18,56,74,.16)') + C(x, y, r, '#fffaf0') + (seg || '') + C(x, y, r, 'none', `stroke="${c}" stroke-width="5"`);
  const LESSON = {
    'l-1-1': c => [[2, 40], [1, 54], [3, 72], [1, 92]].map(([n, h], i) => R(18 + i * 43, 118 - h, 36, h, ['#fffaf0', '#f3e2bb', '#f3cf83', AMB][i], 5) + Array.from({ length: n }, (_, j) => C(36 + i * 43 + (j - (n - 1) / 2) * 10, 118 - h - 9, 4.500, c.p)).join('') + T(36 + i * 43, 112, 19, c.d, i + 1, MID)).join(''),
    'l-1-2': c => sheet(22, 52, 156, 60) + lines(34, 66, [40], 1, c.l, 7) + R(82, 60, 82, 20, c.p, 4, `stroke="${c.m}" stroke-width="2" stroke-dasharray="5 4"`) + T(123, 77, 18, c.m, '?', MID) + lines(34, 92, [66], 1, c.l, 7) + chipT(18, 14, 48, '9.30', c.p, c.d) + chipT(76, 8, 46, '£12', AMB, '#3a2500') + chipT(132, 16, 52, 'Smith', c.p, c.d, 15),
    'l-2-1': c => sheet(40, 10, 120, 110) + R(40, 10, 120, 18, c.l, 4) + [0, 1, 2].map(i => R(52, 42 + i * 25, 30, 6, c.l, 3) + R(90, 36 + i * 25, 58, 17, i === 1 ? AMB : '#fff', 3, `stroke="${c.m}" stroke-width="2"`)).join('') + T(119, 75, 14, '#3a2500', 'June', MID) + `<g transform="translate(152 84) rotate(-48)">${P('M0 0l14 -6v12z', '#f3dfb4')}${R(14, -6, 44, 12, CORAL, 3)}</g>`,
    'l-2-2': c => ['A', 'B', 'C'].map((t, i) => (i === 1 ? R(23, 53, 158, 32, 'rgba(18,56,74,.16)', 7) : '') + R(20, 12 + i * 37, 158, 31, i === 1 ? AMB : '#fffaf0', 7) + C(38, 27.500 + i * 37, 9, '#fff', `stroke="${c.m}" stroke-width="3"`) + T(62, 34 + i * 37, 18, c.d, t, MID) + R(78, 24 + i * 37, [70, 84, 56][i], 7, i === 1 ? '#7a4a00' : c.l, 3.5)).join('') + tickAt(31, 64, c.d),
    'l-2-3': c => S('M66 28C110 28 96 66 138 66M66 66C104 66 104 104 138 104M66 104C108 104 90 28 138 28', AMB, 5) + [0, 1, 2].map(i => C(44, 28 + i * 38, 17, '#fffaf0') + C(44, 24 + i * 38, 6, c.l) + P(`M34 ${39 + i * 38}a10 9 0 0 1 20 0z`, c.l) + R(138, 13 + i * 38, 32, 30, c.p, 6) + T(154, 35 + i * 38, 18, c.d, 'ABC'[i], MID)).join(''),
    'l-2-4': c => sheet(24, 12, 152, 106) + P('M24 74h64v-62h16v62h72v16h-60v28h-16v-28h-76z', c.p) + R(34, 24, 42, 36, c.l, 3) + R(118, 24, 44, 34, c.l, 3) + R(38, 98, 48, 14, c.l, 3) + R(124, 98, 40, 14, c.l, 3) + S('M110 116v-34h-18v-26', CORAL, 4, 'stroke-dasharray="2 8"') + P('M96 56q-15 -19 -15 -28a15 15 0 0 1 30 0q0 9 -15 28z', AMB) + C(96, 28, 5.500, '#7a4a00'),
    'l-3-1': c => bub(16, 14, 104, 40, c.p) + T(68, 40, 19, c.d, 'Tuesday', MID) + S('M28 36h80', CORAL, 5) + bub(74, 72, 112, 40, AMB, 1) + T(130, 98, 19, '#3a2500', 'Thursday', MID),
    'l-3-2': c => ['S', 'M', 'Y', 'T', 'H'].map((t, i) => R(17 + i * 34, 20, 30, 40, i === 2 ? AMB : '#fffaf0', 5) + T(32 + i * 34, 49, 24, i === 2 ? '#3a2500' : c.d, t, MID)).join('') + R(17, 76, 166, 36, c.p, 6) + T(100, 101, 20, c.d, '0 7 7 0 0', MID + ' letter-spacing="3"'),
    'r-1-1': c => [0, 1, 2].map(i => sheet(14 + i * 34, 34 - i * 10, 62, 78) + lines(22 + i * 34, 46 - i * 10, [44, 44, 30], 11, c.l, 5)).join('') + clockAt(152, 84, 32, c.d, P('M152 84V52a32 32 0 0 1 27.700 48z', AMB) + P('M152 84l27.700 16a32 32 0 0 1 -55.400 0z', c.l)) + S('M152 84V60M152 84l20 12', c.d, 4),
    'r-1-2': c => sheet(26, 8, 112, 114) + lines(38, 20, [88, 80, 88, 84, 88, 60, 86, 40], 12, c.p, 6) + R(38, 56, 40, 9, AMB, 3) + S('M40 24L118 40L42 70L112 92', CORAL, 4) + C(136, 74, 26, 'rgba(255,255,255,.75)') + C(136, 74, 26, 'none', `stroke="${c.d}" stroke-width="7"`) + T(136, 82, 22, c.d, '1956', MID + ' textLength="36" lengthAdjust="spacingAndGlyphs"') + S('M155 94l22 22', c.d, 10),
    'r-2-1': c => [['True', '#fffaf0', c.d, -5, 30], ['False', c.p, c.d, 4, 66], ['Not given', AMB, '#3a2500', -3, 102]].map(([t, f, tf, r, y], i) => `<g transform="rotate(${r} 100 ${y})">${R(33 + i * 4, y - 12, 134 - i * 8, 30, 'rgba(18,56,74,.16)', 7)}${R(30 + i * 4, y - 16, 134 - i * 8, 30, f, 7)}${T(100, y + 6, 18, tf, t, MID)}</g>`).join(''),
    'r-2-2': c => sheet(78, 10, 104, 112) + [0, 1, 2].map(i => R(88, 18 + i * 35, 60, 10, i === 1 ? AMB : c.p, 3) + lines(88, 33 + i * 35, [84, 74], 8, c.l, 4)).join('') + ['i', 'ii', 'iii'].map((t, i) => chipT(16, 16 + i * 35, 38, t, i === 1 ? AMB : '#fffaf0', c.d, 16)).join('') + S('M58 64h14l-6 -6M72 64l-6 6', AMB, 4),
    'r-2-3': c => sheet(84, 8, 98, 114) + ['A', 'B', 'C'].map((t, i) => C(98, 26 + i * 36, 9, i === 1 ? AMB : c.p) + T(98, 31 + i * 36, 13, c.d, t, MID) + lines(112, 18 + i * 36, [58, 60, 40], 8, i === 1 ? c.m : c.l, 4)).join('') + bub(12, 24, 58, 36, c.p) + lines(21, 34, [40, 28], 10, c.m, 5) + S('M48 76Q56 92 80 68', AMB, 5) + S('M70 66l11 1 -2 11', AMB, 5),
    'r-2-4': c => sheet(16, 8, 168, 50) + lines(28, 20, [144, 40, 120], 12, c.l, 5) + R(76, 30, 58, 10, AMB, 3) + S('M106 44C106 66 122 62 122 80', AMB, 5) + S('M114 73l8 9 9 -8', AMB, 5) + sheet(16, 86, 168, 34) + lines(28, 100, [50], 1, c.l, 6) + R(86, 93, 70, 20, AMB, 4) + R(162, 100, 12, 6, c.l, 3),
    'r-2-5': c => sheet(18, 10, 88, 110) + [0, 1, 2, 3].map(i => C(34, 27 + i * 25, 7, i === 2 ? c.m : '#fff', `stroke="${c.m}" stroke-width="3"`) + R(48, 23 + i * 25, [44, 36, 46, 30][i], 7, i === 2 ? AMB : c.l, 3.5)).join('') + bub(118, 26, 68, 40, AMB, 1) + T(152, 54, 24, '#3a2500', '1 2 3', MID) + lines(122, 88, [60, 40], 13, c.p, 6),
    'w-1-1': c => sheet(18, 8, 164, 114) + [24, 34, 30, 48, 62].map((h, i) => R(36 + i * 27, 100 - h, 18, h, i === 4 ? c.m : c.l)).join('') + R(28, 100, 144, 3, c.d) + S('M34 66C74 60 104 48 160 20', AMB, 7) + S('M146 19l15 1 -5 14', AMB, 7),
    'w-1-2': c => sheet(18, 8, 164, 114) + [32, 54, 76].map(y => R(34, y, 134, 1.500, '#e6d9c0')).join('') + S('M34 20v80h136', c.d, 4) + S('M38 88L68 78 98 60 128 44 160 26', c.m, 6) + S('M38 38L68 44 98 60 128 74 160 82', AMB, 6) + C(98, 60, 8, '#fffaf0', `stroke="${c.d}" stroke-width="4"`),
    'w-1-3': c => [[38, 38], [100, 38], [162, 38]].map(([x, y], i) => C(x + 3, y + 4, 23, 'rgba(18,56,74,.16)') + C(x, y, 23, i === 2 ? AMB : '#fffaf0') + T(x, y + 8, 23, c.d, i + 1, MID)).join('') + S('M65 38h7M127 38h7', c.p, 6) + sheet(16, 78, 74, 42) + sheet(110, 78, 74, 42) + R(24, 86, 18, 14, c.l) + S('M24 110h58', c.p, 5) + R(118, 86, 18, 14, c.l) + R(142, 84, 14, 18, AMB) + R(160, 90, 16, 12, c.m) + S('M118 110h58', c.p, 5) + S('M94 99h9', c.p, 6),
    'w-2-1': c => sheet(24, 8, 152, 114) + R(36, 20, 128, 38, c.p, 5) + R(36, 66, 128, 38, '#ffe6b0', 5) + lines(46, 30, [84, 60], 13, c.m, 6) + lines(46, 76, [78, 88], 13, AMD, 6) + tickAt(142, 39, c.d, 1.100) + tickAt(142, 85, c.d, 1.100),
    'w-2-2': c => S('M50 66L24 28M50 66L20 104M50 66h-32M54 66h40', c.p, 5) + C(50, 66, 20, AMB) + T(50, 73, 18, '#3a2500', 'Plan', MID + ' textLength="32" lengthAdjust="spacingAndGlyphs"') + [[24, 26], [16, 66], [22, 106]].map(([x, y]) => C(x, y, 10, '#fffaf0')).join('') + sheet(104, 8, 80, 114) + [0, 1, 2, 3].map(i => lines(114, 18 + i * 26, [60, 60, 36], 7, i === 1 || i === 2 ? c.m : c.l, 4)).join(''),
    'w-2-3': c => sheet(44, 6, 112, 118) + R(44, 6, 112, 32, AMB, 4) + R(44, 92, 112, 32, AMB, 4) + lines(56, 15, [86, 60], 10, '#7a4a00', 5) + lines(56, 48, [88, 84, 88, 50], 10, c.p, 5) + lines(56, 101, [86, 46], 10, '#7a4a00', 5),
    'w-3-1': c => [0, 1, 2].map(i => sheet(16 + i * 58, 24, 46, 82) + lines(23 + i * 58, 36, [32, 32, 24, 32, 20], 13, c.l, 5)).join('') + [68, 126].map(x => R(x - 18, 56, 28, 17, 'none', 8.500, `stroke="${AMB}" stroke-width="6"`) + R(x + 0, 56, 28, 17, 'none', 8.500, `stroke="${AMD}" stroke-width="6"`)).join(''),
    's-1-1': c => `<g transform="translate(46 62) scale(.6)">${person(0, 0, 1, 0, ['#efbd93', '#d49a70'], '#3d2a20', '#f3dfb4', '#d3b980', 1)}</g><g transform="translate(154 62) scale(.6)">${person(0, 0, 1, 1, ['#b9784e', '#99603b'], '#17100d', AMB, AMD, 0)}</g>` + R(10, 108, 180, 12, c.d, 4) + sheet(80, 40, 40, 54) + [0, 1, 2, 3].map(i => R(87, 48 + i * 11, 7, 7, i < 3 ? c.m : c.l, 2) + R(98, 49 + i * 11, 16, 5, c.l, 2)).join(''),
    's-1-2': c => bub(14, 8, 88, 32, '#fffaf0') + T(58, 30, 18, c.d, 'Do you…', MID) + bub(88, 48, 98, 32, AMB, 1) + T(137, 70, 18, '#3a2500', 'Yes, I…', MID) + bub(14, 88, 84, 28, '#fffaf0') + lines(26, 99, [56], 1, c.l, 7),
    's-1-3': c => `<g transform="rotate(-5 80 66)">${sheet(22, 14, 112, 100)}${R(34, 26, 74, 9, c.m, 4)}${[0, 1, 2, 3].map(i => C(38, 52 + i * 15, 3.500, AMB) + R(48, 49 + i * 15, [66, 54, 70, 44][i], 6, c.l, 3)).join('')}</g>` + clockAt(156, 80, 30, c.d, P('M156 80V50a30 30 0 1 1 -30 30z', AMB)) + S('M156 80V60', c.d, 5) + R(151, 40, 10, 9, c.d, 2),
    's-1-4': c => S('M52 50L100 84L148 42', c.p, 5) + bub(14, 14, 76, 42, '#fffaf0') + T(52, 43, 24, c.d, 'why?', MID) + bub(110, 10, 76, 42, AMB, 1) + T(148, 38, 22, '#3a2500', 'if…', MID) + bub(58, 74, 88, 42, c.p) + T(102, 101, 18, c.d, 'because', MID),
    's-1-5': c => R(12, 12, 176, 46, c.p, 8, 'opacity=".55"') + S('M22 35h14M52 35h6M74 28v14M88 35h20M126 30v10M142 35h6M162 35h16', c.d, 6) + R(12, 70, 176, 48, '#fffaf0', 8) + S('M22 94q13 -26 26 0t26 0 26 0 26 0 26 0 26 0', AMB, 7),
    'g-1-1': c => R(15, 36, 78, 62, 'rgba(18,56,74,.16)', 7) + P('M12 38a7 7 0 0 1 7 -7h66v18a12 12 0 1 1 0 25v18h-66a7 7 0 0 1 -7 -7z', '#fffaf0') + T(50, 69, 24, c.d, 'heavy', MID) + P('M106 31h75a7 7 0 0 1 7 7v47a7 7 0 0 1 -7 7h-75v-18a12 12 0 1 0 0 -25z', AMB) + T(152, 69, 24, '#3a2500', 'rain', MID),
    'g-1-2': c => [[40, 34], [100, 34], [160, 34], [40, 94], [100, 94], [160, 94]].map(([x, y], i) => R(x - 25, y - 25, 50, 50, i % 2 ? c.p : '#fffaf0', 9)).join('') + P('M30 46q-4 -24 22 -24q2 26 -22 24zM28 49l12 -14', c.m) + S('M100 20v28M88 48h24M90 26h20M90 26l-6 12h12zM110 26l-6 12h12z', c.m, 3) + C(160, 34, 13, 'none', `stroke="${c.m}" stroke-width="4"`) + S('M148 34h24M160 21q-10 13 0 26q10 -13 0 -26', c.m, 3) + P('M40 106l-14 -13a8 8 0 0 1 14 -9a8 8 0 0 1 14 9z', CORAL) + P('M84 88l16 -8 16 8 -16 8zM91 95v7q9 6 18 0v-7l-9 5z', c.m) + R(149, 82, 22, 24, c.m, 3) + lines(153, 87, [14, 14, 8], 6, '#fff', 2.500),
    'g-2-1': c => sheet(14, 14, 82, 34) + lines(24, 25, [62, 44], 9, c.l, 5) + sheet(104, 82, 82, 34) + lines(114, 93, [62, 36], 9, c.l, 5) + S('M56 52v13M146 66v12', AMB, 6) + R(38, 50, 126, 30, AMB, 8) + T(101, 71, 20, '#3a2500', 'although', MID),
    'g-2-2': c => sheet(14, 18, 172, 94) + T(28, 54, 21, c.d, 'He go') + S('M56 47h34', CORAL, 5) + T(100, 54, 21, '#1d7a4f', 'goes') + S('M28 70h142', '#e6d9c0', 2) + T(28, 96, 21, c.d, 'a advice') + S('M27 89h14', CORAL, 5) + tickAt(150, 90, '#1d7a4f', 1.200)
  };
  const lesson = (id, sk) => LESSON[id] ? svg('4 2 192 128', LESSON[id](PAL[key(sk)])) : skill(sk);
  // a topic's picture is that of the lesson that shows it best
  const TOPIC = { 'listening-t1': 'l-1-1', 'listening-t2': 'l-2-3', 'listening-t3': 'l-3-1', 'reading-t1': 'r-1-2', 'reading-t2': 'r-2-1', 'writing-t1': 'w-1-1', 'writing-t2': 'w-2-2', 'writing-t3': 'w-3-1', 'speaking-t1': 's-1-1', 'language-t1': 'g-1-1', 'language-t2': 'g-2-2' };
  const topic = (hash, sk) => lesson(TOPIC[hash], sk);

  /* ---------- the practice tests, each from its three passages ---------- */
  const pine = (x, y, h, f, g) => [0, 1, 2].map(i => P(`M${x} ${y - h + i * h * .24}l${h * (.14 + i * .05)} ${h * .34}h${-h * (.28 + i * .1)}z`, f) + P(`M${x} ${y - h + i * h * .24}l${h * (.14 + i * .05)} ${h * .34}h${-h * (.14 + i * .05)}z`, g)).join('') + R(x - h * .025, y - h * .1, h * .05, h * .1, g);
  const COVER = {
    // the shipping container, sleep, rewilding: a container ship under the moon, and a stag among the pines
    t1: () => { const cols = [CORAL, AMB, '#2f9a8c', '#e9d5a3', '#2360a5', CORAL, '#2f9a8c'];
      let box = ''; [[0, 4], [1, 4], [2, 3], [3, 4], [4, 2], [5, 3]].forEach(([i, n]) => { for (let j = 0; j < n; j++) { const f = cols[(i * 2 + j * 3) % 7], x = 74 + i * 35, y = 134 - j * 18; box += R(x, y, 33, 17, f) + R(x, y, 33, 3.500, '#fff', 0, 'opacity=".35"') + S(`M${x + 8} ${y + 5}v9M${x + 16.500} ${y + 5}v9M${x + 25} ${y + 5}v9`, 'rgba(6,30,40,.28)', 2) + R(x + 29, y, 4, 17, 'rgba(6,30,40,.25)'); } });
      return shade(196, 198, 168, 9) + box + R(292, 86, 34, 66, '#fff6e2') + R(292, 86, 9, 66, '#fff') + R(288, 80, 42, 9, '#e9d5a3') + [0, 1, 2].map(i => R(304, 95 + i * 14, 17, 6, '#24506b')).join('') + R(306, 60, 12, 20, CORAL) + P('M34 151h312l-22 38h-262z', '#7f2d1d') + P('M34 151h312l-5 9h-300z', '#d1553a') + [[20, 186, 90], [128, 193, 130], [276, 187, 70]].map(a => R(a[0], a[1], a[2], 5, '#2f8fa0', 2.5)).join('')
        + P('M352 202q30 -22 72 -22t52 22z', '#2f8a6f') + pine(452, 180, 96, '#2a7a63', '#1a5748') + pine(424, 186, 66, '#23705a', '#164c40')
        + `<g transform="translate(384 184)" fill="#b0703a">${P('M-20 0l2 -20q-6 -9 0 -14q14 -5 26 -2l8 -16 11 1 4 5 -9 5 -5 14q-1 7 -5 9l1 18h-4l-3 -17h-13l-5 17z', '#b0703a')}${S('M12 -52q-10 -5 -9 -16M4 -60l-7 -4M15 -52q2 -10 10 -14M20 -61l8 1', '#8a5226', 2.600)}</g>`; },
    // the honeybee's dance, city lighting, language: a bee's figure of eight round a street lamp
    t2: () => { return shade(240, 210, 60, 8) + R(236, 66, 8, 142, '#33204a') + R(228, 200, 24, 10, '#33204a', 3) + P('M222 62h36l-6 -26h-24z', '#ffe08c') + P('M217 64h46v6h-46zM222 37h36l-18 -15z', '#33204a')
        + S('M240 104C190 40 96 62 122 112S214 150 240 104S356 48 370 98S290 168 240 104', AMD, 4, 'stroke-dasharray="1 10"')
        + `<g transform="translate(118 84) rotate(-18)">${P('M2 -12q-22 -34 -36 -20q-8 13 30 24zM10 -12q2 -38 20 -32q14 9 -14 34z', '#eef8f4', 'opacity=".92"')}${`<ellipse cx="0" cy="0" rx="30" ry="17" fill="${AMB}"/>`}${P('M-12 -15.500q5 15 0 31q-7 -1 -11 -4q4 -12 0 -23.500zM6 -16.700q6 16 0 33.300l-10 .4q5 -16 0 -34z', '#2b1a14')}${C(30, -2, 11, '#2b1a14')}${S('M35 -11q6 -9 13 -8M31 -13q1 -10 7 -13', '#2b1a14', 2.500)}${P('M-30 -3l-9 3 9 4z', '#2b1a14')}</g>`; },
    // the bicycle, dark skies, the commons: a high-wheeler under the stars, sheep on the shared hill
    t3: () => { const wheel = (x, y, r, n) => C(x, y, r, 'none', `stroke="#1c4668" stroke-width="5"`) + Array.from({ length: n }, (_, i) => { const a = i * Math.PI * 2 / n; return `M${x} ${y}l${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).reduce((s, d) => s + d, '<path fill="none" stroke="#6f93b0" stroke-width="1.300" d="') + '"/>' + C(x, y, 5, AMB);
      const sheep = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${S('M-9 8v11M9 8v11', '#0b2a2c', 4)}${C(-10, 0, 10, '#f3ead2')}${C(2, -4, 12, '#fffaf0')}${C(12, 2, 9, '#e5d8b8')}${C(0, 5, 10, '#f3ead2')}${`<ellipse cx="21" cy="-6" rx="6.500" ry="8" fill="#0b2a2c"/>`}</g>`;
      return P('M22 206q90 -26 216 -22t220 22z', '#3f9a78') + wheel(150, 126, 60, 20) + wheel(240, 168, 20, 10) + S('M150 126L166 50q40 6 60 60l14 58M166 50l-26 -6q-10 0 -12 8', CORAL, 6) + P('M170 42q22 -8 40 2l-4 9q-20 -4 -34 -1z', '#7a4a22') + S('M150 126l-13 14', '#1c4668', 5) + sheep(352, 188, 1) + sheep(414, 180, .8) + sheep(58, 196, .8); },
    // the fever tree, tree rings, repair with gold: a cut trunk, a leafy branch and a mended bowl
    t4: () => { const leaf = (x, y, a, k, f, g) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${P('M0 0q20 -22 58 0q-38 22 -58 0z', f)}${P('M0 0q20 22 58 0z', g)}${S('M3 0h48', '#d6ecc0', 1.600)}</g>`;
      return '' + `<ellipse cx="138" cy="192" rx="112" ry="10" fill="#12384a" opacity=".13"/>` + C(130, 104, 88, '#4c1f10') + C(126, 100, 83, '#e2ab66') + [[72, 5, '#c07f3d'], [62, 3, '#c98a47'], [53, 6, '#b06f31'], [42, 3, '#c98a47'], [34, 5, '#c07f3d'], [23, 3, '#b06f31'], [13, 5, '#c07f3d']].map(([r, w, f], i) => `<ellipse cx="${126 + i * 1.800}" cy="${100 + i}" rx="${r}" ry="${r * .96}" fill="none" stroke="${f}" stroke-width="${w}"/>`).join('') + C(139, 107, 5, '#8a4f1e') + S('M139 107L200 46', '#8a4f1e', 3) + P('M126 17a83 83 0 0 0 -83 83a86 86 0 0 1 83 -76z', '#f7cf92')
        + S('M480 26Q392 14 270 52', '#4c2a12', 7) + leaf(300, 42, 118, .95, '#4f9a5b', '#2f6e45') + leaf(330, 32, -118, .7, '#6db36c', '#3f8451') + leaf(360, 28, 72, 1.050, '#5da866', '#34774a') + leaf(402, 22, 100, .95, '#4f9a5b', '#2f6e45') + leaf(440, 22, 60, 1, '#6db36c', '#3f8451') + leaf(272, 52, 168, .8, '#6db36c', '#3f8451') + [[318, 46], [326, 54], [312, 56]].map(a => C(a[0], a[1], 5, CORAL)).join('')
        + `<ellipse cx="362" cy="192" rx="82" ry="9" fill="#12384a" opacity=".13"/>` + P('M282 104h156q-2 62 -46 78v8h-64v-8q-44 -16 -46 -78z', '#176b66') + P('M282 104h30q2 50 34 78h-18q-44 -16 -46 -78z', '#3fa598') + `<ellipse cx="360" cy="104" rx="78" ry="14" fill="#0c4541"/><ellipse cx="360" cy="104" rx="78" ry="14" fill="none" stroke="#7fcdbb" stroke-width="4"/>`
        + S('M326 116l12 20 -8 18 20 30M338 136l30 6 16 -18 26 8M368 142l6 24 -10 18', AMB, 5); },
    // the ocean cable, the sense of smell, working from home: a cable from ship to desk, along the sea bed
    t5: () => shade(236, 208, 210, 9) + [[24, 104, 70], [108, 112, 110], [232, 104, 80]].map(a => R(a[0], a[1], a[2], 5, '#2f9aa0', 2.5)).join('') + S('M150 210q-8 -14 0 -24M150 198q8 -6 6 -14M256 212q-6 -12 2 -22', CORAL, 4)
        + S('M196 88C214 150 128 190 190 198S300 206 330 178S352 142 372 120', '#3a2500', 8) + S('M196 88C214 150 128 190 190 198S300 206 330 178S352 142 372 120', AMB, 5)
        + P('M58 76h146l-14 26h-116z', '#8d2f1b') + P('M58 76h146l-3 7h-140z', CORAL) + R(84, 58, 60, 18, '#fff6e2') + R(84, 58, 60, 5, '#fff') + R(98, 34, 11, 24, '#3a2500') + R(98, 40, 11, 5, AMB) + S('M160 76V26M72 76V36M160 28L72 38M160 28L204 72', '#3a2500', 2.600) + C(196, 78, 10, 'none', 'stroke="#3a2500" stroke-width="5"') + [0, 1, 2].map(i => C(92 + i * 20, 69, 3.500, '#13807a')).join('') + P('M104 30q-4 -12 10 -16q18 -4 26 -12q-4 18 -20 22q-8 2 -8 8z', '#b9ced6')
        + P('M322 212q6 -14 16 -40q14 -46 44 -52h82q12 0 12 12v80z', '#b98a4c') + P('M382 120q-30 6 -44 52q26 -34 52 -36h86v-4q0 -12 -12 -12z', '#7aa65a') + R(368, 112, 104, 9, '#7a4a22', 2) + R(376, 120, 7, 34, '#5a3416') + R(456, 120, 7, 34, '#5a3416') + R(392, 68, 58, 40, '#123c44', 4) + R(396, 72, 50, 31, '#dff5ee', 2) + C(412, 83, 6, '#d49a70') + P('M401 100a11 11 0 0 1 22 0z', CORAL) + C(433, 83, 6, '#8a5534') + P('M424 100a10 10 0 0 1 20 0z', '#2360a5') + P('M384 108h74l5 5h-84z', '#e8efe9')
        + P('M452 97h22l-4 15h-14z', CORAL) + S('M463 97q3 -14 -1 -28', '#3f8451', 3) + [0, 72, 144, 216, 288].map(a => `<ellipse cx="462" cy="56" rx="5.500" ry="9" fill="#d65f8c" transform="rotate(${a} 462 65)"/>`).join('') + C(462, 65, 5, AMB) + S('M448 48q-8 -8 0 -16t0 -16M466 42q-6 -8 0 -15', '#fff6e2', 3, 'opacity=".85"')
  };
  const CBOX = { t1: '14 48 468 168', t2: '66 14 326 210', t3: '18 34 446 180', t4: '32 4 450 204', t5: '14 4 468 214' };

  /* ---------- the other pages ---------- */
  const card = (x, y, a, f, more) => `<g transform="translate(${x} ${y}) rotate(${a})">${R(-46, -58, 98, 126, 'rgba(18,56,74,.16)', 12)}${R(-52, -64, 98, 126, f, 12)}${more || ''}</g>`;
  const TOOL = {
    room: ['-200 -166 430 290', () => desk(-20, 0, 1, 'chart') + clockAt(184, -108, 34, '#0f5e57', P('M184 -108v-28a28 28 0 0 1 28 28z', AMB))],
    glossary: ['4 6 232 172', () => shade(120, 166, 104, 9) + P('M34 30q46 -14 84 10v122q-38 -22 -84 -8z', '#fffaf0') + P('M206 30q-46 -14 -84 10v122q38 -22 84 -8z', '#f1e4c6') + P('M34 30v124q46 -14 86 9q40 -23 86 -9V30h10v134q-54 -8 -92 6h-8q-38 -14 -92 -6V30z', '#0f5e57')
      + T(52, 78, 40, '#0f766e', 'Aa') + lines(52, 96, [50, 44, 50, 30], 13, '#9fd3c8', 5) + [['A', CORAL], ['K', AMB], ['S', '#45b7a8']].map(([t, f], i) => R(204, 40 + i * 34, 26, 28, f, 5) + T(217, 60 + i * 34, 17, '#fff', t, MID)).join('') + lines(138, 52, [50, 40], 13, '#d2bf95', 5) + R(138, 80, 52, 14, AMB, 4) + lines(138, 104, [48, 52, 34], 13, '#d2bf95', 5)],
    cards: ['10 8 260 172', () => shade(140, 170, 110, 8) + card(84, 96, -14, '#77abe2', lines(-34, -36, [56, 40], 14, '#fff', 6)) + card(136, 90, -1, '#cf92cc', lines(-34, -36, [56, 40], 14, '#fff', 6)) + card(192, 94, 11, '#fffaf0', T(-3, -14, 25, '#0f5e57', 'skim', MID) + R(-36, 0, 66, 3, '#d9ecE7') + lines(-34, 14, [62, 50, 34], 13, '#9fd3c8', 6))],
    study: ['8 4 244 184', () => shade(128, 178, 100, 9) + R(46, 24, 134, 152, '#0f5e57', 12) + R(54, 34, 118, 134, '#fffaf0', 6) + R(88, 12, 50, 24, '#d9c391', 7) + C(113, 20, 5, '#fffaf0')
      + [['#0f766e', 72], ['#2360a5', 58], ['#8a3f8a', 40], ['#b34a24', 64]].map(([f, w], i) => R(66, 56 + i * 27, 12, 12, f, 4) + R(86, 58 + i * 27, 76, 8, '#e6ece9', 4) + R(86, 58 + i * 27, w, 8, f, 4)).join('') + C(200, 128, 40, 'rgba(18,56,74,.16)') + C(196, 124, 40, AMB) + S('M178 125l12 13 25 -28', '#3a2500', 9)],
    about: ['1022 24 282 274', () => university]
  };
  const tool = k => svg(TOOL[k][0], TOOL[k][1]());
  const cover = id => COVER[id] ? svg(CBOX[id], COVER[id]()) : tool('room');

  root.IELTSArt = { climb, moveTo, room: () => tool("room"), skill, mark, lesson, topic, cover, tool, key };
})(window);
