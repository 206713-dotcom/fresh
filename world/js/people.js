// Small block people for the preview: strolling round the plaza, crossing the bridges, jumping on the Colour Floor.
import { THREE } from './scene.js';

const TOPS = ['#ee8f6b', '#a896e8', '#58bec4', '#7ed6a4', '#f6bb83', '#78a0f0', '#f0c860', '#f08096', '#e4eeb2'], LEGS = ['#2f4a6b', '#3f3660', '#33514a', '#5a4336', '#4b4f63'], SKIN = ['#f2c9a0', '#d99f74', '#a8744f', '#7a5238', '#f7dcbf'], HAIR = ['#2a211d', '#4b3325', '#7a4a2a', '#1d1d26'];
//            size             middle          swings from
const BODY = [
  [[1, 2, 1], [-.5, -1, 0], [0, 2, 0], 1, 'legs'], [[1, 2, 1], [.5, -1, 0], [0, 2, 0], -1, 'legs'],
  [[2, 2, 1], [0, 3, 0], [0, 0, 0], 0, 'top'],
  [[.9, 2, .9], [-1.5, -.9, 0], [0, 3.9, 0], -1, 'skin'], [[.9, 2, .9], [1.5, -.9, 0], [0, 3.9, 0], 1, 'skin'],
  [[1.3, 1.25, 1.3], [0, 4.65, 0], [0, 0, 0], 0, 'skin'], [[1.45, .5, 1.45], [0, 5.3, -.04], [0, 0, 0], 0, 'hair'], [[1.45, .9, .4], [0, 4.85, -.62], [0, 0, 0], 0, 'hair'],
  [[.18, .3, .06], [-.3, 4.7, .67], [0, 0, 0], 0, 'eyes'], [[.18, .3, .06], [.3, 4.7, .67], [0, 0, 0], 0, 'eyes'],
];
const RING = 270, PLAZA = 78, ISLE = 60;

export function people(places) {
  const all = [], rand = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5; return x - Math.floor(x); };
  for (let i = 0; i < 11; i++) all.push({ kind: 'ring', r: 33.6 + rand(i, 1) * 3, at: i / 11 * 6.283 + rand(i, 2) * .4, dir: i % 3 ? 1 : -1, pace: 6 + rand(i, 3) * 3 });
  places.forEach((p, i) => { for (let k = 0; k < (i % 2 ? 1 : 2); k++) all.push({ kind: 'bridge', p, at: rand(i + k * 20, 4), side: k ? 2.2 : -2, pace: 8 + rand(i + k * 9, 5) * 3 }); });
  const jam = places.find((p) => p.id === 'jam');
  for (let i = 0; i < 7; i++) all.push({ kind: 'jam', p: jam, x: -20 + rand(i, 6) * 40, z: -23 + rand(i, 7) * 38, at: rand(i, 8) * 6 });
  const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(), new THREE.MeshStandardMaterial({ roughness: .8 }), all.length * BODY.length), col = new THREE.Color();
  all.forEach((a, i) => BODY.forEach((b, k) => mesh.setColorAt(i * BODY.length + k, col.set({ legs: LEGS[i % 5], top: TOPS[i % 9], skin: SKIN[(i * 3) % 5], hair: HAIR[i % 4], eyes: '#17221f' }[b[4]]))));
  mesh.frustumCulled = false;
  const m = new THREE.Matrix4(), part = new THREE.Matrix4(), turn = new THREE.Matrix4(), up = new THREE.Vector3(0, 1, 0), size = new THREE.Vector3(), q = new THREE.Quaternion(), pos = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
  const place = (a, t) => {                      // where someone stands, which way they face, and how far through a step they are
    if (a.kind === 'ring') { const w = a.at + a.dir * t * a.pace / a.r; return [Math.sin(w) * a.r, .5, Math.cos(w) * a.r, w + a.dir * Math.PI / 2, t * a.pace * .9]; }
    const g = a.p.angle * Math.PI / 180, sin = Math.sin(g), cos = Math.cos(g);
    if (a.kind === 'jam') { const x = a.x + Math.sin(t * .5 + a.at) * 4, z = a.z + Math.cos(t * .4 + a.at) * 4, hop = Math.abs(Math.sin(t * 4.2 + a.at)); return [-sin * RING + x * cos + z * sin, a.p.height + 9.6 + hop * 2.2, -cos * RING - x * sin + z * cos, a.at + t * .7, hop * 3]; }
    const from = PLAZA - 5, to = RING - ISLE + 3, long = to - from, u = (a.at * 2 + t * a.pace / long) % 2, back = u > 1, k = back ? 2 - u : u, r = from + long * k;
    const side = a.side * (back ? -1 : 1);
    return [-sin * r + cos * side, a.p.height * k - Math.sin(k * Math.PI) * 2.4 + .1, -cos * r - sin * side, g + (back ? 0 : Math.PI), t * a.pace * .9];
  };
  const step = (t) => {
    all.forEach((a, i) => {
      const [x, y, z, face, stride] = place(a, t);
      m.compose(pos.set(x, y, z), q.setFromAxisAngle(up, face), one);
      BODY.forEach((b, k) => {
        part.makeTranslation(...b[2]);
        if (b[3]) part.multiply(turn.makeRotationX(Math.sin(stride) * .62 * b[3]));
        part.multiply(turn.makeTranslation(...b[1])).scale(size.set(...b[0])).premultiply(m);
        mesh.setMatrixAt(i * BODY.length + k, part);
      });
    });
    mesh.instanceMatrix.needsUpdate = true;
  };
  step(0);
  return { mesh, step };
}
