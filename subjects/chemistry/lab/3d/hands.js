/* First-person hands: two gloved hands on lab-coat sleeves, fixed to the camera.
   The right hand does the work: it rises when something is in reach, points when you press a control, and grips what you carry. */
import * as THREE from '../../../../since-1958/vendor/three/three.module.js';

export function makeHands(camera) {
  const root = new THREE.Group(); camera.add(root);
  const glove = new THREE.MeshPhysicalMaterial({ color: 0x3d7fd6, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.4 });
  const coat = new THREE.MeshStandardMaterial({ color: 0xf3f4f6, roughness: 0.92 });
  const seg = (r, len) => { const g = new THREE.CapsuleGeometry(r, len, 6, 12); g.rotateX(-Math.PI / 2); g.translate(0, 0, -(len / 2 + r * 0.4)); return g; };

  function build(side) {              // side 1 = right, -1 = left. Fingers point along -z, the palm faces down.
    const g = new THREE.Group(), curls = [];
    const palm = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), glove); palm.scale.set(0.043, 0.017, 0.05); g.add(palm);
    [[-0.03, 0.03], [-0.01, 0.037], [0.011, 0.035], [0.031, 0.027]].forEach(([x, len], i) => {
      const a = new THREE.Group(); a.position.set(x * side, 0, -0.04); a.rotation.y = -x * side * 4;
      a.add(new THREE.Mesh(seg(0.0088, len), glove));
      const b = new THREE.Group(); b.position.z = -(len + 0.006); b.add(new THREE.Mesh(seg(0.0082, len * 0.85), glove)); a.add(b);
      g.add(a); curls.push([a, b, i === 0 ? 'index' : 'rest']);
    });
    const t = new THREE.Group(); t.position.set(-0.04 * side, -0.002, -0.005); t.rotation.y = 0.75 * side;
    t.add(new THREE.Mesh(seg(0.0105, 0.026), glove));
    const t2 = new THREE.Group(); t2.position.z = -0.032; t2.add(new THREE.Mesh(seg(0.0095, 0.022), glove)); t.add(t2); g.add(t); curls.push([t, t2, 'thumb']);
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.031, 0.07, 20), glove); cuff.rotation.x = Math.PI / 2; cuff.position.z = 0.075; g.add(cuff);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.036, 0.75, 20), coat); arm.rotation.x = Math.PI / 2; arm.position.z = 0.11 + 0.375; g.add(arm);
    const hem = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.006, 8, 20), coat); hem.position.z = 0.112; g.add(hem);
    g.traverse(m => { m.frustumCulled = false; });
    const setCurl = (c, index = c) => curls.forEach(([a, b, kind]) => {
      const v = kind === 'index' ? index : c;
      if (kind === 'thumb') { a.rotation.x = -v * 0.35; b.rotation.y = v * 0.7 * side; }
      else { a.rotation.x = -v * 1.25; b.rotation.x = -v * 1.35; }
    });
    root.add(g); return { g, setCurl, side, curl: 0.4, index: 0.4 };
  }
  const R = build(1), L = build(-1);
  let restX = 0.25;
  const rest = s => ({ pos: new THREE.Vector3(restX * s, -0.27, -0.42), rot: new THREE.Euler(0.45, 0.3 * s, -0.7 * s, 'YXZ') });
  const qTmp = new THREE.Quaternion(), vTmp = new THREE.Vector3(), eTmp = new THREE.Euler(0, 0, 0, 'YXZ');
  [R, L].forEach(h => { const r = rest(h.side); h.g.position.copy(r.pos); h.g.quaternion.setFromEuler(r.rot); });
  let poke = 0, pokeAt = new THREE.Vector3(), bob = 0;

  /* aim the hand from the shoulder at a point in front of the camera */
  function aim(h, target, roll) {
    const sh = vTmp.set(0.34 * h.side, -0.5, 0.1), dir = target.clone().sub(sh), len = dir.length();
    dir.normalize(); if (len > 1.05) target = sh.clone().addScaledVector(dir, 1.05);
    eTmp.set(Math.asin(Math.max(-1, Math.min(1, dir.y))), Math.atan2(-dir.x, -dir.z), roll);
    return { pos: target, q: qTmp.setFromEuler(eTmp) };
  }
  return {
    root,
    /* keep both hands inside a narrow (phone) view */
    setAspect(a) { restX = Math.max(0.1, Math.min(0.25, 0.2 * a)); },
    /* point at something (camera-space point), then come back */
    poke(p) { pokeAt.copy(p); poke = 0.42; },
    /* mode: 'idle' | 'ready' | 'hold'; target: camera-space point the right hand goes to while holding */
    update(dt, mode, target, moving) {
      const k = 1 - Math.exp(-dt * 12);
      bob += dt * (moving ? 9 : 1.6);
      root.position.y = Math.sin(bob) * (moving ? 0.007 : 0.0025);
      root.position.x = Math.cos(bob * 0.5) * (moving ? 0.004 : 0);
      const r = rest(1); let pos = r.pos, q = qTmp.setFromEuler(r.rot), curl = 0.42, index = 0.42;
      if (poke > 0) {
        poke -= dt; const a = aim(R, pokeAt.clone(), -0.25), t = Math.sin(Math.max(0, 1 - Math.abs(poke / 0.42 * 2 - 1)) * Math.PI / 2);
        pos = r.pos.clone().lerp(a.pos, t * 0.92); q = a.q; curl = 0.85; index = 0.05;
      } else if (mode === 'hold' && target) { const a = aim(R, target.clone(), -1.25); pos = a.pos; q = a.q; curl = 0.72; index = 0.72; }
      else if (mode === 'ready') { pos = new THREE.Vector3(restX * 0.8, -0.2, -0.5); eTmp.set(0.3, 0.25, -0.95); q = qTmp.setFromEuler(eTmp); curl = 0.22; index = 0.22; }
      R.g.position.lerp(pos, k); R.g.quaternion.slerp(q, k);
      R.curl += (curl - R.curl) * k; R.index += (index - R.index) * k; R.setCurl(R.curl, R.index);
      L.g.position.lerp(rest(-1).pos, k); L.setCurl(0.42);
    }
  };
}
