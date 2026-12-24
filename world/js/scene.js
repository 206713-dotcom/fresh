// Fresh World: draws the Roblox place's own parts (world.json, written by roblox/build.luau) in the browser.
// The same shapes, colours and words as in the game, so what you see here is what Studio opens.
import * as THREE from 'three';

function wedge() {      // tall at +z, nothing at -z, like a Roblox wedge
  const g = new THREE.BufferGeometry(), v = [];
  const p = { a: [-.5, -.5, -.5], b: [.5, -.5, -.5], c: [.5, -.5, .5], d: [-.5, -.5, .5], e: [-.5, .5, .5], f: [.5, .5, .5] };
  for (const t of ['abc', 'acd', 'dcf', 'dfe', 'aeb', 'bef', 'ade', 'bfc']) for (const k of t) v.push(...p[k]);
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); return g;
}
const shapes = () => [new THREE.BoxGeometry(), wedge(), new THREE.IcosahedronGeometry(.5, 2), new THREE.CylinderGeometry(.5, .5, 1, 20).rotateZ(Math.PI / 2), new THREE.IcosahedronGeometry(.5, 1)];

const FACE = { Back: [0, 0, 1, 0, 0, 0], Front: [0, 0, -1, 0, Math.PI, 0], Left: [-1, 0, 0, 0, -Math.PI / 2, 0], Right: [1, 0, 0, 0, Math.PI / 2, 0], Top: [0, 1, 0, -Math.PI / 2, 0, 0] };
const FONT = { FredokaOne: '700 {s}px Fredoka, "Arial Rounded MT Bold", system-ui', Gotham: '700 {s}px system-ui', GothamSSm: '700 {s}px system-ui', Inconsolata: '600 {s}px ui-monospace, monospace' };
function words(size, face, rows) {
  const w = face === 'Left' || face === 'Right' ? size[2] : size[0], h = face === 'Top' ? size[2] : size[1];
  const k = Math.min(1024 / w, 1024 / h, 48), c = document.createElement('canvas');
  c.width = Math.max(8, Math.round(w * k)); c.height = Math.max(8, Math.round(h * k));
  const x = c.getContext('2d'); x.textBaseline = 'middle';
  for (const [text, rx, ry, rw, rh, colour, font, align, cap] of rows) {
    if (!text) continue;
    const W = rw * c.width, H = rh * c.height;
    let s = cap ? Math.min(H, cap * k) : H, lines;
    for (; s > 5; s *= .94) {                                   // the biggest size that fits, as TextScaled does
      x.font = (FONT[font] || FONT.Gotham).replace('{s}', s);
      lines = [];
      for (const para of text.split('\n')) { let line = ''; for (const word of para.split(' ')) { const t = line ? line + ' ' + word : word; if (line && x.measureText(t).width > W) { lines.push(line); line = word; } else line = t; } lines.push(line); }
      if (lines.length * s * 1.12 <= H * 1.04 && lines.every((l) => x.measureText(l).width <= W)) break;
    }
    x.fillStyle = '#' + colour; x.textAlign = align === 'Left' ? 'left' : 'center';
    lines.forEach((l, i) => x.fillText(l, rx * c.width + (align === 'Left' ? 0 : W / 2), (ry + rh / 2) * c.height + (i - (lines.length - 1) / 2) * s * 1.12));
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
  const f = FACE[face], d = Math.abs(f[0]) ? size[0] : Math.abs(f[1]) ? size[1] : size[2];
  m.position.set(f[0] * (d / 2 + .04), f[1] * (d / 2 + .04), f[2] * (d / 2 + .04)); m.rotation.set(f[3], f[4], f[5]);
  return m;
}
const matrix = (c) => new THREE.Matrix4().set(c[3], c[4], c[5], c[0], c[6], c[7], c[8], c[1], c[9], c[10], c[11], c[2], 0, 0, 0, 1);

// Built a little at a time, so the page never stops answering while it loads.
let since = 0;
const breathe = async () => { if (performance.now() - since > 10) { await new Promise((ok) => setTimeout(ok)); since = performance.now(); } };

// a little grain for grass, stone and wood, worked out from where a point is, so nothing has to be downloaded.
// Left out on phones and tablets, where it would cost more than it shows.
const RICH = !matchMedia('(pointer: coarse)').matches;
function grainy(kind) {
  const m = new THREE.MeshLambertMaterial(), [size, deep] = { 3: ['1.1', '.17'], 4: ['.42', '.2'], 5: ['1.6', '.14'] }[kind];
  m.customProgramCacheKey = () => 'grain' + kind;
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;').replace('#include <project_vertex>', '#include <project_vertex>\nvAt = (modelMatrix * instanceMatrix * vec4(position, 1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vAt; float gh(vec3 p){ p = fract(p * .1031); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
float gn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(mix(gh(i),gh(i+vec3(1,0,0)),f.x),mix(gh(i+vec3(0,1,0)),gh(i+vec3(1,1,0)),f.x),f.y),mix(mix(gh(i+vec3(0,0,1)),gh(i+vec3(1,0,1)),f.x),mix(gh(i+vec3(0,1,1)),gh(i+vec3(1,1,1)),f.x),f.y),f.z); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
diffuseColor.rgb *= 1. + ${deep} * (gn(vAt * ${size}${kind === 5 ? ' * vec3(1., 4., 1.)' : ''}) * 1.5 - .75);`);
  };
  return m;
}

export async function build(parts) {
  since = performance.now(); const signs = [];
  const root = new THREE.Group(), geo = shapes(), groups = new Map(), turning = new Map();
  const add = async (parent, list) => {
    const m4 = new THREE.Matrix4(), col = new THREE.Color();
    const mats = {
      solid: new THREE.MeshLambertMaterial(),
      3: grainy(3), 4: grainy(4), 5: grainy(5),
      neon: new THREE.MeshBasicMaterial(),
      glass: RICH ? new THREE.MeshStandardMaterial({ roughness: .12, metalness: .1, transparent: true, depthWrite: false }) : new THREE.MeshLambertMaterial({ transparent: true, depthWrite: false }),
    };
    const buckets = new Map();
    for (const p of list) {
      if (p[4] > 2 && !RICH) p[4] = 0;
      const see = p[5] > .02, small = p[0] === 2 && Math.max(...p[1]) < 7.5, key = `${small ? 4 : p[0]}|${p[4]}|${see ? p[5].toFixed(1) : 0}|${p[6]}`;
      (buckets.get(key) || buckets.set(key, []).get(key)).push(p);
    }
    for (const [key, ps] of buckets) {
      const [shape, mat, see, shadow] = key.split('|').map(Number);
      let material = mat === 1 ? mats.neon : mat === 2 && see ? mats.glass : mats[mat] || mats.solid;
      if (see) { material = material.clone(); material.transparent = true; material.opacity = 1 - see; material.depthWrite = false; }
      const mesh = new THREE.InstancedMesh(geo[shape], material, ps.length);
      ps.forEach((p, i) => {
        m4.copy(p.m).scale(new THREE.Vector3(...p[1])); mesh.setMatrixAt(i, m4);
        col.set('#' + p[3]); if (mat === 1) col.multiplyScalar(1.12); mesh.setColorAt(i, col);
      });
      mesh.castShadow = !!shadow && !see; mesh.receiveShadow = mat !== 1; mesh.frustumCulled = true; mesh.computeBoundingSphere();
      parent.add(mesh); await breathe();
    }
    for (const p of list) if (p[9]) { const g = new THREE.Group(); g.applyMatrix4(p.m); for (const [face, rows] of p[9]) { const s = words(p[1], face, rows); g.add(s); signs.push(s); await breathe(); } parent.add(g); }
  };
  for (const p of parts) {
    p.m = matrix(p[2]);
    if (p[8]) (turning.get(p[8]) || turning.set(p[8], []).get(p[8])).push(p);
    else (groups.get(p[7]) || groups.set(p[7], []).get(p[7])).push(p);
  }
  for (const [name, list] of groups) { const g = new THREE.Group(); g.name = name; await add(g, list); root.add(g); }
  const spinners = [];
  for (const [name, list] of turning) {                        // things that turn about their first part, and the whale, who goes round the world
    const g = new THREE.Group(), at = name === 'Orbit' ? new THREE.Vector3() : new THREE.Vector3().setFromMatrixPosition(list[0].m), back = new THREE.Matrix4().makeTranslation(-at.x, -at.y, -at.z);
    for (const p of list) p.m = back.clone().multiply(p.m);
    await add(g, list); g.position.copy(at); g.userData.pace = name === 'Orbit' ? .035 : .28; root.add(g); spinners.push(g);
  }
  root.updateMatrixWorld(true);                                 // only the things that turn are worked out again each frame
  root.traverse((o) => { o.matrixAutoUpdate = false; }); for (const g of spinners) g.matrixAutoUpdate = true;
  for (const s of signs) { s.userData.at = new THREE.Vector3().setFromMatrixPosition(s.matrixWorld); s.userData.wide = Math.max(s.geometry.parameters.width, s.geometry.parameters.height); }
  return { root, spinners, signs };
}

export function dusk(scene) {
  const sky = new THREE.Mesh(new THREE.SphereGeometry(2600, 32, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 v; void main(){ v = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec3 v; float h(vec3 p){ return fract(sin(dot(p, vec3(12.9, 78.2, 37.7))) * 43758.5); }
      void main(){ float y = v.y; vec3 c = mix(vec3(1.,.75,.52), vec3(.93,.56,.52), smoothstep(-.02,.15,y)); c = mix(c, vec3(.47,.38,.58), smoothstep(.09,.34,y)); c = mix(c, vec3(.15,.24,.38), smoothstep(.28,.6,y)); c = mix(c, vec3(.04,.10,.16), smoothstep(.5,1.,y));
      c = mix(c, vec3(.62,.46,.60), smoothstep(0.,-.35,y)); float s = dot(normalize(v), normalize(vec3(-.55,.1,-.8))); c += vec3(1.,.55,.25) * (pow(max(s,0.),18.)*.2 + pow(max(s,0.),260.)*.8);
      vec3 q = floor(v*190.); float st = step(.9975, h(q)) * smoothstep(.22,.6,y); c += st*.75; gl_FragColor = vec4(pow(c, vec3(2.2))*1.02, 1.); 
#include <colorspace_fragment>
}` }));
  sky.renderOrder = -1; scene.add(sky);
  scene.fog = new THREE.Fog(new THREE.Color('#dfa79a'), 380, 1900);
  scene.add(new THREE.HemisphereLight('#e4e2f6', '#a8848c', 2.1));
  const sun = new THREE.DirectionalLight('#ffd0a0', 2.7); sun.position.set(-330, 260, -430).multiplyScalar(1);
  sun.position.set(-320, 330, 260); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -.0006; sun.shadow.normalBias = .6;
  Object.assign(sun.shadow.camera, { left: -400, right: 400, top: 400, bottom: -400, near: 10, far: 1300 }); scene.add(sun);
  const rim = new THREE.DirectionalLight('#8fb6c8', .8); rim.position.set(300, 160, -300); scene.add(rim);
  return { sky, sun };
}
export { THREE };
