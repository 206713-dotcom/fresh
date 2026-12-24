/* Blueprint's first picture: a desk lamp on an endless blueprint, drawn live with three.js (../three.min.js). First it is a drawing:
   ten parts apart, in white line, going down stroke by stroke. Then it goes together, turns into the real thing, and the bulb comes on.
   Drag across it and it comes apart again under your finger (one number, `e`, runs from 0, the lamp, to 1, the drawing); let go and
   it settles one way or the other; a tap does the same. While it is apart, pointing at a part says what it is made of.
   Light on the device: 30 frames a second at most, nothing while it is off the screen or the tab is hidden, shadows drawn again only when
   the lamp moves, and one still picture for people who ask for less motion.
   DTHero.mount(host) → stop(). host is .wow-scene, holding canvas.lamp-gl and .lamp-name. DTHero.PARTS: the parts list. */
(function () {
  'use strict';
  const PARTS = [
    { no: 1, name: 'Base', mat: 'Oak (hardwood)', how: 'CNC routed, Danish oil finish', why: 'Heavy and stable, so the lamp does not tip when the arm reaches out; attractive grain.' },
    { no: 2, name: 'Rocker switch', mat: 'ABS', how: 'Injection moulded', why: 'Tough, rigid electrical insulator with a glossy self-finish.' },
    { no: 3, name: 'Bracket', mat: 'Mild steel sheet', how: 'Press folded, powder coated', why: 'Folded from one flat blank; holds the arm and turns on the base. The coating stops rust.' },
    { no: 4, name: 'Lower arm', mat: 'Aluminium tube', how: 'Cut, drilled, anodised', why: 'Two parallel rods make a parallelogram, so the head keeps its angle as the arm moves; light and corrosion resistant.' },
    { no: 5, name: 'Knuckles × 3', mat: 'Brass', how: 'Turned on a lathe', why: 'Machines well and resists wear in the moving joints.' },
    { no: 6, name: 'Springs × 2', mat: 'Spring steel wire', how: 'Coiled, hardened and tempered', why: 'Balance the weight of the arm and shade, so the lamp stays where you put it.' },
    { no: 7, name: 'Upper arm', mat: 'Aluminium tube', how: 'Cut, drilled, anodised', why: 'Low density keeps the weight off the elbow; the cable runs inside the tube.' },
    { no: 8, name: 'Shade', mat: 'Aluminium sheet', how: 'Spun, powder coated', why: 'Metal spinning forms a seamless cone in one piece; aluminium is ductile and carries heat away.' },
    { no: 9, name: 'LED lamp', mat: 'Polycarbonate diffuser', how: 'Injection moulded', why: 'Impact and heat resistant; spreads the light so it does not glare.' },
    { no: 10, name: 'Feet × 4', mat: 'Synthetic rubber', how: 'Compression moulded', why: 'Grip the desk and stop scratches.' },
  ];
  function mount(host) {
    const T = window.THREE, canvas = host.querySelector('canvas.lamp-gl'), tag = host.querySelector('.lamp-name'), wow = host.parentElement;
    const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    let R; try { R = new T.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'low-power' }); } catch (e) { host.classList.add('no-gl'); return () => { }; }
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5), slow = 0; R.setPixelRatio(dpr); R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.12;
    R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.shadowMap.autoUpdate = false;
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, 10, 420), V = (x, y, z) => new T.Vector3(x, y, z), UP = V(0, 1, 0);
    const U = { uB: { value: 1 }, uRim: { value: 0 }, uLit: { value: 0 }, uV: { value: new T.Vector2(1000, 700) } };   // uB: how much of a drawing it is; uRim: how far the drawing has got
    /* every material can turn into a drawing: a flat navy fill, white where the surface turns away from the eye */
    function drawn(m, hot, lift = 0) {
      m.onBeforeCompile = sh => {
        sh.uniforms.uB = U.uB; sh.uniforms.uRim = U.uRim; sh.uniforms.uHot = hot;
        sh.fragmentShader = sh.fragmentShader.replace('void main() {', 'uniform float uB, uRim, uHot;\nvoid main() {').replace('#include <dithering_fragment>', `
          float rim = pow(1. - abs(dot(normalize(normal), normalize(vViewPosition))), 2.6);
          vec3 pen = mix(vec3(.045, .165, .40), mix(vec3(.80, .91, 1.), vec3(1., .72, .32), uHot), clamp(rim * .85 * uRim + uHot * .3 + ${lift.toFixed(2)}, 0., 1.));
          gl_FragColor.rgb = mix(gl_FragColor.rgb + uHot * vec3(.12, .05, 0.), pen, uB);`);
      };
      return m;
    }
    const C = hex => new T.Color(hex).convertSRGBToLinear(), M = (color, o = {}) => Object.assign({ color: C(color), roughness: .55, metalness: .1 }, o);
    const MAT = { steel: M(0x3d5268, { roughness: .4, metalness: .15 }), spring: M(0xb7c2cc, { metalness: .6, roughness: .3 }), oak: M(0xb9793f, { roughness: .7 }), abs: M(0x17202c, { roughness: .3 }), alu: M(0xd5dee6, { metalness: .5, roughness: .28 }), brass: M(0xf0b440, { metalness: .22, roughness: .3 }), shade: M(0xe8502a, { roughness: .38, metalness: .12 }), inner: M(0xfff3dc, { roughness: .6, side: T.BackSide, emissive: C(0xffb765), emissiveIntensity: 0 }), led: M(0xfff1cf, { emissive: C(0xffe0a8), emissiveIntensity: 0, roughness: .3 }), rubber: M(0x1b2430, { roughness: .9 }) };
    // a line two pixels wide: every edge is a thin strip that faces the eye
    function penOf(c) { return new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { uC: { value: new T.Vector3(...c) }, uO: { value: 1 }, uW: { value: 2 }, uV: U.uV }, vertexShader: 'attribute vec3 to; attribute float s; uniform vec2 uV; uniform float uW; void main() { vec4 a = projectionMatrix * modelViewMatrix * vec4(position, 1.), b = projectionMatrix * modelViewMatrix * vec4(to, 1.); vec2 d = (b.xy / b.w - a.xy / a.w) * uV; d = length(d) > .0001 ? normalize(d) : vec2(1., 0.); a.xy += vec2(-d.y, d.x) * s * uW / uV * a.w; a.z -= .0009 * a.w; gl_Position = a; }', fragmentShader: 'uniform vec3 uC; uniform float uO; void main() { gl_FragColor = vec4(uC, uO); }' }); }
    function strokes(edges, m) {
      const e = edges.attributes.position.array, n = e.length / 6, a = new Float32Array(n * 12), b = new Float32Array(n * 12), s = new Float32Array(n * 4), ix = new Uint32Array(n * 6);
      for (let i = 0; i < n; i++) { const A = [e[i * 6], e[i * 6 + 1], e[i * 6 + 2]], B = [e[i * 6 + 3], e[i * 6 + 4], e[i * 6 + 5]]; a.set([...A, ...A, ...B, ...B], i * 12); b.set([...B, ...B, ...A, ...A], i * 12); s.set([1, -1, -1, 1], i * 4); ix.set([0, 1, 2, 2, 1, 3].map(v => v + i * 4), i * 6); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(a, 3)); g.setAttribute('to', new T.BufferAttribute(b, 3)); g.setAttribute('s', new T.BufferAttribute(s, 1)); g.setIndex(new T.BufferAttribute(ix, 1)); const o = new T.Mesh(g, m); o.frustumCulled = false; o.userData.n = n; o.renderOrder = 2; return o;
    }
    const lamp = new T.Group(); scene.add(lamp);
    const parts = [], hots = {}, group = {}, pen = penOf([.93, .97, 1]), penHot = penOf([1, .76, .4]);
    function add(geo, spec, part, pos, dir, quat, edges = true) {
      const g = new T.Group(), hot = hots[part] || (hots[part] = { value: 0 }), m = new T.Mesh(geo, drawn(new T.MeshStandardMaterial(spec), hot, part === 6 ? .5 : 0)); m.castShadow = spec.side !== T.BackSide && part !== 9; m.receiveShadow = true; m.userData.part = part; g.add(m);
      let line = null; if (edges) { line = strokes(new T.EdgesGeometry(geo, edges === true ? 28 : edges), pen); g.add(line); }
      g.position.copy(pos); if (quat) g.quaternion.copy(quat); lamp.add(g); parts.push({ g, m, line, part, home: pos.clone(), dir: V(...dir) }); return g;
    }
    const along = (a, b) => new T.Quaternion().setFromUnitVectors(UP, b.clone().sub(a).normalize()), zAxis = new T.Quaternion().setFromAxisAngle(V(1, 0, 0), Math.PI / 2);
    const slab = (w, h, d, r, b) => { const s = new T.Shape(), x = w / 2, y = d / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y); s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y); const g = new T.ExtrudeGeometry(s, { depth: h - b * 2, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 3, curveSegments: 18, steps: 1 }); g.translate(0, 0, -h / 2 + b); g.rotateX(-Math.PI / 2); return g; };
    /* the lamp, in centimetres */
    add(slab(17, 2.4, 11, 2.2, .22), MAT.oak, 1, V(0, 1.2, 0), [1, -2.2, 0]);
    add(slab(2.6, .9, 1.9, .35, .12), MAT.abs, 2, V(5.2, 2.8, 2.4), [2.5, 3.2, 5]);
    const P0 = V(-4.8, 4.4, 0), P1 = V(-1.8, 17, 0), P2 = V(8.2, 21.5, 0), d = V(.42, -1, 0).normalize(), mid2 = (a, b) => a.clone().add(b).multiplyScalar(.5), Z = z => V(0, 0, z);
    add(new T.CylinderGeometry(2.3, 2.5, .5, 40), MAT.steel, 3, V(-4.8, 2.65, 0), [-1.8, .8, 1]);
    [-1.25, 1.25].forEach(z => add(new T.BoxGeometry(2.6, 2.6, .28), MAT.steel, 3, V(-4.8, 4.1, z), [-1.8, .8, 1 + z]));
    [-.62, .62].forEach(z => add(new T.CylinderGeometry(.36, .36, P0.distanceTo(P1), 20), MAT.alu, 4, mid2(P0, P1).add(Z(z)), [-.4, 1, 4], along(P0, P1)));
    add(new T.CylinderGeometry(1.1, 1.1, 2.2, 32), MAT.brass, 5, P0.clone(), [-.4, .4, -5], zAxis); add(new T.CylinderGeometry(.95, .95, 1.9, 32), MAT.brass, 5, P1.clone(), [-1.5, 3.2, -3], zAxis); add(new T.CylinderGeometry(.8, .8, 1.6, 32), MAT.brass, 5, P2.clone(), [1.6, 5, -5], zAxis);
    const a = P1.clone().sub(P0).normalize(), back = V(-a.y, a.x, 0).multiplyScalar(1.35), S0 = P0.clone().add(back).addScaledVector(a, .6), S1 = P0.clone().add(back).addScaledVector(a, 7.2);
    class Helix extends T.Curve { constructor(r, l, t) { super(); this.r = r; this.l = l; this.t = t; } getPoint(u, o = new T.Vector3()) { const q = u * this.t * Math.PI * 2; return o.set(this.r * Math.cos(q), (u - .5) * this.l, this.r * Math.sin(q)); } }
    const spring = new T.TubeGeometry(new Helix(.42, S0.distanceTo(S1), 15), 200, .085, 6, false);
    [-.62, .62].forEach(z => add(spring, MAT.spring, 6, mid2(S0, S1).add(Z(z)), [-1.6, 6, z * 2], along(S0, S1), false));
    [-.5, .5].forEach(z => add(new T.CylinderGeometry(.32, .32, P1.distanceTo(P2), 20), MAT.alu, 7, mid2(P1, P2).add(Z(z)), [.4, 4.4, 3], along(P1, P2)));
    // the shade is spun: one seamless curve turned round
    const prof = [[1.35, 0], [1.5, -.1], [1.62, -.5], [1.72, -1.2], [2.05, -2.1], [2.75, -3.2], [3.7, -4.4], [4.5, -5.5], [4.62, -5.75]].map(([r, y]) => new T.Vector2(r, y + 2.9)), curve = new T.SplineCurve(prof).getPoints(40).reverse(), Q = new T.Quaternion().setFromUnitVectors(UP, d.clone().negate()), SC = P2.clone().addScaledVector(d, 2.9), SD = [2.6, 1.6, 0];
    const outer = new T.LatheGeometry(curve, 56), rimG = new T.TorusGeometry(4.62, .1, 10, 72); rimG.rotateX(Math.PI / 2); rimG.translate(0, -2.85, 0);
    add(outer, Object.assign({}, MAT.shade, { side: T.FrontSide }), 8, SC, SD, Q, 20); add(outer, MAT.inner, 8, SC, SD, Q, false); add(rimG, MAT.shade, 8, SC, SD, Q, false);
    add(new T.CylinderGeometry(1.36, 1.36, .5, 40), MAT.shade, 8, P2.clone().addScaledVector(d, .02), SD, Q); add(new T.CylinderGeometry(.5, .7, .9, 28), MAT.brass, 8, P2.clone().addScaledVector(d, -.6), SD, Q);
    const bulb = P2.clone().addScaledVector(d, 4), BD = [2.6, -5.4, 0];
    add(new T.SphereGeometry(1.4, 32, 20), MAT.led, 9, bulb, BD, Q, 40); add(new T.CylinderGeometry(.75, .95, 1.5, 28), MAT.steel, 9, bulb.clone().addScaledVector(d, -1.5), BD, Q);
    [[-6.6, -3.6], [6.6, -3.6], [-6.6, 3.6], [6.6, 3.6]].forEach(([x, z]) => add(new T.CylinderGeometry(.9, .9, .5, 26), MAT.rubber, 10, V(x, -.25, z), [1 + x * .15, -3.6, z * .3]));
    const D0 = 5.2;   // apart, the whole lamp lifts so its feet still clear the paper
    /* the paper: a grid without end, and the lamp's own drawing on it */
    const paper = sheet(T), floorM = new T.MeshStandardMaterial({ map: paper, roughness: .92, metalness: 0 });
    floorM.onBeforeCompile = sh => {
      // lamplight on blue paper is gold, as the eye sees it: what the bulb gives is set apart from the other lights and warmed
      const lights = T.ShaderChunk.lights_fragment_begin.replace('#if ( NUM_DIR_LIGHTS > 0 )', 'bulbLit = reflectedLight.directDiffuse;\n#if ( NUM_DIR_LIGHTS > 0 )');
      sh.fragmentShader = sh.fragmentShader.replace('#include <lights_fragment_begin>', 'vec3 bulbLit = vec3(0.);\n' + lights + '\nfloat gold = dot(bulbLit, vec3(.2, .4, .4)), dusk = (1. - .9 * clamp(gold * 3.4, 0., 1.)) * (1. - .42 * uLit); reflectedLight.indirectDiffuse *= dusk; reflectedLight.directDiffuse = (reflectedLight.directDiffuse - bulbLit) * dusk + gold * vec3(1.75, 1.02, .3);');
      sh.uniforms.uB = U.uB; sh.uniforms.uLit = U.uLit; sh.fragmentShader = sh.fragmentShader.replace('void main() {', 'uniform float uB, uLit;\nvoid main() {').replace('#include <fog_fragment>', 'gl_FragColor.rgb = mix(gl_FragColor.rgb, pow(texture2D(map, vUv).rgb, vec3(.8)) * .62, uB * .8);\n#include <fog_fragment>'); };
    const floor = new T.Mesh(new T.PlaneGeometry(480, 480), floorM); floor.rotation.x = -Math.PI / 2; floor.position.y = -.5; floor.receiveShadow = true; scene.add(floor);
    const NIGHT = 0x123c86; scene.background = C(NIGHT); scene.fog = new T.Fog(C(NIGHT), 62, 190);
    const shade = new T.Mesh(new T.PlaneGeometry(27, 20), new T.MeshBasicMaterial({ map: glow(T), color: 0x020a1e, transparent: true, depthWrite: false, opacity: .6, fog: false })); shade.rotation.x = -Math.PI / 2; shade.position.set(-.4, -.47, .4); scene.add(shade);
    /* what lies about on it: a pencil, a steel rule, a set square */
    const things = new T.Group(); scene.add(things);
    const thing = (geo, spec, x, y, z, ry, hot = { value: 0 }) => { const m = new T.Mesh(geo, drawn(new T.MeshStandardMaterial(spec), hot)); m.castShadow = m.receiveShadow = true; m.position.set(x, y, z); m.rotation.y = ry; m.add(strokes(new T.EdgesGeometry(geo, 30), pen)); things.add(m); return m; };
    const lie = g => { g.rotateZ(Math.PI / 2); return g; };
    const pencil = thing(lie(new T.CylinderGeometry(.42, .42, 13, 6)), M(0xf2a71b, { roughness: .45 }), 0, -.08, 0, 0), tip = (g, spec, x) => { const m = new T.Mesh(lie(g), drawn(new T.MeshStandardMaterial(spec), { value: 0 })); m.position.x = x; m.castShadow = true; pencil.add(m); };
    tip(new T.CylinderGeometry(.42, .12, 1.5, 6), M(0xf0cf9c, { roughness: .8 }), 7.25); tip(new T.CylinderGeometry(.12, .01, .42, 6), M(0x232a33), 8.2); tip(new T.CylinderGeometry(.44, .44, .9, 20), M(0xc7d0d8, { metalness: .6, roughness: .3 }), -6.9); tip(new T.CylinderGeometry(.42, .42, .8, 20), M(0xe57f78, { roughness: .8 }), -7.7);
    pencil.position.set(14.5, -.08, 9.4); pencil.rotation.y = .5;
    const rule = thing(new T.BoxGeometry(30, .14, 2.6), M(0xffffff, { metalness: .35, roughness: .34, map: ruleMap(T) }), -11.5, -.42, 9.6, -.13);
    const sq = new T.Shape(); sq.moveTo(0, 0); sq.lineTo(19, 0); sq.lineTo(0, 11); sq.lineTo(0, 0); const cut = new T.Path(); cut.moveTo(2.6, 2.4); cut.lineTo(2.6, 6.8); cut.lineTo(10.2, 2.4); cut.lineTo(2.6, 2.4); sq.holes.push(cut);
    const sqG = new T.ExtrudeGeometry(sq, { depth: .22, bevelEnabled: false }); sqG.rotateX(-Math.PI / 2); thing(sqG, M(0xe06a3a, { roughness: .25, transparent: true, opacity: .62 }), 15, -.44, -9, -.35);
    /* the light: the bulb's own beam, a cool fill so the lamp reads in the dark, a warm bounce off the paper */
    scene.add(new T.HemisphereLight(C(0x9cc0ff), C(0x16356e), .5)); const key = new T.DirectionalLight(C(0xdfeaff), .62); key.position.set(-22, 30, 40); scene.add(key); const rimL = new T.DirectionalLight(C(0x8fb6ff), .75); rimL.position.set(-26, 24, -34); scene.add(rimL);
    const beam = new T.SpotLight(C(0xffd08a), 0, 90, .92, .55, 1.1); beam.castShadow = true; beam.shadow.mapSize.set(1024, 1024); beam.shadow.camera.near = 1.5; beam.shadow.bias = -.0012; beam.shadow.normalBias = .04; beam.shadow.radius = 4; scene.add(beam, beam.target);
    const bounce = new T.PointLight(C(0xffb566), 0, 34, 1.6); bounce.position.set(12, 3, -4); scene.add(bounce);
    const coneG = new T.CylinderGeometry(3.5, 16.5, 18, 64, 1, true); coneG.translate(0, -9, 0);
    const cone = new T.Mesh(coneG, new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { uI: { value: 0 } }, vertexShader: 'varying vec3 vN, vP; varying float vH; void main() { vH = -position.y / 18.; vec4 p = modelViewMatrix * vec4(position, 1.); vP = p.xyz; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * p; }', fragmentShader: 'varying vec3 vN, vP; varying float vH; uniform float uI; void main() { float f = pow(abs(dot(normalize(vN), normalize(-vP))), 2.2); gl_FragColor = vec4(1., .66, .2, uI * f * pow(1. - vH, 1.3) * .42); }' })); cone.quaternion.copy(new T.Quaternion().setFromUnitVectors(UP, V(-.2, 1, 0).normalize())); scene.add(cone);
    const halo = new T.Sprite(new T.SpriteMaterial({ map: glow(T), color: 0xffa640, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0, fog: false })); halo.scale.set(15, 15, 1); scene.add(halo);
    // dust, seen only in the beam
    const N = 90, dp = new Float32Array(N * 3), seed = Array.from({ length: N }, (_, i) => { const r = k => { const v = Math.sin(i * 91.7 + k * 47.3) * 43758.5; return v - Math.floor(v); }; return { a: r(1) * 6.283, r: Math.sqrt(r(2)), h: r(3), v: .008 + r(4) * .02 }; }), dg = new T.BufferGeometry(); dg.setAttribute('position', new T.BufferAttribute(dp, 3));
    const motes = new T.Points(dg, new T.PointsMaterial({ color: 0xffe2ad, size: .17, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending, map: glow(T) })); motes.frustumCulled = false; scene.add(motes);
    // where each part came from: thin lines from its place to where it is now
    const lead = new T.BufferGeometry(), lp = new Float32Array(parts.length * 6); lead.setAttribute('position', new T.BufferAttribute(lp, 3)); const leads = new T.LineSegments(lead, new T.LineBasicMaterial({ color: 0x9cc4ff, transparent: true, opacity: .5, fog: false })); leads.frustumCulled = false; lamp.add(leads);

    parts.forEach((x, i) => { x.lead = x.part === 5 || x.part === 10 || parts.findIndex(y => y.part === x.part) === i; });
    let W = 0, H = 0, yaw = -.12, yawTo = -.12, dist = 60, tall = false;
    function size() {
      W = host.clientWidth; H = host.clientHeight; if (!W || !H) return; R.setSize(W, H, false); U.uV.value.set(W, H); [pen, penHot].forEach(m => { m.uniforms.uW.value = Math.max(1.5, H / 520) * (tall ? .9 : 1); }); cam.aspect = W / H;
      tall = getComputedStyle(wow).gridTemplateRows.split(' ').length > 1;
      const copy = wow.querySelector('.wow-copy'), words = tall ? Math.max(...[...copy.children].map(x => x.offsetTop + x.offsetHeight)) : 0, room = H - words;
      const unit = tall ? Math.min(room * .9 / 27, W * .92 / 25) : Math.min(H * .8 / 27, W * .5 / 25);   // pixels to a centimetre at the lamp
      dist = H / (2 * Math.tan(cam.fov * Math.PI / 360) * unit); scene.fog.near = dist * (tall ? 1.02 : .98); scene.fog.far = dist * (tall ? 2.1 : 2.5);
      const sx = tall ? W * .47 : W * (W > 1400 ? .67 : .7), sy = tall ? words + room * .5 : H * .5;
      cam.setViewOffset(W, H, W / 2 - sx, H / 2 - sy, W, H); cam.updateProjectionMatrix(); wake();
    }
    /* time */
    let e = 1, to = 1, vel = 0, draw = still ? 1 : 0, lit = 0, litAt = 0, held = null, hot = 0, next = 0, started = performance.now(), visible = true, raf = 0, last = 0, lastDraw = 0, dead = false, moved = true, opened = false;
    const S = (a0, b0, x) => { x = Math.max(0, Math.min(1, (x - a0) / (b0 - a0))); return x * x * (3 - 2 * x); };
    const p3 = V(0, 0, 0), q3 = V(0, 0, 0);
    function pose() {
      const n = parts.length;
      for (let i = 0; i < n; i++) { const x = parts[i], k = S(0, 1, Math.max(0, Math.min(1, e * 1.35 - (x.part % 5) * .07))) * (e > 1 ? e : 1); x.g.position.copy(x.home).addScaledVector(x.dir, k); x.g.position.y += D0 * k; if (x.part === 1) x.g.position.y = x.home.y + (D0 - 2.2) * k; const own = x.lead; lp.set(!own ? [0, 0, 0, 0, 0, 0] : [x.home.x, x.home.y + (x.part === 10 || x.part === 1 ? 0 : (D0 - 2.2) * k * .4), x.home.z, x.g.position.x, x.g.position.y, x.g.position.z], i * 6); }
      lead.attributes.position.needsUpdate = true; leads.material.opacity = .42 * S(.3, .9, e) * S(.7, 1, draw);
      const b = S(.04, .42, e); U.uB.value = b; U.uRim.value = S(.1, .8, draw); pen.uniforms.uO.value = penHot.uniforms.uO.value = b * .95; pen.visible = b > .01; shade.material.opacity = (1 - S(0, .5, e)) * .62;
      if (draw < 1) { const all = parts.length; parts.forEach((x, i) => { const u = S(0, 1, draw * 1.9 - (x.part - 1) / 10 * .9); x.m.visible = u > .02; if (x.line) x.line.geometry.setDrawRange(0, Math.ceil(x.line.userData.n * u) * 6); }); }
      else if (draw === 1) parts.forEach(x => { x.m.visible = true; if (x.line) x.line.geometry.setDrawRange(0, Infinity); });
      lamp.updateMatrixWorld(true);
      bulbNow(p3); beam.position.copy(p3).addScaledVector(d, -.4); beam.target.position.set(p3.x + 4.4, -.5, p3.z); beam.target.updateMatrixWorld(); cone.position.copy(p3).addScaledVector(d, 1.5); halo.position.copy(p3).addScaledVector(d, .6);
      R.shadowMap.needsUpdate = true;
    }
    const bulbNow = o => parts.find(x => x.part === 9).g.getWorldPosition(o);
    function shine() {
      const i = lit; U.uLit.value = i; beam.intensity = i * 6; bounce.intensity = i * 1.6; cone.material.uniforms.uI.value = i; cone.visible = halo.visible = motes.visible = i > .01; halo.material.opacity = i * .5; motes.material.opacity = i * .8;
      parts.forEach(x => { if (x.part === 9 && x.m.material.emissive.r > 0) x.m.material.emissiveIntensity = i * 1.25; if (x.m.material.side === T.BackSide) x.m.material.emissiveIntensity = i * .8; });
      host.style.setProperty('--lit', i.toFixed(2));
    }
    function dust(t) { bulbNow(q3); for (let i = 0; i < N; i++) { const s = seed[i], h = (s.h + t * s.v) % 1, r = (3 + h * 11) * s.r * .92; dp[i * 3] = q3.x + h * 4 + Math.cos(s.a + t * .1) * r; dp[i * 3 + 1] = q3.y - 2 - h * (q3.y - 2); dp[i * 3 + 2] = q3.z + Math.sin(s.a + t * .1) * r; } dg.attributes.position.needsUpdate = true; }
    function eye(t) { const y = yaw + (still ? 0 : Math.sin(t * .22) * .05), up = tall ? .36 : .33; const far = dist * (1 + .27 * S(0, 1, e)); cam.position.set(Math.sin(y) * Math.cos(up) * far + 2, 11 + Math.sin(up) * far, Math.cos(y) * Math.cos(up) * far); cam.lookAt(2, 11 + 1.6 * S(0, 1, e), 0); }
    function wake() { moved = true; if (!raf && !dead && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } }
    function frame(now) {
      raf = 0; if (dead || !visible || document.hidden || !W) return;
      const dt = Math.min(.1, (now - last) / 1000 || 0); last = now; const t = now / 1000, T0 = (now - started) / 1000;
      if (!still) {
        if (draw < 1) { draw = Math.min(1, draw + dt / 2.5); moved = true; if (draw === 1) next = now + 650; }
        else if (!opened && now > next && !held) { opened = true; to = 0; next = now + 20000; }
        else if (!held && opened && now > next) { to = to ? 0 : 1; next = now + (to ? 5200 : 20000); if (!to) say(0); }
        if (!held && (Math.abs(to - e) > .0005 || Math.abs(vel) > .0005)) { vel += ((to - e) * 16 - vel * 7.4) * dt; e += vel * dt; if (to === 0 && e < 0) { e = 0; vel = 0; } moved = true; } else if (!held) e = to;
        yaw += (yawTo - yaw) * Math.min(1, dt * 5);
        // the bulb: two short flickers, then on
        const want = e < .02 && draw === 1; if (want && !litAt) litAt = now; if (!want) litAt = 0;
        const s = litAt ? (now - litAt) / 1000 - .25 : -1, was = lit; lit = s < 0 ? Math.max(0, lit - dt * 7) : s < .07 ? .75 : s < .15 ? .12 : s < .22 ? .6 : s < .3 ? .2 : Math.min(1, Math.max(.2, lit) + dt * 3.2); if (lit !== was) moved = true;
      }
      raf = still ? 0 : requestAnimationFrame(frame);
      if (now - lastDraw < 31) return; const gap = now - lastDraw; lastDraw = now;
      // a slow device gets fewer pixels, never fewer frames
      if (gap < 400) slow = gap > 58 ? slow + 1 : Math.max(0, slow - 1); if (slow > 12 && dpr > .6) { slow = 0; dpr = Math.max(.6, dpr * .75); R.setPixelRatio(dpr); size(); }
      if (moved) { moved = false; pose(); shine(); }
      eye(t); if (lit) dust(t); R.render(scene, cam); if (hot) label();
    }
    /* pulling it apart */
    const ray = new T.Raycaster(), pt = new T.Vector2();
    function under(x, y) { const r = canvas.getBoundingClientRect(); pt.set((x - r.left) / r.width * 2 - 1, -(y - r.top) / r.height * 2 + 1); ray.setFromCamera(pt, cam); const h = ray.intersectObjects(parts.map(p => p.m).filter(m => m.visible), false)[0]; return h ? h.object.userData.part : 0; }
    function say(n) { if (n === hot) return; if (hot) hots[hot].value = 0; parts.forEach(x => { if (x.line) x.line.material = x.part === n ? penHot : pen; }); hot = n; if (n) { hots[n].value = 1; const p = PARTS[n - 1]; tag.textContent = p.name + ' · ' + p.mat; } tag.classList.toggle('is-on', !!n); wake(); }
    function label() { const x = parts.find(p => p.part === hot); x.g.getWorldPosition(q3).project(cam); const w = tag.offsetWidth / 2 + 12; tag.style.transform = `translate(${Math.max(w, Math.min(W - w, (q3.x * .5 + .5) * W)).toFixed(1)}px, ${Math.max(70, (-q3.y * .5 + .5) * H - 34).toFixed(1)}px) translate(-50%, -100%)`; }
    const down = ev => { if (ev.button || still && !visible) return; held = { x: ev.clientX, y: ev.clientY, e, yaw: yawTo, id: ev.pointerId, far: 0 }; };
    const move = ev => {
      if (!held) { if (ev.pointerType === 'mouse' && ev.target === canvas && draw === 1) say(e > .5 ? under(ev.clientX, ev.clientY) : 0); return; }
      if (ev.pointerId !== held.id) return; const dx = ev.clientX - held.x; held.far = Math.max(held.far, Math.abs(dx)); if (held.far < 6) return;
      if (!held.took) { held.took = true; try { canvas.setPointerCapture(held.id); } catch (x) { } host.classList.add('is-held'); draw = 1; opened = true; }
      const pull = Math.abs(dx) / Math.min(W * .42, 420); e = Math.max(0, Math.min(1.12, held.e < .5 ? held.e + pull : held.e - pull)); yawTo = Math.max(-.7, Math.min(.6, held.yaw + dx / W * .7)); vel = 0; if (e < .5) say(0); wake(); if (still) { lit = e < .02 ? 1 : 0; }
    };
    const up = ev => { if (!held || ev.pointerId !== held.id) return; const h = held; held = null; host.classList.remove('is-held');
      if (h.far < 6) { if (ev.type !== 'pointerup' || ev.target !== canvas || draw < 1) return; const n = e > .5 && ev.pointerType !== 'mouse' ? under(ev.clientX, ev.clientY) : 0; if (n && n !== hot) { say(n); next = performance.now() + 9000; return; } to = e > .5 ? 0 : 1; }
      else to = h.e < .5 ? (e > .28 ? 1 : 0) : (e < .72 ? 0 : 1);
      if (still) { e = to; lit = to ? 0 : 1; } if (!to) say(0); opened = true; yawTo = Math.max(-.3, Math.min(.2, yawTo)); next = performance.now() + (to ? 9000 : 24000); wake(); };
    canvas.addEventListener('pointerdown', down); addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up); canvas.addEventListener('pointerleave', () => { if (!held) say(0); });
    const ro = new ResizeObserver(size); ro.observe(host); const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; wake(); }); io.observe(canvas); const vis = () => wake(); document.addEventListener('visibilitychange', vis);
    canvas.addEventListener('webglcontextlost', ev => { ev.preventDefault(); host.classList.add('no-gl'); });
    if (still) { e = to = 0; lit = 1; draw = 1; opened = true; } size(); host.classList.add('is-ready');
    return () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', vis); removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); R.dispose(); try { R.forceContextLoss(); } catch (x) { } };
  }
  /* the paper: 120 cm of it to a repeat, 10 cm squares ruled in centimetres; the lamp's side view and plan are drawn on the middle one */
  function sheet(T) {
    const c = document.createElement('canvas'), n = c.width = c.height = 2048, x = c.getContext('2d'), k = n / 80; x.fillStyle = '#1f5cc0'; x.fillRect(0, 0, n, n);
    for (let i = 0; i <= 80; i++) { x.fillStyle = i % 10 ? (i % 5 ? 'rgba(190,220,255,.13)' : 'rgba(190,220,255,.2)') : 'rgba(214,234,255,.42)'; const w = i % 10 ? 2 : 3; x.fillRect(i * k - w / 2, 0, w, n); x.fillRect(0, i * k - w / 2, n, w); }
    const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(6, 6); t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t;
  }
  function ruleMap(T) { const c = document.createElement('canvas'); c.width = 1500; c.height = 130; const x = c.getContext('2d'); x.fillStyle = '#c9d2da'; x.fillRect(0, 0, 1500, 130); x.fillStyle = '#1f2a36'; for (let i = 0; i <= 290; i++) x.fillRect(25 + i * 5, 0, 1.6, i % 10 ? (i % 5 ? 26 : 38) : 54); x.font = '600 30px Geist, sans-serif'; x.textAlign = 'center'; for (let i = 1; i < 29; i++) x.fillText(i, 25 + i * 50, 88); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t; }
  function glow(T) { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.18, 'rgba(255,255,255,.5)'); g.addColorStop(.5, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c); }
  window.DTHero = { mount, PARTS };
})();
