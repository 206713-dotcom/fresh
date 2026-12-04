/* Elements — the 3D layer: the opening film and the live backdrop of the pages, rendered with three.js
   (loaded on demand): glass and chrome lit by a studio, glowing edges, bloom and filmic tone mapping.

   EL.gfx.film(canvas, {onCue, onEnd}) → { ready, poster(), play(), stop(), seek(t), still(t), destroy(), length }
   EL.gfx.stage(canvas) → { to(kind, look), scrub(fn), pointer(x, y), play(), stop() }
     kinds: 'home' (glass dodecahedron around a chrome icosahedron), 'ig' (the five regular solids),
            'ma' (a chrome trefoil knot), 'fm' (a glass Klein bottle); look = {off: [x, y] in clip space, fit, alpha}
     scrub(fn): fn(t, dt) → {film: seconds, off, fit, alpha} each frame (the home page's scroll story). */
(function () {
  const EL = (window.EL = window.EL || {});
  const SRC = EL.THREE_SRC || 'vendor/three.module.min.js';
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const ease = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
  const ease3 = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const back = (x) => { x = clamp(x); const c = 1.5; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const span = (t, a, b) => ease((t - a) / (b - a));
  const lerp = (a, b, k) => a + (b - a) * k;
  const reduced = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let T = null, loading = null;
  const gfx = (EL.gfx = EL.gfx || {});
  gfx.load = () => loading || (loading = import(new URL(SRC, document.baseURI).href).then((m) => (T = m)));
  gfx.LENGTH = 57;

  /* the film's captions */
  const CUES = (gfx.cues = [
    { t: 0.9, text: 'A point is that which has no part.', by: 'Euclid, <i>Elements</i>, Book I, Definition 1' },
    { t: 6.6, text: 'On a given straight line, construct an equilateral triangle.', by: '<i>Elements</i>, Book I, Proposition 1' },
    { t: 15.2, text: 'Thirteen books later: the five regular solids, and proof there are no more.', by: '<i>Elements</i>, Book XIII' },
    { t: 25.0, text: 'A knot cannot be untied without cutting it.', by: 'The trefoil knot' },
    { t: 31.4, text: 'A Klein bottle has no inside and no outside.', by: 'Felix Klein, 1882' },
    { t: 37.8, tex: '\\dot x = \\sigma(y - x),\\quad \\dot y = x(\\rho - z) - y,\\quad \\dot z = xy - \\beta z', text: 'Three equations, and a path that never repeats.', by: 'Edward Lorenz, 1963' },
    { t: 45.8, tex: 'z \\mapsto z^2 + c', text: 'One line of algebra, and detail without end.', by: 'The Mandelbrot set' },
    { t: 52.6, clear: true }
  ]);

  /* ---------------------------------------------------------------- the engine */
  function Engine(canvas, opts = {}) {
    let R;
    try { R = new T.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false }); } catch (e) { return null; }
    if (!R.getContext()) return null;
    R.setClearColor(0x000000, 1); R.autoClear = false;
    R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.0; R.outputColorSpace = T.SRGBColorSpace;
    const budget = opts.budget || 2.2e6;
    let W = 0, H = 0, dpr = 1, quality = opts.hq ? 2 : 1;

    /* render targets: the scene in HDR (multisampled), and a chain of smaller ones for the bloom */
    const rt = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 4 });
    const LV = 5, down = [], up = [];
    for (let i = 0; i < LV; i++) { down.push(new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, depthBuffer: false })); if (i < LV - 1) up.push(new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, depthBuffer: false })); }
    const fsCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), fsScene = new T.Scene(), fsMesh = new T.Mesh(new T.PlaneGeometry(2, 2));
    fsMesh.frustumCulled = false; fsScene.add(fsMesh);
    const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
    const mat = (u, fs) => new T.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: fs, depthTest: false, depthWrite: false });
    const downM = mat({ tIn: { value: null }, uTexel: { value: new T.Vector2() }, uFirst: { value: 0 }, uThresh: { value: 1.1 } }, `
      uniform sampler2D tIn; uniform vec2 uTexel; uniform float uFirst, uThresh; varying vec2 vUv;
      vec3 s(vec2 o){ return texture2D(tIn, vUv + o * uTexel).rgb; }
      void main(){
        vec3 c = s(vec2(0.)) * .125 + (s(vec2(-2., 2.)) + s(vec2(2., 2.)) + s(vec2(-2., -2.)) + s(vec2(2., -2.))) * .03125
          + (s(vec2(0., 2.)) + s(vec2(-2., 0.)) + s(vec2(2., 0.)) + s(vec2(0., -2.))) * .0625
          + (s(vec2(-1., 1.)) + s(vec2(1., 1.)) + s(vec2(-1., -1.)) + s(vec2(1., -1.))) * .125;
        if (uFirst > .5) { float b = max(c.r, max(c.g, c.b)); c *= smoothstep(uThresh, uThresh + .8, b); c = min(c, vec3(60.)); }
        gl_FragColor = vec4(c, 1.);
      }`);
    const upM = mat({ tIn: { value: null }, tAdd: { value: null }, uTexel: { value: new T.Vector2() } }, `
      uniform sampler2D tIn, tAdd; uniform vec2 uTexel; varying vec2 vUv;
      vec3 s(vec2 o){ return texture2D(tIn, vUv + o * uTexel).rgb; }
      void main(){
        vec3 c = (s(vec2(-1., 1.)) + s(vec2(1., 1.)) + s(vec2(-1., -1.)) + s(vec2(1., -1.))
          + 2. * (s(vec2(0., 1.)) + s(vec2(-1., 0.)) + s(vec2(1., 0.)) + s(vec2(0., -1.))) + 4. * s(vec2(0.))) / 16.;
        gl_FragColor = vec4(c + texture2D(tAdd, vUv).rgb, 1.);
      }`);
    const compM = mat({ tScene: { value: rt.texture }, tBloom: { value: null }, uBloom: { value: 0.16 }, uFade: { value: 1 }, uVig: { value: 0.85 }, uTime: { value: 0 } }, `
      uniform sampler2D tScene, tBloom; uniform float uBloom, uFade, uVig, uTime; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){
        vec3 c = texture2D(tScene, vUv).rgb + texture2D(tBloom, vUv).rgb * uBloom;
        vec2 q = vUv - .5; c *= clamp(1. - dot(q, q) * uVig, 0., 1.);
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb = gl_FragColor.rgb * uFade + (h(vUv * 1931. + fract(uTime) * 61.) - .5) * .012;
      }`);
    /* the Mandelbrot set, drawn behind the scene */
    const mandM = mat({ uC: { value: new T.Vector2(-0.6, 0) }, uScale: { value: 3 }, uAsp: { value: 1 }, uA: { value: 0 }, uT: { value: 0 }, uGlow: { value: 1 }, uOff: { value: new T.Vector2() } }, `
      precision highp float;
      uniform vec2 uC, uOff; uniform float uScale, uAsp, uA, uT, uGlow; varying vec2 vUv;
      void main(){
        vec2 q = (vUv - .5 - uOff * .5) * vec2(uAsp, 1.); float r = dot(q, q);
        vec3 back = (vec3(.02, .07, .22) * exp(-r * 7.) + vec3(.006, .012, .03) * exp(-r * 1.6)) * uGlow;
        if (uA < .001) { gl_FragColor = vec4(back, 1.); return; }
        vec2 c = (vUv - .5) * vec2(uAsp, 1.) * uScale + uC, z = vec2(0.);
        float n = 0.;
        for (int i = 0; i < 420; i++) { z = vec2(z.x * z.x - z.y * z.y, 2. * z.x * z.y) + c; if (dot(z, z) > 1e4) break; n += 1.; }
        vec3 col = vec3(0.);
        if (n < 420.) {
          float s = n - log2(log2(dot(z, z))) + 4., depth = log2(3. / uScale), a = max(s - depth * 5.5, 0.);
          float band = .5 + .5 * cos(sqrt(s) * 2.2 - uT * .35);
          col = mix(vec3(.0, .006, .03), vec3(.02, .16, .7), smoothstep(2., 40., a)) * (.35 + .9 * band);
          col += vec3(.5, .85, 1.6) * pow(band, 14.) * smoothstep(8., 60., a);
          col += vec3(1.5, .95, .35) * pow(max(0., cos(sqrt(s) * .9 + 1.3)), 40.) * smoothstep(14., 80., a);
        }
        gl_FragColor = vec4(mix(back, col, uA), 1.);
      }`);
    function pass(m, target) { fsMesh.material = m; R.setRenderTarget(target); R.render(fsScene, fsCam); }

    /* ---------- the studio: soft boxes and strips, prefiltered into an environment for reflections ---------- */
    function studio() {
      const s = new T.Scene();
      s.add(new T.Mesh(new T.BoxGeometry(14, 14, 14), new T.MeshBasicMaterial({ color: 0x010204, side: T.BackSide })));
      const P = (w, h, x, y, z, col, k) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(col).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
      P(8, 2.4, 0, 6.4, 1.8, 0xffffff, 5);
      P(1.5, 7, -6.4, 0.8, 2.4, 0xfff0dd, 8);
      P(1.2, 7, 6.4, 0.2, -1.6, 0x6fa8ff, 7);
      P(6, 1.2, 0, -6.4, 2.2, 0x2a3f73, 1.8);
      P(2.8, 2.8, 2.8, 2.6, 6.4, 0xe6efff, 2.4);
      P(0.6, 5, -2.5, 1, -6.4, 0x64d2ff, 4);
      const pm = new T.PMREMGenerator(R), tex = pm.fromScene(s, 0.03).texture; pm.dispose();
      s.traverse((x) => { if (x.geometry) x.geometry.dispose(); if (x.material) x.material.dispose(); });
      return tex;
    }
    const scene = new T.Scene(); scene.environment = studio();
    const cam = new T.PerspectiveCamera(34, 1, 0.05, 200);
    const bgRT = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, depthBuffer: false }); scene.background = bgRT.texture;
    const sun = new T.DirectionalLight(0xffffff, 1.4); sun.position.set(-3, 5, 6); scene.add(sun);
    const C = { cyan: 0x64d2ff, blue: 0x2997ff, gold: 0xffc65c, white: 0xffffff };
    const glow = (hex, k) => new T.MeshBasicMaterial({ color: new T.Color(hex).multiplyScalar(k) });
    const setK = (m, hex, k) => m.color.set(hex).multiplyScalar(Math.max(0, k));
    const glass = (o = {}) => new T.MeshPhysicalMaterial(Object.assign({ color: 0xffffff, roughness: 0.04, metalness: 0, transmission: 1, thickness: 1.1, ior: 1.5,
      iridescence: 0.85, iridescenceIOR: 1.3, iridescenceThicknessRange: [140, 560], clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 2.4,
      attenuationColor: new T.Color(0x9fd2ff), attenuationDistance: 2.6, specularIntensity: 1, dispersion: 1.2 }, o));
    const chrome = (o = {}) => new T.MeshStandardMaterial(Object.assign({ color: 0xeef3ff, metalness: 1, roughness: 0.09, envMapIntensity: 1.35 }, o));

    /* edges as thin glowing rods, joints as small spheres */
    const rodG = new T.CylinderGeometry(1, 1, 1, 10, 1, true), ballG = new T.SphereGeometry(1, 16, 12);
    function rods(geo, r, m) {
      const e = new T.EdgesGeometry(geo, 1).attributes.position.array, n = e.length / 6, im = new T.InstancedMesh(rodG, m, n);
      const M = new T.Matrix4(), Q = new T.Quaternion(), a = new T.Vector3(), b = new T.Vector3(), d = new T.Vector3(), Y = new T.Vector3(0, 1, 0), S = new T.Vector3(), mid = new T.Vector3();
      const verts = new Map();
      for (let i = 0; i < n; i++) {
        a.fromArray(e, i * 6); b.fromArray(e, i * 6 + 3); d.subVectors(b, a); const L = d.length();
        Q.setFromUnitVectors(Y, d.normalize()); S.set(r, L, r); mid.addVectors(a, b).multiplyScalar(0.5); M.compose(mid, Q, S); im.setMatrixAt(i, M);
        [a, b].forEach((v) => verts.set(v.toArray().map((x) => x.toFixed(3)).join(), v.clone()));
      }
      const balls = new T.InstancedMesh(ballG, m, verts.size); let k = 0;
      verts.forEach((v) => { M.compose(v, Q.identity(), S.set(r * 1.9, r * 1.9, r * 1.9)); balls.setMatrixAt(k++, M); });
      const g = new T.Group(); g.add(im, balls); return g;
    }
    function solid(geo, edge = C.cyan, k = 3, gm) {
      const g = new T.Group(), em = glow(edge, k), body = new T.Mesh(geo, gm || glass());
      g.add(body, rods(geo, 0.011, em)); g.userData = { em, edge, k, body }; return g;
    }

    /* ---------- the world ---------- */
    const world = new T.Group(); scene.add(world);
    const add = (o) => { o.visible = false; world.add(o); return o; };
    /* faint dust for depth */
    const dust = (() => {
      const n = 1400, p = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { const r = 7 + Math.random() * 16, th = Math.random() * 6.283, ph = Math.acos(2 * Math.random() - 1); p.set([r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * 0.6, r * Math.sin(ph) * Math.sin(th)], i * 3); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3));
      const pts = new T.Points(g, new T.PointsMaterial({ color: new T.Color(0x7fb2ff).multiplyScalar(0.55), size: 0.035, sizeAttenuation: true, transparent: true, opacity: 0.8, depthWrite: false }));
      scene.add(pts); return pts;
    })();

    /* a point of light */
    const pointM = glow(C.white, 6), point = add(new T.Group()), streakM = glow(0x9fd2ff, 1);
    point.add(new T.Mesh(ballG, pointM)); const streak = new T.Mesh(ballG, streakM); streak.scale.set(26, 0.12, 0.12); point.add(streak);

    /* Euclid, Book I, Proposition 1 */
    class Arc extends T.Curve { constructor(c, r, a0) { super(); this.c = c; this.r = r; this.a0 = a0; } getPoint(t, o = new T.Vector3()) { const a = this.a0 + t * Math.PI * 2; return o.set(this.c.x + this.r * Math.cos(a), this.c.y + this.r * Math.sin(a), this.c.z); } }
    const eu = add(new T.Group()); eu.position.y = -0.1;
    const A = new T.Vector3(-0.9, 0, 0), B = new T.Vector3(0.9, 0, 0), Cp = new T.Vector3(0, 0.9 * Math.sqrt(3), 0);
    const tube = (curve, seg, r, m, closed = false) => { const g = new T.TubeGeometry(curve, seg, r, 8, closed); const mesh = new T.Mesh(g, m); mesh.userData.n = seg; return mesh; };
    const reveal = (mesh, p) => { const n = Math.floor(clamp(p) * mesh.userData.n); mesh.geometry.setDrawRange(0, n * 8 * 6); mesh.visible = n > 0; };
    const euM = { ab: glow(C.white, 3), ca: glow(C.cyan, 2.2), cb: glow(C.cyan, 2.2), tri: glow(C.gold, 3), pts: glow(C.white, 6) };
    const segAB = tube(new T.LineCurve3(A, B), 60, 0.012, euM.ab), circA = tube(new Arc(A, 1.8, 0), 320, 0.009, euM.ca, true), circB = tube(new Arc(B, 1.8, Math.PI), 320, 0.009, euM.cb, true);
    const segAC = tube(new T.LineCurve3(A, Cp), 60, 0.013, euM.tri), segBC = tube(new T.LineCurve3(B, Cp), 60, 0.013, euM.tri);
    const pA = new T.Mesh(ballG, euM.pts), pB = new T.Mesh(ballG, euM.pts), pC = new T.Mesh(ballG, euM.pts);
    eu.add(segAB, circA, circB, segAC, segBC, pA, pB, pC);
    /* the tetrahedron that grows out of the triangle */
    const tetBase = [A, B, Cp], tetG = new T.BufferGeometry(), tetPos = new Float32Array(36);
    tetG.setAttribute('position', new T.BufferAttribute(tetPos, 3));
    const tetEm = glow(C.cyan, 3), tetGlass = glass(), tet = new T.Mesh(tetG, tetGlass), tetEdges = new T.Group(); eu.add(tet, tetEdges);
    const tetRodsM = [];
    for (let i = 0; i < 6; i++) { const m = new T.Mesh(rodG, tetEm); tetEdges.add(m); tetRodsM.push(m); }
    const centroid = new T.Vector3().add(A).add(B).add(Cp).multiplyScalar(1 / 3), H0 = 1.8 * Math.sqrt(2 / 3);
    function setTet(h) {
      const D = centroid.clone().add(new T.Vector3(0, 0, h)), V = [A, B, Cp, D], F = [[0, 2, 1], [0, 1, 3], [1, 2, 3], [2, 0, 3]];
      F.forEach((f, i) => f.forEach((vi, j) => tetPos.set(V[vi].toArray(), (i * 3 + j) * 3)));
      tetG.attributes.position.needsUpdate = true; tetG.computeVertexNormals(); tetG.computeBoundingSphere();
      [[0, 1], [1, 2], [2, 0], [0, 3], [1, 3], [2, 3]].forEach(([a, b], i) => {
        const m = tetRodsM[i], d = V[b].clone().sub(V[a]), L = d.length();
        m.visible = L > 1e-3; if (!m.visible) return;
        m.position.copy(V[a]).add(V[b]).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); m.scale.set(0.011, L, 0.011);
      });
    }

    /* the five regular solids */
    const ring = add(new T.Group());
    const frost = () => glass({ roughness: 0.14, transmission: 0.95, envMapIntensity: 3 });
    const SOL = [new T.TetrahedronGeometry(0.82), new T.BoxGeometry(0.95, 0.95, 0.95), new T.OctahedronGeometry(0.82), new T.DodecahedronGeometry(0.8), new T.IcosahedronGeometry(0.82)].map((g) => solid(g, C.cyan, 3, frost()));
    SOL.forEach((s) => ring.add(s));
    function placeRing(t, spin, out = 0, show = (i) => 1) {
      SOL.forEach((s, i) => {
        const a = (i / 5) * Math.PI * 2 + spin, Rr = 2.45 * (1 + out * 0.9), k = clamp(show(i));
        s.position.set(Rr * Math.sin(a), 0.12 * Math.sin(t * 0.8 + i), Rr * Math.cos(a));
        s.rotation.set(t * 0.31 + i, t * 0.43 + i * 2, 0.2 * i); s.scale.setScalar(Math.max(0.0001, k)); s.visible = k > 0.001;
        setK(s.userData.em, s.userData.edge, s.userData.k * k);
      });
    }

    /* the signature: a glass dodecahedron around a chrome icosahedron */
    const sig = add(new T.Group());
    const sigOut = solid(new T.DodecahedronGeometry(1.12), C.blue, 3.2), sigIn = new T.Mesh(new T.IcosahedronGeometry(0.5), chrome({ color: 0xffc46a, roughness: 0.22, envMapIntensity: 1.1 }));
    sig.add(sigOut, sigIn);

    /* the trefoil knot, in chrome */
    const knot = add(new T.Mesh(new T.TorusKnotGeometry(0.78, 0.25, 420, 48, 2, 3), chrome({ color: 0xe9f0ff, roughness: 0.07 })));

    /* the Klein bottle, in glass */
    const klein = add((() => {
      const nu = 150, nv = 72, pos = [], idx = [];
      for (let i = 0; i <= nu; i++) {
        const u = (i / nu) * Math.PI, cu = Math.cos(u), su = Math.sin(u);
        for (let j = 0; j <= nv; j++) {
          const v = (j / nv) * Math.PI * 2, cv = Math.cos(v), sv = Math.sin(v);
          const x = (-2 / 15) * cu * (3 * cv - 30 * su + 90 * cu ** 4 * su - 60 * cu ** 6 * su + 5 * cu * cv * su);
          const y = (-1 / 15) * su * (3 * cv - 3 * cu ** 2 * cv - 48 * cu ** 4 * cv + 48 * cu ** 6 * cv - 60 * su + 5 * cu * cv * su - 5 * cu ** 3 * cv * su - 80 * cu ** 5 * cv * su + 80 * cu ** 7 * cv * su);
          const z = (2 / 15) * (3 + 5 * cu * su) * sv;
          pos.push(x, y, z);
        }
      }
      for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); g.center();
      g.computeBoundingSphere(); const s = 1.25 / g.boundingSphere.radius; g.scale(s, s, s);
      const m = new T.Mesh(g, glass({ side: T.DoubleSide, thickness: 0.5, iridescence: 1, attenuationDistance: 3, roughness: 0.22, transmission: 0.92, envMapIntensity: 3, dispersion: 0 }));
      const grp = new T.Group(); grp.add(m); return grp;
    })());

    /* the Lorenz attractor, as a glowing filament */
    const LZ = (() => {
      let x = 0.1, y = 0, z = 0; const s = 10, r = 28, b = 8 / 3, dt = 0.004, P = [];
      const f = (x, y, z) => [s * (y - x), x * (r - z) - y, x * y - b * z];
      for (let i = 0; i < 26000; i++) {
        const k1 = f(x, y, z), k2 = f(x + (dt / 2) * k1[0], y + (dt / 2) * k1[1], z + (dt / 2) * k1[2]), k3 = f(x + (dt / 2) * k2[0], y + (dt / 2) * k2[1], z + (dt / 2) * k2[2]), k4 = f(x + dt * k3[0], y + dt * k3[1], z + dt * k3[2]);
        x += (dt / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]); y += (dt / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]); z += (dt / 6) * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2]);
        if (i > 900 && i % 10 === 0) P.push(new T.Vector3(x * 0.068, (z - 24) * 0.068, y * 0.068));
      }
      const curve = new T.CatmullRomCurve3(P), seg = 5200, rad = 6, g = new T.TubeGeometry(curve, seg, 0.014, rad, false);
      const col = new Float32Array(g.attributes.position.count * 3), cc = new T.Color(), c0 = new T.Color(0x1a5cff), c1 = new T.Color(0x64d2ff), c2 = new T.Color(0xffffff), c3 = new T.Color(0xffc65c);
      for (let i = 0; i <= seg; i++) {
        const u = i / seg; if (u < 0.45) cc.lerpColors(c0, c1, u / 0.45); else if (u < 0.85) cc.lerpColors(c1, c2, (u - 0.45) / 0.4); else cc.lerpColors(c2, c3, (u - 0.85) / 0.15);
        cc.multiplyScalar(1.3 + 1.3 * u);
        for (let j = 0; j <= rad; j++) col.set([cc.r, cc.g, cc.b], (i * (rad + 1) + j) * 3);
      }
      g.setAttribute('color', new T.BufferAttribute(col, 3));
      const mm = new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 1 }), mesh = new T.Mesh(g, mm), tip = new T.Mesh(ballG, glow(C.white, 9));
      tip.scale.setScalar(0.035);
      const grp = new T.Group(); grp.add(mesh, tip);
      return { grp, mesh, mm, tip, curve, seg, rad };
    })();
    add(LZ.grp);
    function drawLorenz(p, fade = 1) {
      const n = Math.floor(clamp(p) * LZ.seg); LZ.mesh.geometry.setDrawRange(0, n * LZ.rad * 6); LZ.mm.opacity = fade; LZ.grp.visible = n > 0 && fade > 0.003;
      LZ.tip.visible = p < 0.999 && n > 0; if (LZ.tip.visible) LZ.curve.getPointAt(clamp(p), LZ.tip.position);
    }

    /* ---------- camera ---------- */
    const view = { off: [0, 0], fit: 1, alpha: 1 };
    const portrait = () => { const a = W / Math.max(1, H); return a < 1.2 ? 1.2 / Math.max(0.42, a) : 1; };
    function setCam(px, py, pz, tx, ty, tz, fov = 34) {
      const k = portrait() / Math.max(0.2, view.fit);
      px = tx + (px - tx) * k; py = ty + (py - ty) * k; pz = tz + (pz - tz) * k;
      cam.fov = fov; cam.aspect = W / Math.max(1, H); cam.position.set(px, py, pz); cam.lookAt(tx, ty, tz); cam.updateProjectionMatrix();
      /* the look's offset: shift the image in clip space (a lens shift), and a narrower screen frames less */
      const e = cam.projectionMatrix.elements; e[8] -= view.off[0]; e[9] -= view.off[1];
      cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    }
    /* the film's camera: a smooth path through key positions [t, eye, target] */
    const KF = [[0, 0, 0, 6.6, 0, 0, 0], [5.5, 0, 0, 6.4, 0, 0, 0], [9, 0.2, 0.3, 8.6, 0, 0.05, 0], [12.5, 1.5, 1.2, 8.0, 0, 0.1, 0], [15.5, 3.2, 2.2, 6.2, 0, 0.25, 0],
      [18.5, 0.4, 3.6, 9.4, 0, 0, 0], [22.5, -3.8, 2.4, 8.0, 0, 0, 0], [25.2, -0.6, 0.6, 5.4, 0, 0, 0], [28.5, 1.8, 0.4, 4.9, 0, 0, 0], [31.2, 0.2, 0.5, 5.1, 0, 0, 0],
      [34.5, -2.0, 1.0, 4.8, 0, 0, 0], [37.4, 0.0, 0.4, 8.2, 0, 0, 0], [41, 3.4, 1.2, 7.0, 0, 0, 0], [44.5, 5.2, -0.4, 4.6, 0, 0, 0], [52.4, 0, 0, 6.4, 0, 0, 0], [57, 0, 0.1, 5.6, 0, 0, 0]];
    function filmCam(t) {
      let i = 0; while (i < KF.length - 2 && t > KF[i + 1][0]) i++;
      const p0 = KF[Math.max(0, i - 1)], p1 = KF[i], p2 = KF[i + 1], p3 = KF[Math.min(KF.length - 1, i + 2)], u = clamp((t - p1[0]) / (p2[0] - p1[0])), u2 = u * u, u3 = u2 * u;
      const cr = (k) => 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * u + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * u2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * u3);
      const dx = Math.sin(t * 0.37) * 0.05, dy = Math.sin(t * 0.29 + 1) * 0.04;
      setCam(cr(1) + dx, cr(2) + dy, cr(3), cr(4), cr(5), cr(6));
    }

    /* ---------- the film: everything is a function of t, so it can be scrubbed ---------- */
    let mandA = 0;
    function film(t) {
      world.children.forEach((o) => (o.visible = false));
      /* a point of light */
      const ptIn = span(t, 0.7, 2.4), ptOut = 1 - span(t, 6.0, 6.5);
      if (ptIn * ptOut > 0.001) { point.visible = true; const pulse = 1 + 0.12 * Math.sin(t * 2.4); point.scale.setScalar(0.045 * ptIn * pulse); setK(pointM, C.white, 7 * ptIn); setK(streakM, 0x9fd2ff, 0.9 * ptIn * ptOut * (0.8 + 0.2 * Math.sin(t * 1.7))); }
      /* Book I, Proposition 1 */
      if (t > 5.8 && t < 17.5) {
        eu.visible = true;
        const sp = span(t, 5.9, 6.9), fadeC = 1 - span(t, 13.4, 15.0);
        pA.position.copy(A).multiplyScalar(sp); pB.position.copy(B).multiplyScalar(sp);
        [pA, pB].forEach((p) => { p.scale.setScalar(0.04); p.visible = t < 16.2; });
        reveal(segAB, span(t, 6.5, 7.7)); setK(euM.ab, C.white, 3 * fadeC);
        reveal(circA, span(t, 7.7, 9.9)); reveal(circB, span(t, 8.5, 10.7)); setK(euM.ca, C.cyan, 2.4 * fadeC); setK(euM.cb, C.cyan, 2.4 * fadeC);
        pC.visible = t > 10.6 && t < 16.2; pC.position.copy(Cp); pC.scale.setScalar(0.04 * span(t, 10.6, 11.0));
        reveal(segAC, span(t, 10.8, 11.9)); reveal(segBC, span(t, 10.95, 12.05)); setK(euM.tri, C.gold, 3.2 * (1 - span(t, 15.0, 16.0)));
        if (fadeC <= 0.001) { segAB.visible = circA.visible = circB.visible = false; }
        setK(euM.pts, C.white, 6 * (1 - span(t, 15.2, 16.2)));
        /* the triangle grows into a tetrahedron, then rises into the ring */
        const grow = ease3((t - 13.8) / 2.2);
        tet.visible = tetEdges.visible = grow > 0.001 && t < 17.3;
        if (tet.visible) { setTet(H0 * grow); setK(tetEm, C.cyan, 3 * (1 - span(t, 16.6, 17.3))); }
        eu.rotation.set(-0.12 * span(t, 9, 15), 0, 0);
        const lift = span(t, 15.8, 17.3); eu.scale.setScalar((1 - 0.55 * lift) * (1 - span(t, 16.9, 17.3)) + 0.0001); eu.position.set(0, -0.1, lerp(0, 2.45, lift));
      }
      /* Book XIII: the five regular solids */
      if (t > 15.9 && t < 25.8) {
        ring.visible = true;
        const out = span(t, 23.9, 25.4), spin = (t - 16) * 0.16;
        placeRing(t, spin, out, (i) => (i === 0 ? span(t, 16.8, 17.4) : back((t - 16.9 - i * 0.38) / 0.9)) * (1 - out));
      }
      /* the trefoil knot */
      const kIn = back((t - 24.6) / 1.5), kOut = 1 - span(t, 30.4, 31.5);
      if (t > 24.5 && t < 31.6) { knot.visible = true; knot.scale.setScalar(Math.max(0.0001, kIn * kOut)); knot.rotation.set(t * 0.32, t * 0.21, t * 0.1); }
      /* the Klein bottle */
      const qIn = back((t - 31.0) / 1.7), qOut = 1 - span(t, 36.6, 37.6);
      if (t > 30.9 && t < 37.7) { klein.visible = true; klein.scale.setScalar(Math.max(0.0001, qIn * qOut)); kleinPose(t); }
      /* the Lorenz attractor */
      if (t > 37.0 && t < 46) { drawLorenz(ease3((t - 37.2) / 6.8), 1 - span(t, 44.6, 45.8)); LZ.grp.rotation.set(0.1, (t - 37) * 0.18, 0); }
      /* the Mandelbrot set */
      mandA = span(t, 44.9, 46.4) * (1 - span(t, 52.0, 53.2));
      if (mandA > 0) {
        const z = ease3((t - 45) / 7.6), sc = Math.exp(lerp(Math.log(3.0), Math.log(0.0042), z)), cz = ease((t - 45) / 3.2);
        mandM.uniforms.uScale.value = sc; mandM.uniforms.uC.value.set(lerp(-0.6, -0.743643887, cz), lerp(0, 0.131825904, cz)); mandM.uniforms.uT.value = t;
      }
      /* the signature */
      const sIn = back((t - 52.9) / 1.9);
      if (t > 52.8) { sig.visible = true; sig.scale.setScalar(Math.max(0.0001, sIn)); spinSig(t); }
      dust.rotation.y = t * 0.01; dust.visible = true;
      filmCam(t);
    }
    function kleinPose(t) { klein.rotation.set(0.18 + Math.sin(t * 0.31) * 0.1, -0.6 + Math.sin(t * 0.33) * 0.5, 0.12); }
    function spinSig(t) { sig.rotation.set(0.35 + Math.sin(t * 0.21) * 0.12, t * 0.23, 0); sigIn.rotation.set(-t * 0.5, -t * 0.37, t * 0.2); }

    /* ---------- the page backdrops ---------- */
    const KIND = { home: sig, ig: ring, ma: knot, fm: klein };
    const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
    function hero(kind, t) {
      world.children.forEach((o) => (o.visible = false)); mandA = 0;
      const o = KIND[kind] || sig; o.visible = true; o.scale.setScalar(1);
      pointer.sx += (pointer.x - pointer.sx) * 0.05; pointer.sy += (pointer.y - pointer.sy) * 0.05;
      if (o === sig) spinSig(t);
      else if (o === ring) { placeRing(t, t * 0.12); }
      else if (o === knot) knot.rotation.set(t * 0.22, t * 0.16, t * 0.07);
      else if (o === klein) kleinPose(t);
      o.rotation.x += pointer.sy * 0.25; o.rotation.y += pointer.sx * 0.35;
      dust.rotation.y = t * 0.01; dust.visible = true;
      setCam(0, o === ring ? 2.6 : 0, o === ring ? 9.2 : 5.6, 0, 0, 0);
    }

    /* ---------- drawing a frame ---------- */
    function size() {
      const r = canvas.getBoundingClientRect(), w = Math.max(1, r.width), h = Math.max(1, r.height);
      const cap = quality >= 2 ? 2 : quality >= 1 ? 1.5 : 1, want = Math.min(window.devicePixelRatio || 1, cap, Math.sqrt((budget * (quality >= 1 ? 1 : 0.55)) / (w * h)));
      if (w === W && h === H && want === dpr) return;
      W = w; H = h; dpr = want;
      R.setPixelRatio(dpr); R.setSize(W, H, false);
      const pw = Math.round(W * dpr), ph = Math.round(H * dpr);
      rt.setSize(pw, ph); bgRT.setSize(pw, ph);
      let w2 = pw, h2 = ph;
      for (let i = 0; i < LV; i++) { w2 = Math.max(1, w2 >> 1); h2 = Math.max(1, h2 >> 1); down[i].setSize(w2, h2); if (i < LV - 1) up[i].setSize(w2, h2); }
      mandM.uniforms.uAsp.value = W / H;
    }
    function draw(wall) {
      size();
      mandM.uniforms.uA.value = mandA; mandM.uniforms.uOff.value.set(view.off[0], view.off[1]); pass(mandM, bgRT);
      R.setRenderTarget(rt); R.setClearColor(0x000000, 1); R.clear(true, true, false);
      R.render(scene, cam);
      /* bloom: a bright pass, four halvings, then back up */
      let src = rt.texture, sw = rt.width, sh = rt.height;
      for (let i = 0; i < LV; i++) { downM.uniforms.tIn.value = src; downM.uniforms.uTexel.value.set(1 / sw, 1 / sh); downM.uniforms.uFirst.value = i === 0 ? 1 : 0; pass(downM, down[i]); src = down[i].texture; sw = down[i].width; sh = down[i].height; }
      for (let i = LV - 2; i >= 0; i--) { const from = i === LV - 2 ? down[LV - 1] : up[i + 1]; upM.uniforms.tIn.value = from.texture; upM.uniforms.tAdd.value = down[i].texture; upM.uniforms.uTexel.value.set(1 / from.width, 1 / from.height); pass(upM, up[i]); }
      compM.uniforms.tBloom.value = up[0].texture; compM.uniforms.uFade.value = view.alpha; compM.uniforms.uTime.value = wall || 0;
      pass(compM, null);
    }
    /* a frame-time governor: drop the resolution on slow devices */
    let slow = 0, fast = 0;
    function govern(dt) {
      if (opts.hq) return;
      if (dt > 0.034) { slow++; fast = 0; } else if (dt < 0.02) { fast++; slow = 0; }
      if (slow > 40 && quality > 0) { quality--; slow = 0; W = 0; }
      if (fast > 600 && quality < 1) { quality++; fast = 0; W = 0; }
    }
    return {
      film(t, look, wall) { if (look) Object.assign(view, look); else Object.assign(view, { off: [0, 0], fit: 1, alpha: 1 }); film(t); draw(wall); },
      hero(kind, t, look, wall) { Object.assign(view, look || {}); hero(kind, t); draw(wall); },
      pointer(x, y) { pointer.x = x; pointer.y = y; },
      govern,
      dispose() { try { R.dispose(); R.forceContextLoss(); } catch (e) {} }
    };
  }

  /* ---------------------------------------------------------------- music for the film */
  gfx.music = function () {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    const ac = new AC(), out = ac.createGain(), bus = ac.createGain(), lp = ac.createBiquadFilter(), verb = ac.createConvolver(), wet = ac.createGain();
    out.gain.value = 0; lp.type = 'lowpass'; lp.frequency.value = 500; lp.Q.value = 0.4; wet.gain.value = 0.55;
    /* a long, dark hall: decaying noise as the impulse response */
    const len = ac.sampleRate * 3.6, ir = ac.createBuffer(2, len, ac.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
    verb.buffer = ir; bus.connect(lp); lp.connect(out); lp.connect(verb); verb.connect(wet); wet.connect(out); out.connect(ac.destination);
    const t0 = ac.currentTime + 0.08, osc = [];
    const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
    function tone(f, at, dur, g, type = 'sine', att = 2.2, rel = 2.6, det = 0) {
      const o = ac.createOscillator(), e = ac.createGain(); o.type = type; o.frequency.value = f; o.detune.value = det;
      e.gain.setValueAtTime(0, t0 + at); e.gain.linearRampToValueAtTime(g, t0 + at + att); e.gain.setValueAtTime(g, t0 + at + Math.max(att, dur - rel)); e.gain.linearRampToValueAtTime(0, t0 + at + dur);
      o.connect(e); e.connect(bus); o.start(t0 + at); o.stop(t0 + at + dur + 0.1); osc.push(o);
    }
    /* chords, voiced low and wide: A add9 · F maj7 · G6 · E m7 · F maj7 · G · A */
    const CH = [[0, 14.5, [45, 52, 59, 61, 64]], [14.5, 24.5, [41, 48, 52, 57, 60]], [24.5, 31, [43, 50, 52, 55, 59]], [31, 37.2, [40, 47, 50, 55, 59]],
      [37.2, 45, [41, 48, 55, 57, 64]], [45, 52.6, [43, 50, 55, 59, 62, 67]], [52.6, 64, [45, 52, 57, 61, 64, 69, 76]]];
    CH.forEach(([a, b, notes]) => notes.forEach((m, i) => { const g = (i === 0 ? 0.09 : 0.045) / (1 + i * 0.12); tone(hz(m), a, b - a + 2.4, g, i === 0 ? 'triangle' : 'sine', 2.4, 2.6, -4); tone(hz(m), a, b - a + 2.4, g * 0.6, 'sine', 2.8, 2.6, 6); }));
    /* a heartbeat from the solids on */
    for (let at = 15; at < 52; at += 1.25) { const k = (at - 15) / 37; tone(hz(33), at, 0.6, 0.12 + 0.12 * k, 'sine', 0.02, 0.55); }
    /* glints: a pentatonic arpeggio that thickens towards the fractal */
    const PENT = [69, 71, 73, 76, 78, 81, 83, 85, 88];
    for (let at = 24.8, i = 0; at < 52.4; i++) { const m = PENT[(i * 3 + (i >> 2)) % PENT.length] + (at > 45 ? 12 : 0); tone(hz(m), at, 1.4, 0.022, 'sine', 0.01, 1.35); at += at < 37 ? 0.62 : at < 45 ? 0.42 : 0.24; }
    /* low impacts at each new idea */
    [6.0, 14.6, 24.6, 31.0, 37.2, 45.0, 52.8].forEach((at, i) => {
      const o = ac.createOscillator(), e = ac.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(95, t0 + at); o.frequency.exponentialRampToValueAtTime(32, t0 + at + 1.4);
      const g = i === 6 ? 0.5 : 0.32; e.gain.setValueAtTime(0, t0 + at); e.gain.linearRampToValueAtTime(g, t0 + at + 0.02); e.gain.exponentialRampToValueAtTime(0.0005, t0 + at + 2.6);
      o.connect(e); e.connect(out); e.connect(verb); o.start(t0 + at); o.stop(t0 + at + 2.8); osc.push(o);
    });
    /* a bell as the signature appears */
    [[hz(81), 0.1], [hz(81) * 2.76, 0.04], [hz(81) * 5.4, 0.02], [hz(88), 0.05]].forEach(([f, g]) => tone(f, 53.0, 8, g, 'sine', 0.01, 7.9));
    out.gain.linearRampToValueAtTime(0.55, t0 + 3); out.gain.linearRampToValueAtTime(0.7, t0 + 45); out.gain.linearRampToValueAtTime(0.85, t0 + 52); out.gain.linearRampToValueAtTime(0.5, t0 + 62);
    lp.frequency.setValueAtTime(500, t0); lp.frequency.linearRampToValueAtTime(1400, t0 + 24); lp.frequency.linearRampToValueAtTime(3200, t0 + 45); lp.frequency.linearRampToValueAtTime(7000, t0 + 52); lp.frequency.linearRampToValueAtTime(2200, t0 + 64);
    return {
      fade(sec = 2.5) { const n = ac.currentTime; out.gain.cancelScheduledValues(n); out.gain.setValueAtTime(out.gain.value, n); out.gain.linearRampToValueAtTime(0, n + sec); setTimeout(() => { osc.forEach((o) => { try { o.stop(); } catch (e) {} }); ac.close(); }, sec * 1000 + 300); },
      mute(on) { ac[on ? 'suspend' : 'resume'](); }
    };
  };

  /* ---------------------------------------------------------------- the film player */
  gfx.film = function (canvas, opts = {}) {
    let E = null, raf = 0, last = 0, t = 0, wall = 0, playing = false, mode = 'poster', cue = -1, ended = false;
    const api = { length: gfx.LENGTH };
    api.ready = gfx.load().then(() => { E = Engine(canvas, { budget: 2.4e6, hq: !!window.__elHQ }); if (!E) throw new Error('no webgl'); return api; });
    function frame(now) {
      raf = requestAnimationFrame(frame);
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0.016; last = now; wall += dt; E.govern(dt);
      if (mode === 'poster') { E.film(54.5 + wall * 0.6, { off: [0, 0.06], fit: 1, alpha: Math.min(1, wall / 1.5) * 0.34 }, wall); return; }
      if (playing) t += dt;
      /* once the title is back, the solid steps back behind it */
      const k = span(t, gfx.LENGTH - 1, gfx.LENGTH + 0.6);
      E.film(t, k > 0 ? { off: [0, 0.1 * k], fit: 1, alpha: 1 - 0.58 * k } : null, wall);
      for (let k = cue + 1; k < CUES.length && CUES[k].t <= t; k++) { cue = k; opts.onCue && opts.onCue(k, CUES[k].clear ? null : CUES[k]); }
      if (!ended && t >= gfx.LENGTH - 1) { ended = true; opts.onEnd && opts.onEnd(); }
    }
    const start = () => { if (!raf && E) { last = 0; raf = requestAnimationFrame(frame); } };
    api.poster = () => api.ready.then(() => { mode = 'poster'; wall = 0; start(); });
    api.play = () => api.ready.then(() => { mode = 'film'; playing = true; t = 0; cue = -1; ended = false; start(); });
    api.stop = () => { playing = false; cancelAnimationFrame(raf); raf = 0; };
    api.seek = (s) => { t = s; mode = 'film'; cue = CUES.findIndex((c) => c.t > s) - 1; if (cue < -1) cue = CUES.length - 1; if (E) E.film(t, null, wall); };
    api.still = (s) => api.ready.then(() => { mode = 'film'; t = s; E.film(t, null, 0); });
    api.destroy = () => { api.stop(); if (E) E.dispose(); E = null; };
    return api;
  };

  /* ---------------------------------------------------------------- the live backdrop of the pages */
  gfx.stage = function (canvas) {
    let E = null, raf = 0, last = 0, wall = 0, kind = 'home', look = { off: [0, 0], fit: 1, alpha: 1 }, cur = { off: [0, 0], fit: 1, alpha: 0 }, scrubFn = null, playing = false, fadeK = 1, nextKind = null;
    const api = {};
    const ready = gfx.load().then(() => { E = Engine(canvas, { budget: 1.8e6, hq: !!window.__elHQ }); if (!E) throw new Error('no webgl'); api.ok = true; if (playing) start(); else once(); })
      .catch(() => { document.body.classList.add('nostage'); });
    api.ready = ready;
    function step(dt) {
      if (!E) return;
      wall += dt;
      if (scrubFn) { const r = scrubFn(wall, dt); if (r) { const k = 1 - Math.exp(-dt * 6); ['fit', 'alpha'].forEach((p) => (cur[p] += ((r[p] != null ? r[p] : 1) - cur[p]) * k)); const o = r.off || [0, 0]; cur.off[0] += (o[0] - cur.off[0]) * k; cur.off[1] += (o[1] - cur.off[1]) * k; if (r.film != null) { E.film(r.film, cur, wall); return; } if (r.kind) kind = r.kind; } }
      else {
        const k = 1 - Math.exp(-dt * 3);
        if (nextKind) { fadeK = Math.max(0, fadeK - dt * 3.5); if (fadeK === 0) { kind = nextKind; nextKind = null; } } else fadeK = Math.min(1, fadeK + dt * 2.2);
        cur.fit += (look.fit - cur.fit) * k; cur.alpha += (look.alpha * ease(fadeK) - cur.alpha) * k; cur.off[0] += (look.off[0] - cur.off[0]) * k; cur.off[1] += (look.off[1] - cur.off[1]) * k;
      }
      E.hero(kind, wall, cur, wall);
    }
    function frame(now) { raf = requestAnimationFrame(frame); const dt = last ? Math.min(0.1, (now - last) / 1000) : 0.016; last = now; if (E) E.govern(dt); step(dt); }
    function start() { if (!raf && E) { last = 0; raf = requestAnimationFrame(frame); } }
    function once() { if (!E) return; if (reduced()) { cur = { off: look.off.slice(), fit: look.fit, alpha: look.alpha }; } step(0.016); }
    api.to = (k, o = {}) => {
      if (k !== kind && !nextKind && cur.alpha > 0.02) nextKind = k; else if (cur.alpha <= 0.02) { kind = k; nextKind = null; }
      look = { off: (o.off || [0, 0]).slice(), fit: o.fit || 1, alpha: o.alpha == null ? 1 : o.alpha };
      if (!playing) { cur = { off: look.off.slice(), fit: look.fit, alpha: look.alpha }; kind = k; nextKind = null; fadeK = 1; once(); }
    };
    api.scrub = (fn) => { scrubFn = fn; };
    api.pointer = (x, y) => { if (E) E.hero && E.pointer(x, y); };
    api.play = () => { playing = true; start(); };
    api.stop = () => { playing = false; cancelAnimationFrame(raf); raf = 0; };
    api.still = () => once();
    return api;
  };
})();
