/* Blueprint hero: a desk lamp drawn live with three.js (../three.min.js). It turns slowly, explodes into its parts with
   numbered balloons like a working drawing, then puts itself back together. The parts list beside it (a bill of
   materials) names each part, its material and how it is made; the part being described glows orange.
   Light on purpose: one draw per frame at up to 30 frames a second, nothing drawn while the hero is off screen or the tab
   is hidden, and a still exploded view for people who ask for reduced motion.
   DTHero.mount(host) → stop(). host holds canvas.hero-gl, .hero-balloons, [data-bom] rows and [data-hero] buttons. */
(function () {
  'use strict';
  const PARTS = [
    { no: 1, name: 'Base', mat: 'Oak (hardwood)', how: 'CNC routed, Danish oil finish', why: 'Heavy and stable, so the lamp does not tip; attractive grain.' },
    { no: 2, name: 'Rocker switch', mat: 'ABS', how: 'Injection moulded', why: 'Tough, rigid electrical insulator with a glossy self-finish.' },
    { no: 3, name: 'Lower arm', mat: 'Aluminium tube', how: 'Cut, drilled, anodised', why: 'Light and corrosion resistant; the cable runs inside the tube.' },
    { no: 4, name: 'Hinge knuckles', mat: 'Brass', how: 'Turned on a lathe', why: 'Machines well, resists wear in the moving joint.' },
    { no: 5, name: 'Upper arm', mat: 'Aluminium tube', how: 'Cut, drilled, anodised', why: 'Low density keeps the weight off the hinge.' },
    { no: 6, name: 'Shade', mat: 'Mild steel sheet', how: 'Spun, powder coated', why: 'Formed in one piece; the coating stops rust and adds colour.' },
    { no: 7, name: 'LED lamp', mat: 'Polycarbonate diffuser', how: 'Injection moulded', why: 'Impact resistant and heat resistant; spreads the light.' },
    { no: 8, name: 'Feet × 4', mat: 'Synthetic rubber', how: 'Compression moulded', why: 'Grip the desk and stop scratches.' },
  ];
  function mount(host) {
    const T = window.THREE, canvas = host.querySelector('canvas.hero-gl'), balloons = host.querySelector('.hero-balloons');
    const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!T || !canvas) { host.classList.add('no-gl'); return () => { }; }
    let R; try { R = new T.WebGLRenderer({ canvas, antialias: (window.devicePixelRatio || 1) < 2, alpha: true, powerPreference: 'low-power' }); } catch (e) { host.classList.add('no-gl'); return () => { }; }
    R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5)); if ('outputEncoding' in R) R.outputEncoding = T.sRGBEncoding;
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, 1, 400);
    scene.add(new T.HemisphereLight(0xffffff, 0xb9d3f2, 0.95));
    const sun = new T.DirectionalLight(0xffffff, 0.75); sun.position.set(18, 30, 26); scene.add(sun);
    const rim = new T.DirectionalLight(0xcfe4ff, 0.35); rim.position.set(-20, 12, -18); scene.add(rim);
    const M = (color, o = {}) => new T.MeshStandardMaterial(Object.assign({ color, roughness: 0.55, metalness: 0.1 }, o));
    const MAT = { oak: M(0xc8955a, { roughness: 0.75 }), abs: M(0x15365c, { roughness: 0.35 }), alu: M(0xc3cfdb, { metalness: 0.55, roughness: 0.32 }), brass: M(0xd2a64a, { metalness: 0.7, roughness: 0.3 }), shade: M(0xf08a24, { roughness: 0.45, metalness: 0.15, side: T.DoubleSide }), led: M(0xffe39a, { emissive: 0xffc04d, emissiveIntensity: 0.55, roughness: 0.3 }), rubber: M(0x24364d, { roughness: 0.9 }) };
    const INK = new T.LineBasicMaterial({ color: 0x0d2a4a, transparent: true, opacity: 0.5 });
    const lamp = new T.Group(); scene.add(lamp);
    const meshes = [];   // { obj, part, home, dir }
    function add(geo, mat, part, pos, dir, quat) {
      const g = new T.Group(), m = new T.Mesh(geo, mat); g.add(m); g.add(new T.LineSegments(new T.EdgesGeometry(geo, 28), INK));
      g.position.copy(pos); if (quat) g.quaternion.copy(quat); lamp.add(g); meshes.push({ obj: g, mesh: m, part, home: pos.clone(), dir: new T.Vector3(...dir) }); return g;
    }
    const V = (x, y, z) => new T.Vector3(x, y, z), UP = V(0, 1, 0);
    const along = (a, b) => new T.Quaternion().setFromUnitVectors(UP, b.clone().sub(a).normalize());
    const zAxis = new T.Quaternion().setFromAxisAngle(V(1, 0, 0), Math.PI / 2);
    // the lamp, in centimetres
    add(new T.BoxGeometry(17, 2.4, 11), MAT.oak, 1, V(0, 1.2, 0), [0, -3, 0]);
    add(new T.BoxGeometry(2.4, 0.9, 1.8), MAT.abs, 2, V(5.2, 2.85, 2.4), [1, 3.5, 4]);
    const P0 = V(-4.8, 3.6, 0), P1 = V(-1.8, 16.5, 0), P2 = V(8.2, 21, 0), d = V(0.42, -1, 0).normalize();
    add(new T.CylinderGeometry(0.5, 0.5, P0.distanceTo(P1), 18), MAT.alu, 3, P0.clone().add(P1).multiplyScalar(0.5), [-4, 0.5, 3], along(P0, P1));
    add(new T.CylinderGeometry(1.25, 1.25, 1.8, 22), MAT.brass, 4, P0.clone(), [-2, 0.5, -5], zAxis);
    add(new T.CylinderGeometry(0.95, 0.95, 1.6, 22), MAT.brass, 4, P1.clone(), [-1, 2.5, -5], zAxis);
    add(new T.CylinderGeometry(0.45, 0.45, P1.distanceTo(P2), 18), MAT.alu, 5, P1.clone().add(P2).multiplyScalar(0.5), [0.5, 4, 3], along(P1, P2));
    const shadeQ = new T.Quaternion().setFromUnitVectors(UP, d.clone().negate());
    add(new T.CylinderGeometry(1.4, 4.4, 5.6, 28, 1, true), MAT.shade, 6, P2.clone().add(d.clone().multiplyScalar(2.9)), [4.5, 2.5, 0], shadeQ);
    add(new T.CylinderGeometry(1.4, 1.4, 0.5, 28), MAT.shade, 6, P2.clone().add(d.clone().multiplyScalar(0.2)), [4.5, 2.5, 0], shadeQ);
    add(new T.SphereGeometry(1.45, 24, 16), MAT.led, 7, P2.clone().add(d.clone().multiplyScalar(4.2)), [3, -6.5, 0]);
    [[-7, -4], [7, -4], [-7, 4], [7, 4]].forEach(([x, z]) => add(new T.CylinderGeometry(0.9, 0.9, 0.5, 18), MAT.rubber, 8, V(x, -0.25, z), [x * 0.15, -6, z * 0.25]));
    // a blueprint grid under the lamp and a soft shadow
    const grid = new T.GridHelper(64, 32, 0x1f6fd1, 0x8db8e8); grid.position.y = -0.6; grid.material.transparent = true; grid.material.opacity = 0.32; scene.add(grid);
    const sc = document.createElement('canvas'); sc.width = sc.height = 128; const sg = sc.getContext('2d'), rg = sg.createRadialGradient(64, 64, 4, 64, 64, 62); rg.addColorStop(0, 'rgba(13,42,74,.32)'); rg.addColorStop(1, 'rgba(13,42,74,0)'); sg.fillStyle = rg; sg.fillRect(0, 0, 128, 128);
    const shadow = new T.Mesh(new T.PlaneGeometry(30, 22), new T.MeshBasicMaterial({ map: new T.CanvasTexture(sc), transparent: true, depthWrite: false })); shadow.rotation.x = -Math.PI / 2; shadow.position.y = -0.55; scene.add(shadow);
    lamp.position.set(-1.5, 0, 0);
    // balloons: one per part, placed on the part's centre once the lamp has come apart
    balloons.innerHTML = PARTS.map(p => `<span class="balloon" data-no="${p.no}" aria-hidden="true"><span class="ld"></span><b>${p.no}</b><i>${p.name}</i></span>`).join('');
    const B = [...balloons.children], rows = [...host.querySelectorAll('[data-bom]')], btnEx = host.querySelector('[data-hero="explode"]'), btnTurn = host.querySelector('[data-hero="turn"]'), cap = host.querySelector('.hero-say');
    let W = 0, H = 0;
    function size() { W = canvas.clientWidth || 600; H = canvas.clientHeight || 400; R.setSize(W, H, false); cam.aspect = W / H; const far = Math.max(62, 60 / (W / H)) * 1.18; /* the exploded lamp, with its balloons, fills the stage at any shape */ cam.position.set(0, 18, far); cam.lookAt(0.5, 11.5, 0); cam.updateProjectionMatrix(); wake(); }
    // the cycle: together → apart → (hold, each part in turn) → together
    const CYCLE = { hold: 2.6, open: 1.7, show: PARTS.length * 1.15, close: 1.6 }, LEN = CYCLE.hold + CYCLE.open + CYCLE.show + CYCLE.close;
    let clock = still ? CYCLE.hold + CYCLE.open + 0.01 : 0.8, spin = 0.55, turning = !still, auto = !still, manual = 0, hot = -1, pick = 0, dirty = true, visible = true, raf = 0, last = 0, lastDraw = 0, dead = false;
    const ease = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
    function explodeAt(c) { if (c < CYCLE.hold) return 0; c -= CYCLE.hold; if (c < CYCLE.open) return ease(c / CYCLE.open); c -= CYCLE.open; if (c < CYCLE.show) return 1; c -= CYCLE.show; return 1 - ease(c / CYCLE.close); }
    const centre = new T.Vector3(), mid = new T.Vector3();
    function setHot(n) {
      if (n === hot) return; hot = n;
      meshes.forEach(x => { const m = x.mesh.material; if (x.part === n) { if (!x.keep) x.keep = { e: m.emissive.getHex(), i: m.emissiveIntensity }; m.emissive.setHex(0xf08a24); m.emissiveIntensity = x.part === 7 ? 0.9 : 0.42; } else if (x.keep) { m.emissive.setHex(x.keep.e); m.emissiveIntensity = x.keep.i; x.keep = null; } });
      rows.forEach(r => r.classList.toggle('is-hot', +r.dataset.bom === n)); B.forEach(b => b.classList.toggle('is-hot', +b.dataset.no === n));
      if (cap) { const p = PARTS[n - 1]; cap.innerHTML = p ? `<b>${p.no} · ${p.name}</b> ${p.mat}. ${p.why}` : 'A desk lamp, drawn the way a designer would: eight parts, five materials, six processes.'; }
    }
    // the frame loop stops while the lamp is off screen, the tab is hidden or nothing moves; wake() starts it again
    function wake() { dirty = true; if (!raf && !dead && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } }
    function frame(now) {
      raf = 0; if (dead || !visible || document.hidden) return;
      const dt = Math.min(0.25, (now - last) / 1000 || 0); last = now;
      if (auto) clock = (clock + dt) % LEN;
      if (turning) spin += dt * 0.32;
      const target = btnEx && btnEx.getAttribute('aria-pressed') === 'true' ? 1 : 0, animating = auto || turning || Math.abs(manual - target) > 0.002;
      if (!animating && !dirty) return;
      raf = requestAnimationFrame(frame);
      if (now - lastDraw < 33 && !dirty) return; lastDraw = now; dirty = false;
      if (!auto) { manual += (target - manual) * Math.min(1, dt * 5 || 1); if (Math.abs(target - manual) < 0.003) manual = target; }
      const e = auto ? explodeAt(clock) : manual;
      for (const x of meshes) x.obj.position.copy(x.home).addScaledVector(x.dir, e);
      lamp.rotation.y = Math.sin(spin) * 0.55 - 0.15;
      R.render(scene, cam);
      // each part named in turn while the lamp is apart
      if (auto) { const c = clock - CYCLE.hold - CYCLE.open; setHot(pick || (c >= 0 && c < CYCLE.show ? 1 + Math.floor(c / 1.15) : 0)); }
      const show = e > 0.55 ? (e - 0.55) / 0.45 : 0;
      // each balloon sits a little way out from its part, joined to it by a leader line, so it never hides the part
      if (show > 0) { mid.set(0, 11, 0).applyMatrix4(lamp.matrixWorld).project(cam); }
      const mx = (mid.x * 0.5 + 0.5) * W, my = (-mid.y * 0.5 + 0.5) * H;
      for (const b of B) {
        if (show <= 0) { if (b.style.opacity !== '0') b.style.opacity = '0'; continue; }
        const n = +b.dataset.no, x = meshes.find(m => m.part === n); x.obj.getWorldPosition(centre); centre.project(cam);
        const sx = (centre.x * 0.5 + 0.5) * W, sy = (-centre.y * 0.5 + 0.5) * H; let dx = sx - mx, dy = sy - my; const L = Math.hypot(dx, dy) || 1, off = Math.min(46, W * 0.07); dx = dx / L * off; dy = dy / L * off - 8;
        b.style.transform = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px)`; b.style.opacity = show.toFixed(2);
        b.style.setProperty('--dx', dx.toFixed(1) + 'px'); b.style.setProperty('--dy', dy.toFixed(1) + 'px'); b.style.setProperty('--len', Math.hypot(dx, dy).toFixed(1) + 'px'); b.style.setProperty('--ang', Math.atan2(dy, dx).toFixed(3) + 'rad'); b.classList.toggle('is-left', dx < 0);
      }
    }
    // the parts list and the two buttons
    const onRow = e => { const r = e.target.closest('[data-bom]'); if (!r) return; pick = +r.dataset.bom; setHot(pick); if (auto && explodeAt(clock) < 1) clock = CYCLE.hold + CYCLE.open + 0.01; wake(); };
    const offRow = () => { pick = 0; if (!auto) setHot(0); wake(); };
    host.addEventListener('mouseover', onRow); host.addEventListener('focusin', onRow); host.addEventListener('mouseleave', offRow); host.addEventListener('focusout', e => { if (!host.contains(e.relatedTarget)) offRow(); });
    if (btnEx) btnEx.addEventListener('click', () => { const on = btnEx.getAttribute('aria-pressed') !== 'true'; if (auto) manual = explodeAt(clock); auto = false; btnEx.setAttribute('aria-pressed', on); btnEx.textContent = on ? 'Put it together' : 'Explode it'; setHot(0); wake(); });
    if (btnTurn) btnTurn.addEventListener('click', () => { turning = !turning; btnTurn.setAttribute('aria-pressed', !turning); btnTurn.textContent = turning ? 'Stop turning' : 'Turn'; wake(); });
    if (btnTurn && still) { btnTurn.textContent = 'Turn'; btnTurn.setAttribute('aria-pressed', 'true'); }
    if (btnEx && still) { btnEx.setAttribute('aria-pressed', 'true'); btnEx.textContent = 'Put it together'; manual = 1; }
    const ro = window.ResizeObserver ? new ResizeObserver(size) : null; if (ro) ro.observe(canvas); else addEventListener('resize', size);
    const io = window.IntersectionObserver ? new IntersectionObserver(es => { visible = es[0].isIntersecting; wake(); }) : null; if (io) io.observe(canvas);
    const vis = () => wake(); document.addEventListener('visibilitychange', vis);
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); host.classList.add('no-gl'); });
    size(); setHot(0); wake();
    return () => { dead = true; cancelAnimationFrame(raf); if (ro) ro.disconnect(); if (io) io.disconnect(); document.removeEventListener('visibilitychange', vis); scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); }); R.dispose(); try { R.forceContextLoss(); } catch (e) { } };
  }
  window.DTHero = { mount, PARTS };
})();
