/* Fresh Practical: finding your way. The map (a small one in the corner, a big one on M), the first-visit tips
   and the slow look round the room behind the first screen. Click a place on the map and you walk there. */
(function () {
  'use strict';
  const W = window.WORLD, L = window.LAB, D = document, $ = s => D.querySelector(s); if (!W || W.noGL || !L) return;
  const { ROOM, me } = W, BIO = window.ROOM_IS.subject === 'biology', stage = $('#stage'), w = ROOM.x1 - ROOM.x0, d = ROOM.z1 - ROOM.z0;
  const X = x => ((x - ROOM.x0) / w * 100).toFixed(2), Z = z => ((z - ROOM.z0) / d * 100).toFixed(2);

  /* ---------------- the places ---------------- */
  // box: where it is drawn (x0, x1, z0, z1). to: where you stand, and what you look at
  const S = W.STORE, A = W.KIT, side = b => (me.x < b.x ? -1 : 1);
  const PLACES = [
    { n: window.ROOM_IS.store, s: 'Store', k: 'v', box: [ROOM.x0, S.x + 13, S.z0, S.z1], to: () => [S.x + 17, (S.z0 + S.z1) / 2, S.x, 14] },
    { n: 'Apparatus', s: 'Apparatus', box: [A.x0 + 13, A.x1, A.z - 12, ROOM.z1], to: () => [(A.x0 + A.x1) / 2, A.z - 16, null, 13] },
    { n: BIO ? 'Living things' : 'Fume cupboards', s: BIO ? 'Plants' : 'Fume', box: [25, 54, ROOM.z0, ROOM.z0 + 12], to: () => [39.5, ROOM.z0 + 17, null, 13] },
  ].concat(W.BENCH.map((b, i) => ({ n: `Bench ${i + 1}`, s: String(i + 1), k: 'b', box: [b.x - 6.5, b.x + 6.5, -16, 22], to: () => [b.x + side(b) * 11, b.z, b.x, 10] })),
    [{ n: 'Hallway', s: 'Door', k: 'd', box: [40, 60, ROOM.z1 - 12, ROOM.z1], to: () => [49, ROOM.z1 - 12, 49, 13] }]);
  function go(i) { const p = PLACES[i]; if (!p) return; const [x, z, fx, y] = p.to(); W.walkTo(x, z, 0.6, W.V(fx == null ? x : fx, y, fx == null ? (z > 0 ? ROOM.z1 : ROOM.z0) : p.k === 'd' ? ROOM.z1 : z)); }
  const plan = big => `<div class="m-room"><i class="m-desk" style="left:${X(-10)}%;top:${Z(-38)}%;width:${20 / w * 100}%;height:${6 / d * 100}%"></i>` + PLACES.map((p, i) => `<button type="button" class="m-${p.k || 'z'}" data-p="${i}" aria-label="Walk to: ${p.n}" title="${p.n}" style="left:${X(p.box[0])}%;top:${Z(p.box[2])}%;width:${((p.box[1] - p.box[0]) / w * 100).toFixed(2)}%;height:${((p.box[3] - p.box[2]) / d * 100).toFixed(2)}%"><span>${!big ? p.s : p.k === 'b' ? `<i>Bench </i>${p.s}` : p.n}</span>${big ? `<kbd class="k-desk">${i + 1}</kbd>` : ''}</button>`).join('') + '<b class="m-to" hidden></b><b class="m-me"></b></div>';

  const small = $('#map'), big = $('#mapD'), bigIn = $('#mapB'); small.innerHTML = plan(false); bigIn.innerHTML = plan(true);
  const pick = e => { const b = e.target.closest('[data-p]'); if (b) { if (big.open) big.close(); go(+b.dataset.p); $('#scene').focus({ preventScroll: true }); } };
  small.addEventListener('click', pick); bigIn.addEventListener('click', pick);
  const open = () => { if (big.open) return big.close(); L.free(); big.showModal(); last = ''; W.kick(); };
  $('#bMap').addEventListener('click', open); L.keys.KeyM = open;
  big.addEventListener('keydown', e => { const n = /^Digit([1-9])$/.exec(e.code); if (n && PLACES[n[1] - 1]) { e.preventDefault(); big.close(); go(n[1] - 1); } else if (e.code === 'KeyM') { e.preventDefault(); big.close(); } });
  // you, and what the guide is leading you to
  let last = '';
  W.after.push(() => {
    const t = L.finding(), p = t && t.p, k = `${me.x.toFixed(1)} ${me.z.toFixed(1)} ${me.yaw.toFixed(2)} ${p ? p.x.toFixed(1) + ' ' + p.z.toFixed(1) : ''}`; if (k === last) return; last = k;
    [small, bigIn].forEach(m => { const a = m.querySelector('.m-me'), b = m.querySelector('.m-to'); a.style.left = X(me.x) + '%'; a.style.top = Z(me.z) + '%'; a.style.rotate = -me.yaw + 'rad'; b.hidden = !p; if (p) { b.style.left = X(p.x) + '%'; b.style.top = Z(p.z) + '%'; } });
  });

  /* ---------------- the first visit: three short tips, each ticked off by doing it ---------------- */
  const tip = $('#tip'), KEY = 'fresh:lab3d:tips'; let seen = false; try { seen = !!localStorage.getItem(KEY); } catch (e) { /* private window */ }
  const T = W.coarse ? ['Swipe to look around', 'Push the round stick to walk', 'Tap something on a shelf to take it'] : ['Move the mouse to look around', 'Press <kbd>W</kbd> to walk forward', 'Put the dot on something on a shelf and click to take it'];
  function tips() {
    if (seen || W.TEST && !/tips/.test(location.search)) return; let i = 0, o = Object.assign({}, me), t0 = L.items.length, g0 = L.goggles;
    const show = () => { tip.innerHTML = `<i>${T.map((x, k) => `<u class="${k < i ? 'ok' : k === i ? 'now' : ''}"></u>`).join('')}</i><span>${!W.coarse && i === 0 && !L.locked() ? 'Drag to look around' : T[i]}</span><button type="button" aria-label="Hide the tips">×</button>`; tip.hidden = false; };
    const end = () => { clearInterval(iv); tip.hidden = true; seen = true; try { localStorage.setItem(KEY, '1'); } catch (e) { /* private window */ } };
    const iv = setInterval(() => {
      const ok = i === 0 ? Math.abs(W.angD(o.yaw, me.yaw)) + Math.abs(me.pitch - o.pitch) > 0.35 : i === 1 ? Math.hypot(me.x - o.x, me.z - o.z) > 5 : L.items.length > t0 || L.goggles !== g0;
      if (ok) { i++; o = Object.assign({}, me); if (i >= T.length) { end(); L.toast(W.coarse ? 'You are ready. Tap Map to walk anywhere in one tap.' : 'You are ready. Press M for the map: click a place and you walk there.', 'ok'); } else show(); }
    }, 250); tip.onclick = e => { if (e.target.closest('button')) end(); }; setTimeout(show, 700);
  }

  /* ---------------- behind the first screen: a slow walk past the benches ---------------- */
  const st = $('#start'), P0 = { x: me.x, z: me.z, yaw: me.yaw, pitch: me.pitch }; let t = 0; const LONG = 22;
  if (!st.hidden && !W.reduce && !W.TEST) W.ticks.push(dt => { if (st.hidden || t >= LONG) return false; t += dt; const k = 0.5 - Math.cos(Math.min(1, t / LONG) * Math.PI) / 2; me.x = P0.x - 33 * k; me.yaw = P0.yaw - 0.62 * k; me.pitch = P0.pitch + 0.03 * k; return true; });
  L.began = tips; if (st.hidden) tips(); W.kick(); void stage;
})();
