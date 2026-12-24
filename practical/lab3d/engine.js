/* Fresh Practical: the 3D engine shared by the hallway and the labs (Chemistry, Biology).
   three.js r128 (global THREE). 1 unit = 10 cm, floor at y = 0, bench tops at y = 9, your eyes at y = 16.
   A room file calls W.begin(size), builds with W.kit, then W.go(where you start).
   Everything that never moves is merged into a few meshes, and the sun's shadows are drawn once,
   so the room costs little even on a school laptop. A frame is drawn only while something moves. */
(function () {
  'use strict';
  const T = window.THREE, D = document;
  const W = window.WORLD = {};
  const stage = D.querySelector('#stage'), canvas = D.querySelector('#scene');
  const TEST = W.TEST = /[?&]test\b/.test(location.search);
  const coarse = W.coarse = matchMedia('(pointer: coarse)').matches && !matchMedia('(any-pointer: fine)').matches;
  const reduce = W.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // a filmic curve that keeps colours rich instead of washing them out
  T.ShaderChunk.tonemapping_pars_fragment = T.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }',
    'vec3 CustomToneMapping( vec3 color ) { color *= toneMappingExposure; float l = dot( color, vec3( 0.2126, 0.7152, 0.0722 ) ); color = max( mix( vec3( l ), color, 1.2 ), 0.0 ); return clamp( ( color * ( 2.51 * color + 0.03 ) ) / ( color * ( 2.43 * color + 0.59 ) + 0.14 ), 0.0, 1.0 ); }');
  // Safari before 16 has no roundRect
  const C2 = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype;
  if (C2 && !C2.roundRect) C2.roundRect = function (x, y, w, h, r) { r = Math.min(Array.isArray(r) ? r[0] : r || 0, w / 2, h / 2); this.moveTo(x + r, y); this.arcTo(x + w, y, x + w, y + h, r); this.arcTo(x + w, y + h, x, y + h, r); this.arcTo(x, y + h, x, y, r); this.arcTo(x, y, x + w, y, r); this.closePath(); };
  let renderer = null;
  try { renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: TEST }); } catch (e) { renderer = null; }
  if (!renderer || !renderer.getContext()) { stage.classList.add('no-gl'); W.noGL = true; return; }
  renderer.outputEncoding = T.sRGBEncoding; renderer.toneMapping = T.CustomToneMapping; renderer.toneMappingExposure = 0.6;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;
  W.renderer = renderer;

  const lin = W.lin = h => new T.Color(h).convertSRGBToLinear();
  const V = W.V = (x, y, z) => new T.Vector3(x, y, z);
  const scene = W.scene = new T.Scene(); scene.background = lin(0xdfe9ee);
  const camera = W.camera = new T.PerspectiveCamera(60, 1, 0.15, 400); camera.rotation.order = 'YXZ'; scene.add(camera);

  const ROOM = W.ROOM = { x0: -62, x1: 62, z0: -48, z1: 48, H: 31 };
  // the size of the room
  W.begin = o => { Object.assign(ROOM, o); GX = Math.floor((ROOM.x1 - ROOM.x0) / G); GZ = Math.floor((ROOM.z1 - ROOM.z0) / G); };
  const G = 1.6; let GX = 0, GZ = 0;
  const TOP = W.TOP = 9, EYE = W.EYE = 16;

  /* ---------------- textures ---------------- */
  function tex(w, h, paint, o) {
    const c = D.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d'), w, h);
    const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 4;
    if (o && o.repeat) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(o.repeat[0], o.repeat[1]); }
    return t;
  }
  W.tex = tex;
  // the same "random" every time, so the room always looks the same
  let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const speckle = (g, w, h, n, cols, s) => { for (let i = 0; i < n; i++) { g.fillStyle = cols[(rnd() * cols.length) | 0]; const r = (s || 1) * (0.5 + rnd()); g.fillRect(rnd() * w, rnd() * h, r, r); } };
  const FONT = W.FONT = 'system-ui, "Segoe UI", Roboto, sans-serif';

  /* ---------------- light ---------------- */
  // soft light from the whole room: a small model of it, blurred, which glass and metal reflect
  function environment() {
    const s = new T.Scene(), box = new T.BoxGeometry(1, 1, 1);
    const put = (c, k, x, y, z, w, h, d, side) => { const m = new T.Mesh(box, new T.MeshBasicMaterial({ color: lin(c).multiplyScalar(k), side: side || T.FrontSide })); m.position.set(x, y, z); m.scale.set(w, h, d); s.add(m); };
    put(0xd9ddd6, 0.62, 0, 0, 0, 20, 10, 16, T.BackSide);
    put(0x8f938a, 0.5, 0, -4.9, 0, 19.8, 0.1, 15.8);
    for (let x = -6; x <= 6; x += 4) for (let z = -4; z <= 4; z += 4) put(0xffffff, 5, x, 4.9, z, 2.2, 0.1, 0.8);
    for (let z = -5; z <= 5; z += 3.4) put(0xe8f3ff, 4.2, 9.9, 1.2, z, 0.1, 4.2, 2.6);
    const p = new T.PMREMGenerator(renderer); scene.environment = p.fromScene(s, 0.03).texture; p.dispose();
  }
  environment();
  scene.add(new T.HemisphereLight(0xffffff, 0xb9b6a8, 0.2));
  const sun = new T.DirectionalLight(0xffdcab, 2.9);
  sun.position.set(100, 78, 26); scene.add(sun, sun.target);
  sun.castShadow = true; sun.shadow.mapSize.set(coarse ? 1024 : 2048, coarse ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -72, right: 72, top: 62, bottom: -62, near: 10, far: 260 }); sun.shadow.bias = -0.0012; sun.shadow.normalBias = 0.12; sun.shadow.radius = 2.5;

  /* ---------------- merged building blocks ---------------- */
  const std = W.std = o => new T.MeshStandardMaterial(o);
  const MATS = W.MATS = {
    matte: std({ vertexColors: true, roughness: 0.88, metalness: 0, envMapIntensity: 0.84 }),
    satin: std({ vertexColors: true, roughness: 0.42, metalness: 0, envMapIntensity: 0.84 }),
    metal: std({ vertexColors: true, roughness: 0.3, metalness: 0.85, envMapIntensity: 1.2 }),
  };
  // real wood grain, running along the length of each piece. Anything in one of these colours is made of it
  const WOOD = new Set([0xcdb08a, 0xa98a63, 0xc79a63, 0xa67c49, 0xe0c08a, 0x6a5338, 0x9a6b3c]);
  const grainT = tex(512, 512, (g, a, b) => {
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, a, b); let q = 11; const r = () => (q = (q * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(140,112,84,${0.02 + r() * 0.05})`; g.fillRect(0, r() * b, a, 6 + r() * 34); }
    for (let i = 0; i < 230; i++) { const y = r() * b, k = Math.round(1 + r() * 2), h = r() * 7, p = r() * 6.3; g.strokeStyle = `rgba(${112 + r() * 30},${84 + r() * 22},58,${0.05 + r() * 0.13})`; g.lineWidth = 0.6 + r() * 1.9; g.beginPath(); for (let x = 0; x <= a; x += 16) g.lineTo(x, y + Math.sin(x / a * 6.2832 * k + p) * h); g.stroke(); }
    for (let i = 0; i < 700; i++) { g.fillStyle = 'rgba(92,68,46,.13)'; g.fillRect(r() * a, r() * b, 5 + r() * 16, 1); }
  }, { repeat: [1, 1] }); grainT.anisotropy = 8;
  MATS.wood = std({ color: new T.Color(0.93, 0.98, 1.16), vertexColors: true, map: grainT, roughness: 0.52, metalness: 0, envMapIntensity: 0.8 });
  // glass: clear in the middle, bright where it curves away or catches the light
  MATS.glass = std({ vertexColors: true, transparent: true, opacity: 0.1, roughness: 0.06, metalness: 0, envMapIntensity: 1.5, depthWrite: false, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 });
  MATS.glass.onBeforeCompile = s => {
    s.fragmentShader = s.fragmentShader.replace('#include <dithering_fragment>', `#include <dithering_fragment>
      float rim = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.2);
      float hot = smoothstep(0.93, 1.0, dot(gl_FragColor.rgb, vec3(0.333)));
      gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.30, 0.41, 0.43), rim * 0.75);
      gl_FragColor.a = clamp(opacity + rim * 0.95 + hot * 0.3, 0.0, 0.9);`);
  };
  // join geometries (each with its own matrix and colour) into one
  W.merge = function (list, grain) {
    let nv = 0, ni = 0; list.forEach(p => { nv += p.g.attributes.position.count; ni += p.g.index ? p.g.index.count : p.g.attributes.position.count; });
    const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), col = new Float32Array(nv * 3), idx = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
    let a = 0, b = 0; const v = V(0, 0, 0), nm = new T.Matrix3();
    list.forEach(p => {
      const P = p.g.attributes.position, N = p.g.attributes.normal, c = lin(p.c), m = p.m; if (m) nm.getNormalMatrix(m);
      for (let i = 0; i < P.count; i++) {
        v.fromBufferAttribute(P, i); if (m) v.applyMatrix4(m); v.toArray(pos, (a + i) * 3);
        v.fromBufferAttribute(N, i); if (m) v.applyMatrix3(nm).normalize(); v.toArray(nor, (a + i) * 3);
        col[(a + i) * 3] = c.r; col[(a + i) * 3 + 1] = c.g; col[(a + i) * 3 + 2] = c.b;
      }
      if (p.g.index) for (let i = 0; i < p.g.index.count; i++) idx[b++] = p.g.index.array[i] + a; else for (let i = 0; i < P.count; i++) idx[b++] = a + i;
      a += P.count;
    });
    const g = new T.BufferGeometry();
    if (grain) {
      const uv = new Float32Array(nv * 2); let o = 0;
      list.forEach((p, n) => { p.g.computeBoundingBox(); const s = p.g.boundingBox.getSize(V(0, 0, 0)).toArray(), l = s.indexOf(Math.max(...s)), A = p.g.attributes.position.array, c = p.g.attributes.position.count, k = Math.max(...s) > 4 ? 1 : 2.2; for (let i = 0; i < c; i++) { uv[(o + i) * 2] = A[i * 3 + l] * k / 9 + n * 0.37; uv[(o + i) * 2 + 1] = (A[i * 3 + (l + 1) % 3] + A[i * 3 + (l + 2) % 3]) * k / 5 + n * 0.61; } o += c; });
      g.setAttribute('uv', new T.BufferAttribute(uv, 2));
    }
    g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(nor, 3)); g.setAttribute('color', new T.BufferAttribute(col, 3)); g.setIndex(new T.BufferAttribute(idx, 1));
    return g;
  };
  const _o = new T.Object3D();
  W.mat4 = (x, y, z, rx, ry, rz, sx, sy, sz) => { _o.position.set(x || 0, y || 0, z || 0); _o.rotation.set(rx || 0, ry || 0, rz || 0); _o.scale.set(sx || 1, sy || 1, sz || 1); _o.updateMatrix(); return _o.matrix.clone(); };
  // a box with softly rounded edges, so they catch the light as real ones do
  const softBox = W.softBox = function (w, h, d) {
    const m = Math.min(w, h, d); if (m < 0.09) return new T.BoxGeometry(w, h, d); const r = Math.min(0.09, m * 0.24), g = new T.BoxGeometry(w, h, d, 3, 3, 3), P = g.attributes.position.array, N = g.attributes.normal.array, H = [w / 2, h / 2, d / 2];
    for (let i = 0; i < P.length; i += 3) {
      const e = [0, 0, 0]; let l = 0; for (let k = 0; k < 3; k++) { const v = P[i + k], s = Math.sign(v), out = Math.abs(v) > H[k] * 0.9; P[i + k] = s * (H[k] - r); e[k] = out ? s : 0; l += e[k] * e[k]; } l = Math.sqrt(l);
      for (let k = 0; k < 3; k++) { N[i + k] = e[k] / l; P[i + k] += N[i + k] * r; }
    }
    return g;
  };
  // collects parts and turns them into one mesh per material
  W.Parts = function () {
    const by = { matte: [], satin: [], metal: [], glass: [], wood: [] };
    const P = {
      base: null,     // set to a matrix to place everything that follows
      add(g, m, c, k) { by[WOOD.has(c) && k !== 'glass' && k !== 'metal' ? 'wood' : k || 'matte'].push({ g, m: P.base ? P.base.clone().multiply(m) : m, c }); return P; },
      box(w, h, d, x, y, z, c, k, ry, rz, rx) { return P.add(softBox(w, h, d), W.mat4(x, y, z, rx, ry, rz), c, k); },
      cyl(r1, r2, h, x, y, z, c, k, o) { o = o || {}; return P.add(new T.CylinderGeometry(r1, r2, h, o.n || 16, 1, !!o.open), W.mat4(x, y, z, o.rx, o.ry, o.rz), c, k); },
      ball(r, x, y, z, c, k, sy) { return P.add(new T.SphereGeometry(r, 14, 10), W.mat4(x, y, z, 0, 0, 0, 1, sy || 1, 1), c, k); },
      ring(r, t, x, y, z, c, k, rx) { return P.add(new T.TorusGeometry(r, t, 8, 28), W.mat4(x, y, z, rx == null ? Math.PI / 2 : rx), c, k); },
      lathe(pts, x, y, z, c, k, n) { return P.add(new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), n || 24), W.mat4(x, y, z), c, k); },
      mesh(parent, shadow) { for (const k in by) if (by[k].length) { const m = new T.Mesh(W.merge(by[k], k === 'wood'), MATS[k]); m.castShadow = !!shadow && k !== 'glass'; m.receiveShadow = !!shadow && k !== 'glass'; if (k === 'glass') m.renderOrder = 6; parent.add(m); by[k].forEach(p => p.g.dispose()); } return parent; },
    };
    return P;
  };

  /* ---------------- the room ---------------- */
  const room = W.room = new T.Group(); scene.add(room);
  const solids = W.solids = [];        // [x0, x1, z0, z1]: things you cannot walk through
  const surfaces = W.surfaces = [];    // { x0, x1, z0, z1, y, name, bench? }: places you can put things down
  const C = W.C = { green: 0x203e32, moss: 0x486e57, white: 0xf4f4f0, kick: 0x2d3336, oak: 0xcdb08a, oakD: 0xa98a63, steel: 0xb9c0c4, dark: 0x33393d };
  const plane = (w, h, mat, x, y, z, ry, rx) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.set(rx || 0, ry || 0, 0); room.add(m); return m; };
  const basic = W.basic = o => new T.MeshBasicMaterial(Object.assign({ toneMapped: false }, o));
  const P = W.P = W.Parts();
  // one leaf: a blade that narrows at both ends, folds along the middle and bends over. len, width, bend (0 = straight)
  function leafGeo(len, wid, bend, tip) {
    const n = 7, pos = [], idx = []; let a = 0, x = 0, y = 0;
    for (let i = 0; i <= n; i++) { const u = i / n, w = wid * Math.pow(Math.sin(Math.PI * Math.min(1, 0.06 + 0.94 * Math.pow(u, tip || 0.75))), 0.8) * 0.5; if (i) { a += bend / n; x += Math.sin(a) * len / n; y += Math.cos(a) * len / n; } pos.push(x, y, -w, x - w * 0.35, y - w * 0.1, 0, x, y, w); }
    for (let i = 0; i < n; i++) for (let k = 0; k < 2; k++) { const p = i * 3 + k; idx.push(p, p + 3, p + 1, p + 1, p + 3, p + 4); }
    const c = pos.length / 3; idx.slice().forEach((v, i, q) => idx.push(q[i - i % 3 + 2 - i % 3] + c)); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos.concat(pos), 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }
  // a pot plant. kind 0: broad leaves, 1: long arching leaves, 2: round leaves on stalks, 3: broad leaves with flowers
  function plant(P, x, y, z, s, kind, pot, leaves) {
    const G = [[0x2f7a3c, 0x3f9148, 0x276a35], [0x5f9e48, 0x79b356, 0x4d8a3e], [0x3d8a55, 0x55a066, 0x2f7547], [0x2f7a3c, 0x3f9148, 0x276a35]][kind];
    if (pot != null) P.lathe([[0, 0], [0.62, 0], [0.68, 0.05], [0.9, 1.2], [1, 1.22], [1.02, 1.5], [0.9, 1.52], [0.86, 1.34], [0, 1.32]].map(q => [q[0] * s * 0.95, q[1] * s]), x, y, z, pot, 'satin', 22).cyl(0.84 * s, 0.84 * s, 0.04, x, y + 1.33 * s, z, 0x4a3526, 'matte', { n: 18 });
    const y0 = y + (pot != null ? 1.3 * s : 0), n = leaves || [15, 24, 15, 13][kind];
    for (let i = 0; i < n; i++) {
      const a = i * 2.39996, k = (i + 0.5) / n, lean = kind === 1 ? 0.12 + k * 0.6 : 0.08 + k * 0.85, c = G[i % 3], l = (kind === 1 ? 2.7 - k * 0.5 : 2.5 - k * 0.9) * s;
      if (kind === 2) { const h = (0.8 + (1 - k) * 1.5) * s, o = Math.sin(lean) * h, u = Math.cos(lean) * h; P.add(new T.CylinderGeometry(0.03 * s, 0.04 * s, h, 5), W.mat4(x + Math.cos(a) * o / 2, y0 + u / 2, z - Math.sin(a) * o / 2, 0, a, -lean), 0x7fae5c, 'matte'); P.add(new T.SphereGeometry(0.46 * s, 12, 6), W.mat4(x + Math.cos(a) * o * 1.05, y0 + u, z - Math.sin(a) * o * 1.05, 0, a, -lean * 0.7, 1, 0.16, 1), c, 'satin'); continue; }
      P.add(leafGeo(l, (kind === 1 ? 0.2 : 0.85) * s, kind === 1 ? 1.5 + k * 0.7 : 0.35 + k * 0.7), W.mat4(x + Math.cos(a) * 0.12 * s, y0, z - Math.sin(a) * 0.12 * s, 0, a, -lean), c, 'satin');
    }
    if (kind === 3) for (let i = 0; i < 5; i++) { const a = i * 1.257 + 0.4, o = 0.45 * s, h = (2.3 + (i % 3) * 0.3) * s, X = x + Math.cos(a) * o, Z = z - Math.sin(a) * o; P.cyl(0.03 * s, 0.03 * s, h, x + Math.cos(a) * o * 0.75, y0 + h / 2, z - Math.sin(a) * o * 0.75, 0x7fae5c, 'matte', { n: 5 }); for (let q = 0; q < 5; q++) { const b = q * 1.2566; P.add(new T.SphereGeometry(0.17 * s, 8, 5), W.mat4(X + Math.cos(b) * 0.17 * s, y0 + h, Z + Math.sin(b) * 0.17 * s, 0, -b, 0.35, 1, 0.35, 0.8), 0xe98bab, 'satin'); } P.ball(0.08 * s, X, y0 + h + 0.05 * s, Z, 0xf2c94c, 'satin'); }
  }


  // soft dark patch where furniture meets the floor
  const aoT = tex(64, 64, g => { const im = g.createImageData(64, 64); for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const dx = Math.max(0, Math.abs(x - 31.5) - 16) / 16, dy = Math.max(0, Math.abs(y - 31.5) - 16) / 16, k = Math.max(0, 1 - Math.hypot(dx, dy)); im.data[(y * 64 + x) * 4 + 3] = 150 * k * k; } g.putImageData(im, 0, 0); });
  const aoM = W.aoMat = basic({ map: aoT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  const ao = (x, z, w, d) => { plane(w * 1.35 + 1.5, d * 1.35 + 1.5, aoM, x, 0.02, z, 0, -Math.PI / 2).renderOrder = 1; };

  // cupboard doors along one side. nx, nz: which way they face
  function doors(x, z, len, y0, y1, nx, nz, n, c) {
    const along = nz ? 0 : 1, w = len / n;
    for (let i = 0; i < n; i++) {
      const u = -len / 2 + (i + 0.5) * w, px = x + (along ? 0 : u), pz = z + (along ? u : 0), hu = (i % 2 ? -1 : 1) * (w / 2 - 0.7);
      P.box(along ? 0.18 : w - 0.18, y1 - y0 - 0.2, along ? w - 0.18 : 0.18, px + nx * 0.09, (y0 + y1) / 2, pz + nz * 0.09, c || 0xfafaf7, 'satin');
      P.box(along ? 0.18 : 0.14, 1.5, along ? 0.14 : 0.18, px + nx * 0.32 + (along ? 0 : hu), y1 - 1.5, pz + nz * 0.32 + (along ? hu : 0), C.steel, 'metal');
    }
  }
  const topTex = tex(256, 256, (g, a, b) => { g.fillStyle = '#50595d'; g.fillRect(0, 0, a, b); speckle(g, a, b, 2600, ['rgba(255,255,255,.10)', 'rgba(0,0,0,.14)', 'rgba(170,190,190,.12)'], 1.6); });
  topTex.wrapS = topTex.wrapT = T.RepeatWrapping;
  const topM = std({ map: topTex, roughness: 0.52, envMapIntensity: 0.85 });
  function slab(x0, x1, z0, z1, y, name, o) {
    const g = softBox(x1 - x0, 0.5, z1 - z0), uv = g.attributes.uv, ps = g.attributes.position;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, ps.getX(i) / 6, ps.getZ(i) / 6 + ps.getY(i) / 6);
    const m = new T.Mesh(g, topM); m.position.set((x0 + x1) / 2, y - 0.25, (z0 + z1) / 2); m.castShadow = m.receiveShadow = true; room.add(m);
    surfaces.push(Object.assign({ x0, x1, z0, z1, y, name }, o || {}));
  }
  function stool(x, z) {
    P.cyl(1.35, 1.3, 0.35, x, 5.8, z, C.oak, 'satin', { n: 22 }).cyl(1.25, 1.1, 0.2, x, 5.55, z, C.oakD, 'matte', { n: 22 });
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.785, r = 1.15; P.add(new T.CylinderGeometry(0.1, 0.1, 5.5, 8), W.mat4(x + Math.cos(a) * r, 2.75, z + Math.sin(a) * r, Math.sin(a) * 0.09, 0, -Math.cos(a) * 0.09), 0x3c4447, 'metal'); }
    P.ring(1.28, 0.07, x, 1.9, z, 0x3c4447, 'metal'); ao(x, z, 2.6, 2.6);
  }
  const taps = W.gasTaps = [];
  function gasTap(x, z) {
    P.box(1.1, 0.5, 1.1, x, TOP + 0.25, z, 0xdfe3e0, 'satin').cyl(0.16, 0.2, 0.9, x, TOP + 0.9, z, C.steel, 'metal');
    [-1, 1].forEach(s => P.cyl(0.09, 0.13, 0.8, x + s * 0.55, TOP + 1.15, z, C.steel, 'metal', { rz: Math.PI / 2 }).box(0.16, 0.34, 0.6, x + s * 0.35, TOP + 1.42, z, 0xe2b01f, 'satin'));
    taps.push(V(x, TOP + 1.15, z));
  }
  const sinks = W.sinks = [];
  function sink(x, z, w, d, dx, dz, X, Z) {
    P.box(w, 0.06, d, x, TOP + 0.03, z, 0xc4cacd, 'metal').box(w - 0.6, 0.05, d - 0.6, x, TOP + 0.055, z, 0x737d82, 'metal').cyl(0.22, 0.22, 0.04, x, TOP + 0.09, z, 0x2f3538, 'metal');
    P.cyl(0.17, 0.22, 2.6, X, TOP + 1.3, Z, 0xd5dadd, 'metal').cyl(0.12, 0.12, 1.6, X + dx * 0.8, TOP + 2.6, Z + dz * 0.8, 0xd5dadd, 'metal', dx ? { rz: Math.PI / 2 } : { rx: Math.PI / 2 })
      .cyl(0.12, 0.1, 0.6, X + dx * 1.55, TOP + 2.35, Z + dz * 1.55, 0xd5dadd, 'metal').box(dx ? 0.2 : 1, 0.16, dx ? 1 : 0.2, X, TOP + 2.95, Z, 0x3d6fa8, 'satin');
    sinks.push({ x, z, w, d, y: TOP, tap: V(X + dx * 1.55, TOP + 2.05, Z + dz * 1.55) });
  }

  /* signs, posters, boards */
  const sign = W.sign = function (txt, x, y, z, ry, w, o) {
    o = o || {}; const h = o.h || w * 0.16, px = Math.min(1024, Math.round(w * 64)), py = Math.round(px * h / w);
    const t = tex(px, py, (g, a, b) => {
      g.fillStyle = o.bg || '#203e32'; g.fillRect(0, 0, a, b); g.fillStyle = o.band || '#e4eeb2'; g.fillRect(0, b - b * 0.09, a, b * 0.09);
      let s = b * (o.sub ? 0.44 : 0.56); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = o.ink || '#fff';
      do { g.font = `700 ${s}px ${FONT}`; s -= 2; } while (g.measureText(txt).width > a * 0.92 && s > 12);
      g.fillText(txt, a / 2, b * (o.sub ? 0.34 : 0.47));
      if (o.sub) { let q = b * 0.24; do { g.font = `600 ${q}px ${FONT}`; q -= 1; } while (g.measureText(o.sub).width > a * 0.92 && q > 10); g.fillStyle = '#cfe0d3'; g.fillText(o.sub, a / 2, b * 0.71); }
    });
    return plane(w, h, basic({ map: t }), x, y, z, ry);
  };

  /* ---------------- light you can see ---------------- */
  const additive = o => basic(Object.assign({ transparent: true, depthWrite: false, blending: T.AdditiveBlending }, o));
  const fadeT = tex(4, 64, (g, a, b) => { const r = g.createLinearGradient(0, 0, 0, b); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.35, 'rgba(255,255,255,.4)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, a, b); });
  const stripM = basic({ color: 0xfff3d2 }), glowM = additive({ map: fadeT, color: 0xffd48a, opacity: 0.3, side: T.DoubleSide }), poolT = tex(64, 64, g => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,.8)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  // a light strip under a shelf, with its glow on the wall behind. (x, y, z) = middle of the strip, ry = the way it faces
  function strip(x, y, z, len, ry, h) {
    const s = new T.Mesh(new T.BoxGeometry(len, 0.1, 0.22), stripM); s.position.set(x, y, z); s.rotation.y = ry; room.add(s);
    const g = new T.Mesh(new T.PlaneGeometry(len, h || 3.4), glowM); g.position.set(x - Math.sin(ry) * 0.9, y - (h || 3.4) / 2, z - Math.cos(ry) * 0.9); g.rotation.y = ry; g.renderOrder = 1; room.add(g);
  }
  // a long lamp hanging from the ceiling
  function pendant(x, y, z, len, alongX) {
    const w = alongX ? len : 0.9, d = alongX ? 0.9 : len; P.box(w, 0.7, d, x, y, z, 0x1f3a2f, 'satin'); [-0.4, 0.4].forEach(k => P.cyl(0.04, 0.04, ROOM.H - y, x + (alongX ? k * len : 0), (ROOM.H + y) / 2, z + (alongX ? 0 : k * len), 0x33393d, 'metal', { n: 6 }));
    const s = new T.Mesh(new T.BoxGeometry(w - 0.2, 0.08, d - 0.2), stripM); s.position.set(x, y - 0.37, z); room.add(s);
  }
  // sunlight falling through a window in the wall x = X, from z - w/2 to z + w/2
  const beamT = tex(128, 128, (g, a, b) => { const im = g.createImageData(a, b); for (let y = 0; y < b; y++) for (let x = 0; x < a; x++) { const u = x / a, v = y / b, e = Math.min(1, Math.min(v, 1 - v) * 5); im.data.set([255, 255, 255, 255 * (1 - u) * (1 - u) * e * (0.75 + 0.25 * Math.sin(v * 21) * Math.sin(v * 9))], (y * a + x) * 4); } g.putImageData(im, 0, 0); });
  const beamM = additive({ map: beamT, color: 0xffe2ad, opacity: 0.085, side: T.DoubleSide }); 
  function beam(X, z, w, y0, y1) {
    if (coarse) return; const d = sun.position.clone().normalize().multiplyScalar(-1), k = 44;
    [0.12, 0.5, 0.88].forEach(f => { const g = new T.BufferGeometry(), zz = z - w / 2 + w * f, p = []; [[y0, 0], [y0, k], [y1, k], [y1, 0]].forEach(([y, s]) => p.push(X + d.x * s, y + d.y * s, zz + d.z * s)); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2)); g.setIndex([0, 1, 2, 0, 2, 3]); const m = new T.Mesh(g, beamM); m.renderOrder = 12; room.add(m); });
  }

  /* ---------------- floor, walls and ceiling ---------------- */
  // a polished floor: the room is drawn again upside down underneath and shows through it
  function floorOf(map, o) {
    o = o || {}; const m = std({ map, roughness: o.rough || 0.3, envMapIntensity: 0.55, transparent: !coarse });
    if (!coarse) m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <dithering_fragment>', `#include <dithering_fragment>
      float gz = 1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))); gl_FragColor.a = 1.0 - (${(o.shine || 0.1).toFixed(2)} + ${(o.edge || 0.3).toFixed(2)} * gz * gz * gz);`); };
    const f = plane(ROOM.x1 - ROOM.x0, ROOM.z1 - ROOM.z0, m, (ROOM.x0 + ROOM.x1) / 2, 0, (ROOM.z0 + ROOM.z1) / 2, 0, -Math.PI / 2); f.receiveShadow = true; f.userData.floor = true; return f;
  }
  function mirror() {
    if (coarse) return; const g = new T.Group(); g.scale.y = -1; g.position.y = -0.02;
    room.children.forEach(o => { if (!o.isMesh || o.userData.floor || o.isInstancedMesh && !o.userData.mir) return; const m = o.material; if (m.transparent && !o.userData.mir) return; const c = o.clone(); c.castShadow = false; c.receiveShadow = false; if (o.userData.mir && o.userData.mir.isVector3) c.position.add(o.userData.mir); g.add(c); });
    g.traverse(o => { o.matrixAutoUpdate = false; o.updateMatrix(); }); scene.add(g); W.mirror = g;
  }
  const wallTex = base => tex(512, 512, (g, a, b) => { g.fillStyle = base; g.fillRect(0, 0, a, b); speckle(g, a, b, 14000, ['rgba(255,255,255,.035)', 'rgba(0,0,0,.022)'], 1.1); for (let i = 0; i < 26; i++) { const x = 60 + rnd() * (a - 120), y = 60 + rnd() * (b - 120), q = g.createRadialGradient(x, y, 0, x, y, 60); q.addColorStop(0, i % 2 ? 'rgba(0,0,0,.012)' : 'rgba(255,255,255,.02)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(x - 60, y - 60, 120, 120); } const r = g.createLinearGradient(0, 0, 0, b); r.addColorStop(0, 'rgba(40,50,44,.26)'); r.addColorStop(0.12, 'rgba(40,50,44,0)'); r.addColorStop(0.82, 'rgba(40,50,44,0)'); r.addColorStop(1, 'rgba(40,50,44,.28)'); g.fillStyle = r; g.fillRect(0, 0, a, b); }, { repeat: [3, 1] });
  // side: 'x0', 'x1', 'z0' or 'z1'
  function wall(side, colour) {
    const w = ROOM.x1 - ROOM.x0, d = ROOM.z1 - ROOM.z0, H = ROOM.H, m = std({ map: wallTex(colour), roughness: 0.92 }), xc = (ROOM.x0 + ROOM.x1) / 2, zc = (ROOM.z0 + ROOM.z1) / 2;
    const p = side === 'z0' ? plane(w, H, m, xc, H / 2, ROOM.z0, 0) : side === 'z1' ? plane(w, H, m, xc, H / 2, ROOM.z1, Math.PI) : side === 'x0' ? plane(d, H, m, ROOM.x0, H / 2, zc, Math.PI / 2) : plane(d, H, m, ROOM.x1, H / 2, zc, -Math.PI / 2); p.receiveShadow = true; return p;
  }
  function ceiling(spots, w, d) {
    const X = ROOM.x1 - ROOM.x0, Z = ROOM.z1 - ROOM.z0, ct = tex(256, 256, (g, a, b) => { g.fillStyle = '#f6f6f1'; g.fillRect(0, 0, a, b); speckle(g, a, b, 1500, ['rgba(120,120,110,.18)'], 2); g.strokeStyle = '#d3d5cd'; g.lineWidth = 5; g.strokeRect(0, 0, a, b); }, { repeat: [X / 6.2, Z / 6] });
    plane(X, Z, std({ map: ct, roughness: 1, emissive: 0x9f9e93, envMapIntensity: 0.8 }), (ROOM.x0 + ROOM.x1) / 2, ROOM.H, (ROOM.z0 + ROOM.z1) / 2, 0, Math.PI / 2);
    const lp = new T.InstancedMesh(new T.PlaneGeometry(w || 6.1, d || 5.9), basic({ color: 0xfffdf6 }), spots.length); spots.forEach(([x, z], i) => lp.setMatrixAt(i, W.mat4(x, ROOM.H - 0.05, z, Math.PI / 2))); lp.userData.mir = true; room.add(lp);
  }
  const skirting = c => { const w = ROOM.x1 - ROOM.x0, d = ROOM.z1 - ROOM.z0, xc = (ROOM.x0 + ROOM.x1) / 2, zc = (ROOM.z0 + ROOM.z1) / 2; P.box(w, 1.1, 0.3, xc, 0.55, ROOM.z0 + 0.15, c, 'satin').box(w, 1.1, 0.3, xc, 0.55, ROOM.z1 - 0.15, c, 'satin').box(0.3, 1.1, d, ROOM.x0 + 0.15, 0.55, zc, c, 'satin').box(0.3, 1.1, d, ROOM.x1 - 0.15, 0.55, zc, c, 'satin'); };
  // the garden outside: sky, far hills, a line of trees, a lawn and flower beds. The horizon is at eye level
  function skyTex() {
    const k = coarse ? 0.5 : 1; return tex(2048 * k, 1024 * k, (g, a, b) => {
      g.scale(k, k); a = 2048; b = 1024; const hz = 610, blob = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }, any = q => q[(rnd() * q.length) | 0];
      let r = g.createLinearGradient(0, 0, 0, hz); r.addColorStop(0, '#4f9fe0'); r.addColorStop(0.6, '#a5d6f1'); r.addColorStop(1, '#fdf1d3'); g.fillStyle = r; g.fillRect(0, 0, a, b);
      g.filter = `blur(${11 * k}px)`; for (let i = 0; i < 11; i++) { const x = rnd() * a, y = 150 + rnd() * 250, s = 0.6 + rnd() * 0.8; for (let q = 0; q < 7; q++) { g.fillStyle = `rgba(255,255,255,${0.55 + rnd() * 0.4})`; g.beginPath(); g.ellipse(x + (q - 3) * 34 * s, y - Math.sin(q / 6 * Math.PI) * 26 * s, 48 * s, 24 * s, 0, 0, 7); g.fill(); } }
      g.filter = `blur(${3 * k}px)`; [['#9dbfcb', 70, 0.0031, 0], ['#7fae9f', 44, 0.0052, 2]].forEach(([c, h, f, p]) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, hz + 10); for (let x = 0; x <= a; x += 16) g.lineTo(x, hz - h * (0.75 + 0.4 * Math.sin(x * f + p) + 0.15 * Math.sin(x * f * 3))); g.lineTo(a, hz + 10); g.fill(); });
      r = g.createLinearGradient(0, hz, 0, b); r.addColorStop(0, '#a9cf6d'); r.addColorStop(0.35, '#7dba50'); r.addColorStop(1, '#4f9440'); g.fillStyle = r; g.fillRect(0, hz - 4, a, b - hz + 4);
      // each tree is a few hundred dabs of leaf, dark underneath and lit from the upper left, a little out of focus as it is from indoors
      const LEAF = [['#1f4a2b', '#2f6a35', '#4c8f3f', '#8dbd57', '#cfe08a'], ['#24502a', '#3b7436', '#5f9a3e', '#a3c75c', '#dfe694'], ['#1d4633', '#2c6442', '#45875a', '#7fb572', '#bfd99a']];
      const tree = (x, y, s) => { const q = any(LEAF), w = 62 * s, h = 70 * s, cy = y - 104 * s; g.fillStyle = 'rgba(30,62,30,.32)'; g.beginPath(); g.ellipse(x + 30 * s, y + 5, 78 * s, 10 * s, 0, 0, 7); g.fill(); g.fillStyle = '#54402e'; g.beginPath(); g.moveTo(x - 7 * s, y); g.lineTo(x - 4 * s, y - 70 * s); g.lineTo(x + 5 * s, y - 70 * s); g.lineTo(x + 8 * s, y); g.fill();
        const lobes = [...Array(8)].map((v, i) => [x + Math.cos(i * 0.9) * w * (0.35 + rnd() * 0.35), cy + Math.sin(i * 0.9) * h * (0.3 + rnd() * 0.3), (0.42 + rnd() * 0.2) * w]).concat([[x, cy, w * 0.62]]);
        for (let c = 0; c < 5; c++) lobes.forEach(([a, b, r]) => { for (let n = 0; n < 20 - c * 3; n++) { const t = rnd() * 6.3, m = Math.sqrt(rnd()) * r * (1 - c * 0.14); blob(a + Math.cos(t) * m - c * r * 0.13, b + Math.sin(t) * m - c * r * 0.17, (9 - c * 1.3) * s, q[c]); } }); };
      g.filter = `blur(${4 * k}px)`; g.globalAlpha = 0.6; for (let i = 0; i < 46; i++) tree(i * 46 + rnd() * 30, hz + 8, 0.42 + rnd() * 0.2); g.globalAlpha = 1; for (let i = 0; i < 17; i++) tree(i * 126 + rnd() * 70, hz + 22 + rnd() * 20, 0.95 + rnd() * 0.5);
      g.filter = `blur(${3 * k}px)`;
      g.fillStyle = 'rgba(255,255,255,.07)'; for (let i = -6; i < 22; i += 2) { g.beginPath(); g.moveTo(a / 2 + (i - 8) * 90, hz + 26); g.lineTo(a / 2 + (i - 7) * 90, hz + 26); g.lineTo(a / 2 + (i - 7) * 330, b); g.lineTo(a / 2 + (i - 8) * 330, b); g.fill(); }
      for (let i = 0; i < 420; i++) blob(rnd() * a, 742 + rnd() * 46, 13 + rnd() * 13, any(['#2f6b38', '#3d8243', '#57994a'])); for (let i = 0; i < 520; i++) blob(rnd() * a, 728 + rnd() * 50, 4 + rnd() * 4, any(['#f7d44c', '#ef7f9c', '#ffffff', '#c98be0', '#f2994a', '#74b356'])); g.filter = 'none';
      r = g.createLinearGradient(0, 0, 0, b); r.addColorStop(0, 'rgba(255,255,246,.30)'); r.addColorStop(0.6, 'rgba(255,250,226,.22)'); r.addColorStop(1, 'rgba(255,250,226,.06)'); g.fillStyle = r; g.fillRect(0, 0, a, b);      // bright air: outside is always lighter than the room
    });
  }
  const DOORW = 9.6;
  // a door in a wall. ry = the way it faces; returns the spot in front of it
  function door(x, z, ry, o) {
    o = o || {}; const n = V(Math.sin(ry), 0, Math.cos(ry)); P.base = W.mat4(x, 0, z, 0, ry, 0); const F = o.frame || 0xe4e7e1, c = o.c || C.moss;
    P.box(0.7, 23.2, 0.7, -5.1, 11.6, 0.1, F, 'satin').box(0.7, 23.2, 0.7, 5.1, 11.6, 0.1, F, 'satin').box(10.9, 0.8, 0.7, 0, 23, 0.1, F, 'satin').box(DOORW, 22.4, 0.4, 0, 11.3, 0.05, c, 'satin').box(DOORW - 0.8, 3, 0.1, 0, 2, 0.28, C.steel, 'metal').cyl(0.11, 0.11, 3.4, 3.7, 11, 0.75, 0xd5dadd, 'metal').box(0.2, 0.2, 0.6, 3.7, 12.5, 0.5, 0xd5dadd, 'metal').box(0.2, 0.2, 0.6, 3.7, 9.5, 0.5, 0xd5dadd, 'metal');
    P.base = null; const gl = plane(2.6, 9, basic({ color: o.glow || 0xcfe6ea }), x + n.x * 0.27 - Math.cos(ry) * 1.6, 15.4, z + n.z * 0.27 + Math.sin(ry) * 1.6, ry); gl.userData.mir = true;
    (W.doors = W.doors || []).push({ x, z, ry, to: o.to, name: o.name, p: V(x, 11, z), n }); return n;
  }

  /* ---------------- lights off ---------------- */
  let dark = 0, darkTo = 0; const EXPO = renderer.toneMappingExposure, base0 = new Map();
  W.isDark = () => darkTo > 0; W.dim = on => { darkTo = on ? 1 : 0; W.kick(1200); };
  // coloured light thrown by a flame
  const fire = W.fire = new T.PointLight(0xffffff, 0, 34, 1.6); fire.position.set(0, 13, 0); if (!coarse) scene.add(fire);
  function dimming(dt) {
    if (dark === darkTo) return false; dark += Math.sign(darkTo - dark) * Math.min(Math.abs(darkTo - dark), dt * 2.2); const k = 1 - dark * 0.86; renderer.toneMappingExposure = EXPO * (1 - dark * 0.8);
    if (!base0.size) room.traverse(o => { if (o.material && !base0.has(o.material) && o.material.toneMapped === false) base0.set(o.material, o.material.color.clone()); }); base0.forEach((c, m) => m.color.copy(c).multiplyScalar(k)); return true;
  }
  /* ---------------- walking ---------------- */
  const me = W.me = { x: 14, z: 34, yaw: 0.32, pitch: -0.12, vx: 0, vz: 0, bob: 0, zoom: 1 };
  const R = 1.9, WALK = 21, RUN = 38;
  const clamp = W.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const angD = W.angD = (a, b) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };
  const free = W.free = function (x, z) {
    if (x < ROOM.x0 + R || x > ROOM.x1 - R || z < ROOM.z0 + R || z > ROOM.z1 - R) return false;
    for (const s of solids) { const dx = Math.max(s[0] - x, 0, x - s[1]), dz = Math.max(s[2] - z, 0, z - s[3]); if (dx * dx + dz * dz < R * R) return false; }
    return true;
  };
  const segFree = (ax, az, bx, bz) => { const n = Math.ceil(Math.hypot(bx - ax, bz - az) / 0.6); for (let i = 1; i <= n; i++) if (!free(ax + (bx - ax) * i / n, az + (bz - az) * i / n)) return false; return true; };
  const gx = i => ROOM.x0 + (i + 0.5) * G, gz = j => ROOM.z0 + (j + 0.5) * G;
  let grid = null;
  // the way from where you stand to a point. near: how close is close enough
  W.route = function (tx, tz, near) {
    if (!grid) { grid = new Uint8Array(GX * GZ); for (let j = 0; j < GZ; j++) for (let i = 0; i < GX; i++) grid[j * GX + i] = free(gx(i), gz(j)) ? 1 : 0; }
    const s0 = clamp(Math.floor((me.z - ROOM.z0) / G), 0, GZ - 1) * GX + clamp(Math.floor((me.x - ROOM.x0) / G), 0, GX - 1);
    const dist = new Float32Array(GX * GZ).fill(-1), from = new Int32Array(GX * GZ).fill(-1), q = [s0]; dist[s0] = 0;
    for (let h = 0; h < q.length; h++) {
      const c = q[h], i = c % GX, j = (c - i) / GX;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        if (!di && !dj) continue; const ni = i + di, nj = j + dj; if (ni < 0 || nj < 0 || ni >= GX || nj >= GZ) continue;
        const n = nj * GX + ni; if (dist[n] >= 0 || !grid[n]) continue; if (di && dj && (!grid[j * GX + ni] || !grid[nj * GX + i])) continue;
        dist[n] = dist[c] + (di && dj ? 1.4 : 1); from[n] = c; q.push(n);
      }
    }
    let best = -1, bc = 1e9;
    for (const c of q) { const d = Math.hypot(gx(c % GX) - tx, gz((c / GX) | 0) - tz), k = near ? (d <= near ? 0 : 1000 + d * 10) + dist[c] : d * 10 + dist[c] * 0.01; if (k < bc) { bc = k; best = c; } }
    const cells = []; for (let c = best; c >= 0 && c !== s0; c = from[c]) cells.push({ x: gx(c % GX), z: gz((c / GX) | 0) }); cells.reverse();
    const o = []; let ax = me.x, az = me.z, k = 0;
    while (k < cells.length) { let f = k; for (let m = cells.length - 1; m > k; m--) if (segFree(ax, az, cells[m].x, cells[m].z)) { f = m; break; } o.push(cells[f]); ax = cells[f].x; az = cells[f].z; k = f + 1; }
    return o;
  };
  const keys = W.keys = {}, joy = W.joy = { x: 0, y: 0 };
  let path = null, look = null;
  W.walkTo = (x, z, near, face) => { path = W.route(x, z, near); path.face = face || null; W.kick(); };
  W.stop = () => { path = null; look = null; };
  W.isWalking = () => !!path || !!look;
  const toward = p => { const dx = p.x - me.x, dz = p.z - me.z; return { p, yaw: Math.atan2(-dx, -dz), pitch: clamp(Math.atan2(p.y - EYE, Math.hypot(dx, dz)), -1.2, 0.8) }; };
  W.faceTo = p => { look = toward(p.clone()); W.kick(); };
  // dx > 0 looks right, dy > 0 (mouse moving down) looks down
  W.lookBy = (dx, dy) => { look = null; me.yaw -= dx; me.pitch = clamp(me.pitch - dy, -1.35, 1.2); W.kick(); };
  function walk(dt) {
    const F = (keys.f ? 1 : 0) - (keys.b ? 1 : 0) + joy.y, S = (keys.r ? 1 : 0) - (keys.l ? 1 : 0) + joy.x, turn = (keys.tl ? 1 : 0) - (keys.tr ? 1 : 0);
    let on = !!(F || S || turn); if (on) { path = null; look = null; }
    me.yaw += turn * dt * 2.2;
    let wx = 0, wz = 0, sp = keys.run || Math.hypot(joy.x, joy.y) > 0.92 ? RUN : WALK;
    const s = Math.sin(me.yaw), c = Math.cos(me.yaw);
    if (F || S) { const m = Math.max(1, Math.hypot(F, S)); wx = (-s * F + c * S) / m; wz = (-c * F - s * S) / m; }
    else if (path) {
      on = true; sp = RUN * 0.85;
      if (!path.length) { const f = path.face; path = null; if (f) W.faceTo(f); else look = null; }
      else {
        const p = path[0], dx = p.x - me.x, dz = p.z - me.z, d = Math.hypot(dx, dz);
        if (d < (path.length > 1 ? 1.2 : 0.5)) path.shift();
        else { const q = path.length === 1 ? Math.min(1, d / 6 + 0.1) : 1; wx = dx / d * q; wz = dz / d * q; look = { yaw: Math.atan2(-dx, -dz), pitch: -0.15, soft: true }; }
      }
    }
    const k = 1 - Math.exp(-dt * (wx || wz ? 10 : 13)); me.vx += (wx * sp - me.vx) * k; me.vz += (wz * sp - me.vz) * k;
    const v = Math.hypot(me.vx, me.vz);
    if (v > 0.08) {
      const nx = me.x + me.vx * dt, nz = me.z + me.vz * dt;
      if (free(nx, nz)) { me.x = nx; me.z = nz; } else if (free(nx, me.z)) { me.x = nx; me.vz *= 0.5; } else if (free(me.x, nz)) { me.z = nz; me.vx *= 0.5; } else { me.vx = me.vz = 0; if (path) path.shift(); }
      me.bob += v * dt * 0.33; on = true;
    } else me.vx = me.vz = 0;
    if (look) {
      if (look.p) look = toward(look.p);      // you may still be sliding to a stop
      const a = angD(me.yaw, look.yaw), b = look.pitch - me.pitch, q = 1 - Math.exp(-dt * (look.soft ? 6 : 8)); me.yaw += a * q; me.pitch += b * q; on = true;
      if (look.soft ? !path : Math.abs(a) + Math.abs(b) < 0.01 && !me.vx && !me.vz) look = null;
    }
    return on;
  }
  let fov = 60, base = 60; W.zoomTo = 1;
  function place(dt) {
    const b = reduce ? 0 : Math.min(1, Math.hypot(me.vx, me.vz) / WALK), z0 = me.zoom;
    me.zoom += (W.zoomTo - me.zoom) * (1 - Math.exp(-dt * 9)); if (Math.abs(me.zoom - W.zoomTo) < 0.002) me.zoom = W.zoomTo;
    if (fov !== base / me.zoom) { fov = base / me.zoom; camera.fov = fov; camera.updateProjectionMatrix(); }
    camera.position.set(me.x + Math.cos(me.yaw) * Math.sin(me.bob) * 0.05 * b, EYE + Math.abs(Math.sin(me.bob)) * 0.16 * b, me.z - Math.sin(me.yaw) * Math.sin(me.bob) * 0.05 * b);
    camera.rotation.set(me.pitch, me.yaw, 0); camera.updateMatrixWorld();
    return z0 !== me.zoom;
  }

  /* ---------------- soft shade ---------------- */
  // where surfaces meet, less light gets in: corners, shelves, under stools and round everything on a bench.
  // The room's depth is drawn small, the shade is worked out from it, blurred and laid over the finished picture.
  const shade = W.shade = (() => {
    if (coarse || !(renderer.capabilities.isWebGL2 || renderer.extensions.get('WEBGL_depth_texture'))) return null;
    const NEAR = { minFilter: T.NearestFilter, magFilter: T.NearestFilter, generateMipmaps: false }, SOFT = { minFilter: T.LinearFilter, magFilter: T.LinearFilter, generateMipmaps: false, depthBuffer: false };
    const depth = new T.WebGLRenderTarget(4, 4, NEAR), a = new T.WebGLRenderTarget(4, 4, SOFT), b = new T.WebGLRenderTarget(4, 4, SOFT);
    depth.depthTexture = new T.DepthTexture(4, 4); depth.depthTexture.type = T.UnsignedIntType;
    const flat = new T.MeshBasicMaterial({ side: T.DoubleSide, colorWrite: false }), quad = new T.Mesh(new T.PlaneGeometry(2, 2), null), qs = new T.Scene(), qc = new T.Camera(); quad.frustumCulled = false; qs.add(quad);
    const vs = 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', px = new T.Vector2(), pr = new T.Vector4(), S = (fs, u, o) => new T.ShaderMaterial(Object.assign({ vertexShader: vs, fragmentShader: 'precision highp float; varying vec2 u; ' + fs, uniforms: u, depthTest: false, depthWrite: false }, o));
    const Z = 'uniform highp sampler2D d; uniform vec2 px; uniform vec4 pr; float z(vec2 p){ float k = texture2D(d, p).x * 2.0 - 1.0; return pr.w / (k + pr.z); } ';
    const find = S(Z + `vec3 at(vec2 p){ float q = z(p); return vec3((p * 2.0 - 1.0) * pr.xy * q, -q); }
      void main(){
        vec3 p = at(u); if (-p.z > 150.0) { gl_FragColor = vec4(1.0); return; }
        vec3 x1 = at(u + vec2(px.x, 0.0)) - p, x2 = p - at(u - vec2(px.x, 0.0)), y1 = at(u + vec2(0.0, px.y)) - p, y2 = p - at(u - vec2(0.0, px.y));
        vec3 n = normalize(cross(abs(x1.z) < abs(x2.z) ? x1 : x2, abs(y1.z) < abs(y2.z) ? y1 : y2));
        vec2 c = floor(mod(u / px, 4.0)); float turn = (c.x * 4.0 + c.y) * 0.3927 + mod(c.x + c.y, 2.0) * 1.57, o = 0.0;
        for (int i = 0; i < 12; i++) {
          float f = (float(i) + 0.5) / 12.0, w = turn + float(i) * 2.39996, R = 0.35 + 3.1 * f * f;
          vec2 q = u + vec2(cos(w), sin(w)) * R / (pr.xy * 2.0 * -p.z); vec3 v = at(q) - p; float l = length(v) + 1e-4;
          o += max(0.0, dot(n, v) / l - 0.09 - 0.0016 * -p.z / l) * smoothstep(5.2, 1.2, l);
        }
        gl_FragColor = vec4(vec3(clamp(1.0 - o / 12.0 * 2.1, 0.0, 1.0)), 1.0);
      }`, { d: { value: depth.depthTexture }, px: { value: px }, pr: { value: pr } });
    const blur = S(Z + `uniform sampler2D m; void main(){ float c = z(u), t = 0.0, w = 0.0; for (int i = -2; i < 2; i++) for (int j = -2; j < 2; j++) { vec2 q = u + (vec2(float(i), float(j)) + 0.5) * px; float k = 0.02 + step(abs(z(q) - c), 0.25 + c * 0.03); t += texture2D(m, q).x * k; w += k; } gl_FragColor = vec4(vec3(t / w), 1.0); }`, { d: { value: depth.depthTexture }, m: { value: a.texture }, px: { value: px }, pr: { value: pr } });
    // the shade is a warm brown-green, never a flat grey
    const lay = S('uniform sampler2D m; uniform float k; void main(){ float o = texture2D(m, u).x; gl_FragColor = vec4(mix(vec3(1.0), mix(vec3(0.16, 0.17, 0.15), vec3(1.0), o), k), 1.0); }', { m: { value: b.texture }, k: { value: 1 } }, { transparent: true, blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.ZeroFactor, blendDst: T.SrcColorFactor });
    scene.traverse(o => { if (o.isLight) o.layers.enable(2); });      // layer 1 belongs to the close-up
    // what counts as solid: everything that is not see-through
    const mark = o => { if (o.isMesh && o._sh !== o.material) { o._sh = o.material; const m = o.material; if (!m.transparent && !m.isShaderMaterial && m.depthWrite !== false || o.userData.floor) o.layers.enable(2); else o.layers.disable(2); } for (const c of o.children) if (c.visible && c !== W.mirror) mark(c); };
    const v2 = new T.Vector2(), pass = (m, to) => { quad.material = m; renderer.setRenderTarget(to); renderer.render(qs, qc); };
    return { on: true, draw() {
      renderer.getDrawingBufferSize(v2); const k = Math.min(0.5, 900 / v2.x), w = Math.max(2, Math.round(v2.x * k)), h = Math.max(2, Math.round(v2.y * k)); if (depth.width !== w || depth.height !== h) { [depth, a, b].forEach(t => t.setSize(w, h)); }
      px.set(1 / w, 1 / h); const e = camera.projectionMatrix.elements; pr.set(1 / e[0], 1 / e[5], e[10], e[14]);
      const bg = scene.background, ac = renderer.autoClear; mark(scene); scene.background = null; scene.overrideMaterial = flat; camera.layers.set(2); renderer.setRenderTarget(depth); renderer.clear(); renderer.render(scene, camera);
      scene.overrideMaterial = null; scene.background = bg; camera.layers.set(0); pass(find, a); pass(blur, b); renderer.autoClear = false; pass(lay, null); renderer.autoClear = ac;
    } };
  })();

  /* ---------------- the loop ---------------- */
  // anything that needs time adds a function to W.ticks; it returns true while it still has something to do
  const ticks = W.ticks = [], after = W.after = [];
  let raf = 0, last = 0, alive = 0, slow = 16, avg = 16, step = null, settled = false, ratio = 0;
  const next = TEST ? f => setTimeout(() => f(performance.now()), 16) : f => requestAnimationFrame(f);
  W.kick = ms => { alive = Math.max(alive, performance.now() + (ms || 300)); if (!raf) raf = next(frame); };
  const maxRatio = Math.min(window.devicePixelRatio || 1, coarse ? 1.6 : 1.75);
  function setRatio(r) { ratio = r; renderer.setPixelRatio(r); }
  setRatio(maxRatio);
  function frame(now) {
    raf = 0; const raw = last ? now - last : 16, dt = Math.min(0.05, raw / 1000); last = now;
    // if the machine is struggling, draw fewer pixels
    if (!TEST && raw < 200) { slow += (raw - slow) * 0.06; avg += (raw - avg) * 0.06;
      if (slow > 27 && !settled) {
        // some devices are simply held at 30 frames a second: if the last step did not help, take it back and leave the picture alone
        if (step && avg > step.avg * 0.92) { step.undo(); settled = true; }
        else if (shade && shade.on) { step = { avg, undo: () => { shade.on = true; } }; shade.on = false; }
        else if (W.mirror && W.mirror.visible) { step = { avg, undo: () => { W.mirror.visible = true; } }; W.mirror.visible = false; }
        else if (ratio > 0.75) { const r = ratio; step = { avg, undo: () => { setRatio(r); resize(); } }; setRatio(Math.max(0.75, ratio * 0.85)); resize(); }
        slow = 16;
      } }
    aoM.opacity = shade && shade.on ? 0.4 : 1;      // the painted soft patches are only needed in full when the real shade is off
    let on = walk(dt); if (place(dt)) on = true; if (dimming(dt)) on = true;
    for (const t of ticks) if (t(dt, now)) on = true;
    renderer.render(scene, camera); if (shade && shade.on) shade.draw();
    for (const t of after) t();
    if (on || now < alive) { if (!raf) raf = next(frame); } else last = 0;
  }
  function resize() {
    const w = stage.clientWidth || 2, h = stage.clientHeight || 2; renderer.setSize(w, h, false); camera.aspect = w / h;
    base = w / h < 0.7 ? 76 : w / h < 1.15 ? 64 : 52; fov = base / me.zoom; camera.fov = fov; camera.updateProjectionMatrix(); W.kick();
  }
  // the room is built: join it up, put you in it and start
  W.go = function (pose) {
    Object.assign(me, pose || {}); P.mesh(room, true); mirror(); room.traverse(o => { if (o.isMesh) { o.updateMatrix(); o.matrixAutoUpdate = false; } });
    renderer.shadowMap.needsUpdate = true; new ResizeObserver(resize).observe(stage); resize(); D.body.classList.add('ready');
  };
  // walk through a door: fade to the page behind it
  W.leave = function (url) { if (W.leaving) return; W.leaving = true; D.body.classList.add('leave'); setTimeout(() => { location.href = url; }, reduce ? 0 : 420); };
  window.addEventListener('pageshow', e => { if (e.persisted) { W.leaving = false; D.body.classList.remove('leave'); W.kick(); } });
  W.kit = { plane, basic, std, tex, speckle, rnd, FONT, ao, doors, slab, stool, gasTap, sink, sign, strip, pendant, beam, floorOf, wall, ceiling, skirting, skyTex, door, additive, poolT, fadeT, wallTex, coarse, plant };
  D.addEventListener('visibilitychange', () => { last = 0; if (!D.hidden) W.kick(); });
  canvas.addEventListener('webglcontextlost', e => e.preventDefault());
  canvas.addEventListener('webglcontextrestored', () => { environment(); renderer.shadowMap.needsUpdate = true; W.kick(); });
})();
