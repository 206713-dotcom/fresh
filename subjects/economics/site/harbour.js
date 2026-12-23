/* EcBiz Economics: the picture the homepage opens on (../wow.css, ../wow.js). A harbour town on a bright morning: goods come in by
   sea, a crane lands them, trucks and a goods train carry them, the market sells them. It is laid out in units for the size of the
   screen, so nothing is cut or stretched: y is counted up from the bottom, x from the right edge. What stands still is flat SVG;
   what moves is a small picture of its own, moved by the browser's compositor (site/harbour.css). The crane is worked by
   the script, and by the student: drag its box anywhere and let go. Places open their chapters, which the course page lists too. */
(function () {
  'use strict';
  const host = document.getElementById('ecScene'); if (!host) return;
  const { INK, WHITE, RED, RED2, GOLD, GOLD2, GREEN, GREEN2, BLUE, BLUE2, STONE, STONE2, LEAF2, WOOD2, f1, r, p, c, l, g, many, tree, person, BOXES, crate, wave, mill, sails, bank, factory, town, stall, pile, ship, boat, freighter, truck, loco, wagon, puff, cloud, balloon, craneArt } = window.EconTown;   // town.js

  let S = 1, W = 0, H = 0, rig = null, calm = false;
  function build() {
    const cw = host.clientWidth, ch = host.clientHeight; if (!cw || !ch) return;
    const tall = ch > cw * 1.12, still = matchMedia('(prefers-reduced-motion: reduce)').matches; calm = still;
    S = tall ? Math.max(cw / 900, .63) : Math.max(ch / 800, cw / 1500, .72); if (!tall && ch / S < 640) S = ch / 640; W = cw / S; H = ch / S;
    const Y = b => H - b, up = tall ? 120 : 0;                   // on a tall screen the quay stands higher, with the ship in front of it
    const out = []; let depth = null;
    const px = n => f1(n * S);
    const open = d => { if (depth !== null) out.push('</div>'); depth = d; out.push(`<div class="hb-l" data-depth="${d}">`); };
    const st = (x, y, w, h, body, cls = '') => out.push(`<svg class="hb-s${cls && ' ' + cls}" style="left:${px(x)}px;top:${px(y)}px;width:${px(w)}px;height:${px(h)}px" viewBox="${f1(x)} ${f1(y)} ${f1(w)} ${f1(h)}">${body}</svg>`);
    // a moving piece: its own box round (x, y), drawn from its own origin
    const mv = (x, y, box, body, cls, css = '') => out.push(`<svg class="hb-s ${cls}" style="left:${px(x + box[0])}px;top:${px(y + box[1])}px;width:${px(box[2])}px;height:${px(box[3])}px;transform-origin:${px(-box[0])}px ${px(-box[1])}px;${css}" viewBox="${box.join(' ')}">${body}</svg>`);
    const place = (n, name, x, y, s, body, nx = 0, ny = -300) => `<a href="#c${n}" tabindex="-1" data-name="${name}" data-at="${px(x + nx)},${px(y + ny)}">${g(x, y, s, `<g class="lift">${body}</g>`)}</a>`;

    const hz = 250 + up * 1.15, qy = 122 + up;                    // the horizon; the quay
    const sunX = tall ? W * .56 : W - 640, sunY = Y(hz + (tall ? 112 : 128)), sunR = tall ? 120 : 138;
    /* the sky, the sun, the far hills and the sea */
    open(0);
    st(0, 0, W, H, `<defs><linearGradient id="hbSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#45bdb4"/><stop offset=".45" stop-color="#93dfc3"/><stop offset=".8" stop-color="#e2f4c9"/><stop offset="1" stop-color="#ffeab0"/></linearGradient><radialGradient id="hbRay" gradientUnits="userSpaceOnUse" cx="${f1(sunX)}" cy="${f1(sunY)}" r="${f1(Math.max(W, H) * .78)}"><stop offset=".1" stop-color="#fffbe0" stop-opacity=".5"/><stop offset="1" stop-color="#fffbe0" stop-opacity="0"/></radialGradient><linearGradient id="hbSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fdcc6"/><stop offset=".3" stop-color="#3fb0ac"/><stop offset="1" stop-color="#0f6b78"/></linearGradient></defs>`
      + r(0, 0, W, Y(hz) + 2, 'url(#hbSky)') + many(18, i => { const a = i / 18 * Math.PI * 2 + .06, b = a + .17, R = (W + H); return p(`M${f1(sunX)} ${f1(sunY)}L${f1(sunX + Math.cos(a) * R)} ${f1(sunY + Math.sin(a) * R)}L${f1(sunX + Math.cos(b) * R)} ${f1(sunY + Math.sin(b) * R)}z`, 'url(#hbRay)'); })
      + c(sunX, sunY, sunR + 34, 'rgba(255,250,214,.34)') + c(sunX, sunY, sunR + 14, 'rgba(255,250,214,.5)') + c(sunX, sunY, sunR, '#fffbe2'));
    open(1);
    [[W * .58, 34, 1.15, 88, -30], [W * .5, 128, .7, 110, -70], [W * .76, 70, .85, 96, -10]].forEach(([x, y, s, t, d], i) => mv(tall ? W * [.66, .56, .72][i] : x, tall ? [440, 520, 330][i] : y, [0, 0, 150, 52], cloud(), 'hb-cloud', `width:${px(150 * s)}px;height:${px(52 * s)}px;--d:${px(tall ? 60 : 80)}px;animation-duration:${t}s;animation-delay:${d}s;opacity:${i === 1 ? .7 : .85}`));
    st(-30, Y(hz + 190), W + 60, 194, p(`M-30 ${Y(hz)}V${Y(hz + 40)}Q${W * .1} ${Y(hz + 96)} ${W * .2} ${Y(hz + 52)}T${W * .4} ${Y(hz + 34)}L${W * .46} ${Y(hz)}z`, '#a5dfc8') + p(`M-30 ${Y(hz)}V${Y(hz + 20)}Q${W * .06} ${Y(hz + 54)} ${W * .13} ${Y(hz + 24)}T${W * .27} ${Y(hz)}z`, '#7fcdb8') + p(`M${W * .5} ${Y(hz)}Q${W * .62} ${Y(hz + 60)} ${W * .72} ${Y(hz + 110)}T${W + 30} ${Y(hz + 150)}V${Y(hz)}z`, '#9adbbd'));
    mv(W - (tall ? 70 : 128), Y(tall ? 640 : 566), [-40, -124, 80, 118], balloon(), 'hb-bob', tall ? 'display:none' : '');
    st(-30, Y(hz), W + 60, hz + 4, r(-30, Y(hz), W + 60, hz + 4, 'url(#hbSea)') + r(-30, Y(hz), W + 60, 2.5, '#e9f8dc'));
    const glint = k => many(11, i => i % 3 === k ? r(sunX - (26 + (i * 37) % 44) * (1 + i * .1) + ((i * 53) % 46 - 23), Y(hz - 6 - i * (10 + i * .5)), (52 + (i * 37) % 60) * (1 + i * .1), 3 + i * .25, '#fffbe2', 2) : '');
    [0, 1, 2].forEach(k => st(sunX - 170, Y(hz), 340, 170, glint(k), 'hb-glint g' + k));
    mv(W * .3, Y(hz - 5), [-4, -50, 130, 56], freighter(), 'hb-far', `--d:${px(W * .32)}px`);

    /* the railway bridge over the bay: the goods train runs the width of the picture, into the hill */
    const by = hz + 38, bx = tall ? W - 470 : W - 660, arch = 92;
    open(2);
    out.push(`<div class="hb-clip" style="left:${px(-30)}px;top:${px(Y(by + 50))}px;width:${px(bx + 44)}px;height:${px(52)}px">`);
    mv(0, 50, [-10, -48, 480, 50], g(394, 0, 1, loco()) + many(7, i => g(338 - i * 57, 0, 1, wagon([1, 0, 2, 3, 0, 1, 2][i]))), 'hb-train', `--a:${px(-500)}px;--b:${px(bx + 60)}px;--at:${px(bx * .32)}px`);
    out.push('</div>');
    { const n = Math.ceil((bx + 60) / arch); let d = `M${bx + 20} ${Y(by)}H-30V${Y(by - 62)}`; for (let i = 0; i < n; i++) { const x = bx + 14 - (n - i) * arch; d += `H${f1(x + 7)}V${Y(by - 46)}a${arch / 2 - 7} 34 0 0 1 ${arch - 14} 0V${Y(by - 62)}`; } d += `H${bx + 20}z`;
      st(-30, Y(by + 8), bx + 70, 76, p(d, '#efe3c2') + many(n, i => { const x = bx + 14 - (n - i) * arch; return p(`M${f1(x)} ${Y(by - 62)}V${Y(by - 40)}q0-8 7-22V${Y(by - 62)}z`, '#cdbd92') + r(x - 7, Y(by - 58), 14, 5, '#d8c79c'); }) + r(-30, Y(by), bx + 60, 5, '#d8c79c') + r(-30, Y(by + 1), bx + 60, 2, '#a8946a') + many(n, i => r(bx + 14 - (n - i) * arch + 4, Y(by - 63), arch - 8, 2.5, 'rgba(255,251,226,.5)')));
    }

    /* the hills, the mill, the bank and the town */
    const mx = tall ? W - 400 : W - 590, mb = hz + (tall ? (W < 700 ? 44 : 66) : 104), kx = tall ? W - 176 : W - 296, kb = hz + (tall ? 64 : 62), ks = tall ? .82 : .98;
    open(3);
    st(-30, Y(hz + 420), W + 60, 520, p(`M${bx - 40} ${Y(hz - 20)}Q${bx - 10} ${Y(by + 26)} ${bx + 40} ${Y(by + 44)}Q${mx - 40} ${Y(mb + 14)} ${mx + 40} ${Y(mb - 2)}T${kx + 40} ${Y(kb + 54)}T${W + 30} ${Y(kb + 92)}V${Y(hz - 90)}H${bx - 40}z`, '#62bb8c') + p(`M${mx - 90} ${Y(mb - 30)}Q${mx} ${Y(mb + 12)} ${mx + 90} ${Y(mb - 26)}T${W + 30} ${Y(kb + 60)}V${Y(kb - 100)}H${mx - 90}z`, '#7dc77c', .7)
      + many(6, i => l(`M${f1(mx + 86 + i * 15)} ${Y(kb + 8)}q${8 + i * 2}-22 ${20 + i * 5}-${30 + i * 2}`, 'rgba(255,253,246,.28)', 3))
      + many(4, i => tree(W - 14 - i * 27, Y(kb + 78 - i * 1.5), .55, '#6fb045', '#4b8429'))
      + tree(mx - 74, Y(mb - 26), .6) + tree(mx - 98, Y(mb - 38), .46, '#6fb045', '#4b8429') + place(1, 'The economic problem', mx, Y(mb), 1.12, mill(), 0, -166));
    mv(mx, Y(mb + 142), [-114, -114, 228, 228], sails(), 'hb-spin', `width:${px(250)}px;height:${px(250)}px;left:${px(mx - 125)}px;top:${px(Y(mb + 142) - 125)}px;transform-origin:50% 50%`);
    st(-30, Y(kb + 300 * ks), W + 60, 300 * ks + 110, p(`M${bx - 64} ${Y(hz - 34)}Q${bx - 20} ${Y(by + 20)} ${bx + 60} ${Y(by + 18)}Q${mx + 20} ${Y(by + 38)} ${kx - 190} ${Y(kb - 4)}Q${kx} ${Y(kb + 4)} ${W + 30} ${Y(kb - 2)}V${Y(hz - 110)}H${bx - 64}z`, '#3f9f77')
      + p(`M${bx + 4} ${Y(by)}v-22a17 17 0 0 1 34 0v22z`, '#efe3c2') + p(`M${bx + 9} ${Y(by)}v-21a12 12 0 0 1 24 0v21z`, INK)
      + place(4, 'Government', kx, Y(kb - 2), ks, bank(), 0, -286 * ks));
    mv(kx, Y(kb - 2 + 276 * ks), [-3, -46, 56, 50], r(-1.6, -44, 3.2, 48, INK) + `<path class="hb-flag" d="M1-43q12-6 23 0t23 0v22q-12 6-23 0t-23 0z" fill="${RED}"/>`, '', '');
    /* the terrace above the quay: factory and homes */
    const fx = tall ? W - 590 : W - 640, fb = qy + 92, fs = tall ? .8 : .86;
    st(-30, Y(fb + 214), W + 60, 330, p(`M${bx - 84} ${Y(qy + 6)}Q${bx - 60} ${Y(fb - 6)} ${fx + 30} ${Y(fb - 2)}T${W + 30} ${Y(fb + 8)}V${Y(qy - 20)}H${bx - 84}z`, '#2b8a63') + place(3, 'Decision-makers', fx + 8, Y(fb - 6), fs, factory(), 114, -216 * fs)
      + many(5, i => tree(W - 372 + i * 20 + (tall ? 16 : 0), Y(fb - 2) + (i % 2) * 5, .62 + (i % 2) * .14, '#3d9a5a', '#2a7a45')) + (tall && W < 700 ? '' : place(5, 'Development', W - 250, Y(fb - 6), .62, town(), 150, -196)));
    [0, 1, 2].forEach(i => mv(fx + 8 + 37 * fs, Y(fb + 198 * fs), [-4, -4, 84, 50], puff(), 'hb-puff', `width:${px(46)}px;height:${px(28)}px;left:${px(fx - 14)}px;top:${px(Y(fb + 198 * fs) - 26)}px;transform-origin:20% 90%;--d:${px(70)}px;--u:${px(-54)}px;animation-delay:${-i * 3}s`));

    /* the quay: the market, the road, the wall and the crane */
    const q0 = tall ? -30 : W - 770, mk = tall ? (W < 700 ? W - 284 : W - 420) : W - 484, ms = tall ? .9 : .96, duo = W < 700;
    open(4);
    st(-30, Y(qy + 250), W + 60, 330 + (tall ? 0 : 60), p(`M${q0} ${Y(qy)}H${W + 30}V${Y(qy - 60)}H${q0}z`, '#eadcbb') + r(q0, Y(qy), W + 60 - q0, 5, '#f8efd8') + r(q0, Y(qy - 14), W + 60 - q0, 38, '#8fa39a') + r(q0, Y(qy - 14), W + 60 - q0, 3, '#7b9087') + many(Math.ceil((W - q0) / 52), i => r(q0 + 24 + i * 52, Y(qy - 31), 28, 3.5, '#f3ead2', 1.5)) + r(q0 - 8, Y(qy - 52), W + 70 - q0, 10, '#f3e7c9') + r(q0, Y(qy - 62), W + 60 - q0, 40, '#b9a57c') + many(Math.ceil((W - q0) / 74), i => r(q0 + 16 + i * 74, Y(qy - 66), 8, 34, WOOD2, 3) + r(q0 + 50 + i * 74, Y(qy - 70), 20, 2, '#9c8860'))
      + place(2, 'Markets', mk, Y(qy - 1), ms, stall(RED, RED2, pile(18, -72, '#ef6a3a', RED) + pile(76, -72, '#8cc152', LEAF2)) + g(148, 0, 1, stall(GREEN, GREEN2, pile(18, -72, GOLD, GOLD2) + r(78, -90, 14, 26, STONE, 2) + r(94, -98, 14, 34, WHITE, 2) + r(110, -88, 12, 24, STONE2, 2))) + (duo ? '' : g(296, 0, 1, stall(BLUE, BLUE2, r(12, -76, 118, 12, WHITE) + many(3, i => p(`M${20 + i * 36} -80q12-13 24-2l8-7v16l-8-6q-12 11-24-1z`, i % 2 ? '#a9cfe0' : '#d6ebf3') + c(26 + i * 36, -82, 1.8, INK))))), (duo ? 144 : 218) * ms, -204)
      + g(mk, Y(qy - 1), ms, person(74, -58, .92, WHITE, '#8a5232', GREEN) + person(214, -58, .92, GOLD, '#d79a6c') + (duo ? '' : person(366, -58, .92, WHITE, '#b9764a', BLUE2)) + many(duo ? 2 : 3, i => r(i * 148, -60, 140, 60, '#b06f35') + r(i * 148 + 106, -60, 34, 60, '#8b5324') + many(3, k => r(i * 148, -45 + k * 15, 140, 2, 'rgba(11,42,32,.22)')) + r(i * 148 - 3, -64, 146, 6, '#c98645'))));
    [[mk + 40, '#7a67b8', '#d79a6c', 0], [mk + 178 * ms, RED, '#8a5232', 1], [mk + 300 * ms, BLUE, '#d79a6c', 2]].slice(0, duo ? 2 : 3).forEach(([x, f, k, i]) => mv(x, Y(qy - 9), [-16, -64, 32, 66], person(0, 0, 1.02, f, k), 'hb-walk', `--d:${px([64, -58, 76][i])}px;animation-delay:${-i * 5}s`));

    mv(W + 40, Y(qy - 34), [-10, -60, 114, 62], truck(), 'hb-truck');
    open(5);
    const cx0 = tall ? 122 : W - 744, cw0 = 84, top = qy + (tall ? 172 : 134), wl = tall ? 62 : 46, sx = tall ? 8 : Math.max(14, W - 1240), ss = tall ? (W < 700 ? .84 : 1) : Math.min(1.04, (cx0 - 26 - sx) / 428);
    if (tall) st(-20, Y(top + 120), 480, top + 160 - qy, `<g transform="translate(${2 * cx0 - 18} 0) scale(-1 1)">${craneArt(cx0, Y(qy - 46), Y(top), cw0, 226, 6)}</g>`);
    else st(cx0 - 340, Y(top + 120), 540, top + 170 - qy, craneArt(cx0, Y(qy - 46), Y(top), cw0, 286, 62));
    if (sx > 190) [[sx - 96, hz - 40, .8, BLUE], [Math.max(64, sx - 210), hz - 100, 1.2, RED]].forEach(([x, b, q, f], i) => mv(x, Y(b), [-34, -78, 68, 84], boat(f), 'hb-ship', `width:${px(68 * q)}px;height:${px(84 * q)}px;transform-origin:50% 92%;animation-delay:${-i * 3}s`));
    mv(sx, Y(wl), [-4, -250, 440, 276], ship(), 'hb-ship', `width:${px(440 * ss)}px;height:${px(276 * ss)}px;left:${px(sx - 4)}px;top:${px(Y(wl) - 250 * ss)}px`);
    mv(0, 0, [-8, 0, 16, 1], '', 'hb-rope'); mv(0, 0, [-26, -12, 52, 22], r(-22, -8, 44, 12, INK, 3) + c(-13, 5, 4.5, STONE2) + c(13, 5, 4.5, STONE2), 'hb-trolley');
    mv(0, 0, [-46, -30, 92, 84], l('M0-16L-24-4M0-16L24-4', INK, 2.4) + c(0, -17, 4.5, GOLD) + r(-29, -5, 58, 6, GOLD, 2) + r(12, -5, 17, 6, GOLD2, 2) + `<g class="load">${crate(-27, 1, 54, 26, 2)}</g>`, 'hb-hook');
    rig = { boom: Y(top) + 8, min: tall ? cx0 + 26 : cx0 - 266, max: tall ? cx0 + 236 : cx0 + cw0 + 26, ship: { x: sx + 237 * ss, y: Y(wl) - 143 * ss }, stop: tall ? cx0 + 34 : cx0 - 26, bed: Y(qy - 34) - 46, w: W };
    [[0, wl - 4, 120, 13, '#1f8b92', 17], [1, wl - 24, 160, 15, '#127684', 12], [2, wl - 48, 200, 16, '#0c5d6b', 9]].forEach(([i, b, w, h, f, t]) => b > -10 && st(-60, Y(b) - h, W + 120 + w, b + h + 4, p(wave(-60, Y(b), Math.ceil((W + 120 + w) / w) + 1, w, h, H + 4), f), 'hb-wave" data-w="' + px(w * 2) + '" data-t="' + t));
    if (depth !== null) out.push('</div>');
    out.push('<b class="hb-tip"></b>'); host.innerHTML = out.join('');
    host.querySelectorAll('.hb-wave').forEach(e => { e.style.setProperty('--d', -e.dataset.w + 'px'); e.style.animationDuration = e.dataset.t + 's'; });
    rigUp(); if (window.WOW) WOW.find();
  }
  /* ---------- the crane at work ----------
     It lands the ship's box on the truck, the truck drives off, the next one brings a box for the ship, and so on. The hook hangs
     on its rope and swings when the crane moves. A student can take the hook at any time: the crane then finishes the job. */
  let el = {}, st8 = null, held = null, raf = 0, last = 0, seen = true;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function rigUp() {
    const q = s => host.querySelector(s); el = { rope: q('.hb-rope'), trolley: q('.hb-trolley'), hook: q('.hb-hook'), truck: q('.hb-truck'), slot: q('.hb-ship .slot') };
    const R = rig; st8 = { x: (R.ship.x + R.stop + 66) / 2, h: 70, a: 0, va: 0, vx: 0, hook: 2, slot: -1, load: -1, truck: R.stop, face: 1, job: 'toTruck', wait: 0 };
    el.hook.style.touchAction = 'none'; draw();
    el.hook.addEventListener('pointerdown', e => { held = e.pointerId; el.hook.setPointerCapture(held); host.classList.add('is-held'); e.preventDefault(); move(e); kick(); });
    el.hook.addEventListener('pointermove', e => { if (e.pointerId === held) move(e); });
    const drop = e => { if (e.pointerId !== held) return; held = null; host.classList.remove('is-held'); st8.byHand = true; if (st8.hook >= 0) st8.job = st8.load < 0 && !st8.going && Math.abs(st8.x - rig.stop - 66) < Math.abs(st8.x - rig.ship.x) || st8.slot >= 0 ? 'toTruck' : 'toShip'; };
    el.hook.addEventListener('pointerup', drop); el.hook.addEventListener('pointercancel', drop);
  }
  let aim = null; const move = e => { const b = host.getBoundingClientRect(); aim = [(e.clientX - b.left) / S, (e.clientY - b.top) / S]; };
  const paint = (n, k) => { if (!n || n._k === k) return; n._k = k; n.style.visibility = k < 0 ? 'hidden' : ''; if (k < 0) return; const R = n.querySelectorAll('rect'); R[0].setAttribute('fill', BOXES[k][0]); R[1].setAttribute('fill', BOXES[k][1]); };
  function draw() {
    const z = st8, R = rig, X = z.x + Math.sin(z.a) * z.h, D = R.boom + Math.cos(z.a) * z.h, tf = (n, v) => { n.style.transform = v; };
    tf(el.trolley, `translate(${f1(z.x * S)}px,${f1(R.boom * S)}px)`); tf(el.rope, `translate(${f1(z.x * S)}px,${f1(R.boom * S)}px) rotate(${f1(-z.a * 573) / 10}deg) scaleY(${f1(Math.max(1, (z.h - 14) * S))})`);
    tf(el.hook, `translate(${f1(X * S)}px,${f1(D * S)}px) rotate(${f1(-z.a * 400) / 10}deg)`); tf(el.truck, `translate(${f1((z.truck - R.w - 40 + 46 * (1 - z.face)) * S)}px,0) scaleX(${z.face.toFixed(2)})`);
    paint(el.hook.querySelector('.load'), z.hook); paint(el.slot, z.slot); paint(el.truck.querySelector('.load'), z.load);
  }
  function step(dt) {
    const z = st8, R = rig, tx = R.stop + 66, home = Math.abs(z.truck - R.stop) < 1 && z.face > .98; let gx = z.x, gh = z.h, vmax = 150;
    const onTruck = R.bed - R.boom - 27, onShip = R.ship.y - R.boom - 27, high = 62;
    // where the crane wants to be: over the place, then down to it; it lifts before it travels
    const go = (x, h) => { if (Math.abs(z.x - x) > 5) { gh = high; gx = z.h > high + 26 ? z.x : x; } else { gx = x; gh = Math.abs(z.a) < .05 ? h : Math.max(high, h - 46); } return Math.abs(z.x - x) < 4 && Math.abs(z.h - h) < 2; };
    if (held !== null && aim) { gx = clamp(aim[0], R.min, R.max); gh = clamp(aim[1] - R.boom - 12, 40, Math.max(onTruck, onShip) + 6); vmax = 900;
      // an empty hook lowered onto a box takes it
      if (z.hook < 0) { if (z.slot >= 0 && Math.abs(z.x - R.ship.x) < 22 && z.h > onShip - 8) { z.hook = z.slot; z.slot = -1; z.job = 'toTruck'; } else if (z.load >= 0 && home && Math.abs(z.x - tx) < 22 && z.h > onTruck - 8) { z.hook = z.load; z.load = -1; z.job = 'toShip'; } } }
    else if (z.wait > 0) z.wait -= dt;
    else if (z.job === 'toTruck') { if (home && z.load < 0 ? go(tx, onTruck) : go(tx, high) && false) { z.load = z.hook; z.hook = -1; z.job = 'leave'; z.going = 1; z.wait = .5; if (z.byHand) coins(); z.byHand = false; } }
    else if (z.job === 'toShip') { if (go(R.ship.x, onShip)) { z.slot = z.hook; z.hook = -1; z.job = home && z.load < 0 ? 'fetch' : 'await'; z.wait = .8; if (z.byHand) coins(); z.byHand = false; } }
    else if (z.job === 'leave' || z.job === 'await') { go((tx + R.ship.x) / 2, high); if (z.job === 'await' && home) { if (z.load < 0) z.job = 'fetch'; else { z.going = 1; z.job = 'leave'; } } }
    else if (z.job === 'take') { if (go(tx, onTruck)) { z.hook = z.load; z.load = -1; z.job = 'toShip'; z.wait = .4; } }
    else if (z.job === 'fetch') { if (go(R.ship.x, onShip)) { z.hook = z.slot; z.slot = -1; z.job = 'toTruck'; z.wait = .4; } }
    // the truck: off to the right with its box, then the next one comes in with a box for the ship
    if (z.going === 1 && z.wait <= .1) { if (z.face > -1) z.face = Math.max(-1, z.face - dt * 3.4); else { z.v = Math.min(170, (z.v || 0) + dt * 90); z.truck += z.v * dt; if (z.truck > R.w + 130) { z.going = 2; z.face = 1; z.v = 0; z.load = (z.load + 1 + (Date.now() % 3)) % 5; z.truck = R.w + 160; } } }
    else if (z.going === 2) { const d = z.truck - R.stop; z.truck -= clamp(d * 1.1, 6, 150) * dt; if (z.truck <= R.stop + .5) { z.truck = R.stop; z.going = 0; if (z.job === 'leave') z.job = 'take'; } }
    // the trolley and the rope, eased; the load swings with every change of speed
    const px0 = z.vx, want = clamp((gx - z.x) * (held !== null ? 9 : 2.2), -vmax, vmax); z.vx += clamp(want - z.vx, -dt * (held !== null ? 4200 : 190), dt * (held !== null ? 4200 : 190)); z.x = clamp(z.x + z.vx * dt, R.min, R.max);
    z.h += clamp((gh - z.h) * (held !== null ? 10 : 2.4), -vmax * .8, vmax * .8) * dt;
    const acc = dt ? (z.vx - px0) / dt : 0; z.va += (-(420 / Math.max(60, z.h)) * z.a * 2.2 - acc / Math.max(90, z.h) * .55 - z.va * 1.5) * dt; z.a = clamp(z.a + z.va * dt, -.62, .62);
  }
  function coins() {
    const z = st8; for (let i = 0; i < 6; i++) { const n = document.createElement('i'); n.className = 'hb-coin'; n.style.cssText = `left:${f1(z.x * S)}px;top:${f1((rig.boom + z.h) * S)}px;--x:${(i - 2.5) * 26 * S}px;--y:${-(70 + (i * 37) % 50) * S}px;animation-delay:${i * 40}ms`; el.hook.parentNode.append(n); setTimeout(() => n.remove(), 1500); }
  }
  function loop(now) { raf = 0; if (!seen || document.hidden || !host.clientWidth || !st8) return; const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; step(dt); draw(); kick(); }
  const kick = () => { if (!raf && !(calm && held === null)) { raf = requestAnimationFrame(loop); } };
  const tip = e => { const a = e.target.closest && e.target.closest('a[data-name]'), n = host.querySelector('.hb-tip'); if (!n) return; n.classList.toggle('is-on', !!a); if (!a) return; const [x, y] = a.dataset.at.split(','); n.textContent = a.dataset.name; n.style.left = x + 'px'; n.style.top = y + 'px'; };
  host.addEventListener('pointerover', e => { if (e.pointerType === 'mouse') tip(e); }); host.addEventListener('pointerleave', tip);
  let t = 0; build();
  if (window.WOW) WOW.on(on => { seen = on; last = performance.now(); if (on) kick(); }); document.addEventListener('visibilitychange', () => { last = performance.now(); kick(); });
  kick();
  new ResizeObserver(() => { clearTimeout(t); t = setTimeout(build, 120); }).observe(host);
})();
