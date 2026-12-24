// Fresh Showcase · islands made of blocks. Any island can come apart into small blocks that fly off and build the next one, and the mouse or a tap
// can knock blocks loose for a moment. sky.js decides when; this file knows how.
//   const X = FreshBlocks(st, how many)      st is FreshIsle.stage(...)
//   X.cells(group)                           -> the island as blocks: where each one sits, its colour, and which places are filled
//   X.wall(list)                             -> every build's poster on one winding wall, and the same wall as blocks
//   X.set(a, b)                              the blocks go from a to b (two of the above; b may be null), X.u says how far: 0 to 1
//   X.loosen(o, 0 | 1) and X.tighten(o)      an island whose surface comes away block by block (0: it is leaving, 1: it is arriving), and back
// Every block has its own moment to leave and to land, worked out from its place by the graphics card, for the block and for the piece of island it
// stands for alike. So the piece disappears exactly when its block sets off, and nothing is sent to the card in a frame but a few numbers.
(() => {
  const T = window.THREE; if (!T || !window.FreshIsle) return;
  const GRID = .37;                                     // the grid is shifted a little, so that the ground at y = 0 does not lie on the edge of a layer
  const TIMES = `
float hsh(vec3 p){p=fract(p*.1031+.5);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float outAt(float h,float q){return .015+.27*(.45*h+.55*(1.-q));}
float inAt(float h,float q){return .69+.29*(.4*h+.6*q);}`;
  // how loose a place is, above 0 once its block has come away: near the mouse and where it has just been, where a tap's wave passes, or everywhere while held
  const STIR = `
uniform vec4 trail[5];uniform vec4 wave;uniform float hold;
float stir(vec3 c,float h){float l=0.;for(int i=0;i<5;i++)l=max(l,trail[i].w*(1.-smoothstep(.1,1.,distance(c,trail[i].xyz)*.74)));
if(wave.w>=0.)l=max(l,(1.-wave.w)*(1.-smoothstep(0.,1.5,abs(distance(c,wave.xyz)-wave.w*8.))));
l=max(l,hold*(1.15-.3*h));return l-(.1+.22*h);}`;

  const VERT = `
attribute vec4 aP,bP,aC,bC,aI,bI;attribute float aY,bY;attribute vec3 rnd;
uniform float u,t,road,chunk,size,flatA,flatB;uniform mat4 mA,mB;uniform vec3 mid,sunDir,sunCol,over,under,warm,warm2;uniform vec4 ray;uniform vec3 eye;
varying vec3 vC;varying vec2 vU;varying float vF;
${TIMES}${STIR}
vec3 yaw(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(p.x*c+p.z*s,p.y,p.z*c-p.x*s);}
vec3 spin(vec3 p,vec3 k,float a){float c=cos(a),s=sin(a);return p*c+cross(k,p)*s+k*dot(k,p)*(1.-c);}
// the shapes the crowd makes on its way, about 10 across. e is the block's place in the crowd (0 to 1), r two random numbers
vec3 way(float e,vec2 r){float a,R;
if(road<.5){a=r.x*6.283+u*3.2;float z=r.y*2.-1.,q=sqrt(max(0.,1.-z*z));R=2.6+4.6*fract(r.x*13.7);return vec3(cos(a)*q*R,z*R*.85+.7,sin(a)*q*R*1.1+1.5);}   // a bang
if(road<1.5){a=e*27.+u*15.+t*.7;R=.5+3.6*pow(e,1.4)+(r.x-.5)*.9;return vec3(cos(a)*R,e*9.4-4.6+(r.y-.5)*.8,sin(a)*R);}                                     // a twister
if(road<2.5){float c=e;if(fract(r.y*7.)<.2){c=floor(e*24.)/24.;a=c*12.5-u*9.-t*.4;R=(r.y*2.-1.)*2.5;return vec3((c-.5)*19.-2.5+(r.x-.5)*.16,cos(a)*R+(c-.5)*3.4+.7,sin(a)*R+.6);}
a=e*12.5-u*9.-t*.4+(r.x>.5?3.1416:0.);R=2.7+(r.y-.5)*.34;return vec3((e-.5)*19.-2.5+(fract(r.x*17.)-.5)*.34,cos(a)*R+(e-.5)*3.4+.7,sin(a)*R+.6);}                                 // DNA, right across the sky
if(road<3.5){vec2 g=vec2(r.x-.5,r.y-.5)*vec2(21.,13.);return vec3(g.x-2.5,sin(g.x*.75+u*10.+t*.6)*.95+sin(g.y*.9-u*7.)*.7-.6,g.y+.5);}                       // a sea
if(road<4.5){a=r.x*6.283+u*4.+t*.3;if(fract(r.y*11.)<.42){R=3.5+1.7*fract(r.y*37.);R+=step(4.3,R)*.3;return spin(vec3(cos(a)*R,(r.y-.5)*.06,sin(a)*R),vec3(.5,0.,.866),.5)+vec3(0.,.9,0.);}
float z=e*2.-1.,q=sqrt(max(0.,1.-z*z));return vec3(cos(a)*q*2.2,z*2.2+.9,sin(a)*q*2.2);}                                                              // a planet and its ring
if(road<5.5){a=e*12.566-u*12.;R=6.4-3.*e+(r.x-.5)*1.6;return vec3(cos(a)*R,(e-.5)*11.+(r.y-.5)*1.6,sin(a)*R+1.);}                                           // a wide swirl
return vec3((r.x-.5)*6.,7.+r.y*5.,(fract(r.x*31.)-.5)*5.);}                                                                                              // rain
void main(){
float ha=hsh(aI.xyz),hb=hsh(bI.xyz),ra=outAt(ha,aI.w),rb=inAt(hb,bI.w),w=clamp((u-ra)/(rb-ra),0.,1.),k=u>ra?0.:max(0.,stir(aP.xyz,ha));
if(u>=rb||(u<=ra&&k<=0.)){gl_Position=vec4(0.,0.,9.,1.);return;}
float bump=sin(w*3.14159),one=smoothstep(0.,.43,w),two=smoothstep(.55,1.,w),big=1.+bump*(rnd.y>.97?1.4:-chunk);
vec3 ax=normalize(vec3(rnd.y-.5,fract(rnd.z*5.3)-.5,fract(rnd.y*7.3)-.5)+.002);
float turn=6.28318*floor(1.+rnd.z*2.99)*smoothstep(0.,1.,w)+k*(rnd.y>.5?3.4:-3.4);
vec3 sq=vec3(1.,1.,mix(flatA,flatB,two)),o=spin(position*sq*big,ax,turn),n=spin(normal,ax,turn);
mat3 A=mat3(mA),B=mat3(mB);vec3 oa=A*yaw(o,aY)*aP.w,ob=B*yaw(o,bY)*bP.w,na=A*yaw(n,aY),nb=B*yaw(n,bY);
// knocked loose where it stands: out from the island and towards you, and round it while the whole island is held apart
vec3 at=aP.xyz;if(k>0.){at+=normalize(aP.xyz-vec3(0.,.3,0.)+(rnd-.5)*.9)*k*(1.45+hold*2.);at=yaw(at,k*hold*sin(t*1.7+rnd.y*6.)*.9);}
vec3 p=mix(mix((mA*vec4(at,1.)).xyz,mid+way(rnd.x,rnd.yz)*size,one),(mB*vec4(bP.xyz,1.)).xyz,two);
if(ray.w>0.){vec3 d=p-eye,q=d-ray.xyz*dot(d,ray.xyz);float l=length(q)+.001;p+=q/l*1.7*exp(-l*l*.4)*bump*ray.w;}    // in the air they make way for the mouse
p+=mix(oa,ob,two);
n=normalize(mix(na,nb,two));vec3 c=mix(aC.rgb,bC.rgb,smoothstep(.3,.75,w));float lit=mix(aC.a,bC.a,smoothstep(.72,1.,w));
float dull=bump*.7*(1.-smoothstep(.3,.8,max(c.r,max(c.g,c.b))));c=mix(c,mix(warm,warm2,step(.5,fract(rnd.z*17.))),dull);                        // rock turns the colours of the next sky while it flies
c=mix(c*(mix(under,over,n.y*.5+.5)+sunCol*max(0.,dot(n,sunDir))),c,lit);
c+=vec3(1.,.93,.66)*.34*(max(0.,1.-w*9.)*step(ra,u)+max(0.,1.-(1.-w)*9.)*(1.-lit)*step(.001,w));                    // a spark as each one leaves and lands
vC=c;vU=uv;vec4 v=viewMatrix*vec4(p,1.);vF=-v.z;gl_Position=projectionMatrix*v;}`;
  const FRAG = `
uniform vec3 fogColor;uniform float fogNear,fogFar;varying vec3 vC;varying vec2 vU;varying float vF;
void main(){vec2 e=abs(vU-.5);float b=smoothstep(.4,.47,max(e.x,e.y));gl_FragColor=vec4(mix(vC*(1.+.16*b),fogColor,smoothstep(fogNear,fogFar,vF)),1.);}`;

  window.FreshBlocks = (st, MAX) => {
    const shared = { trail: { value: Array.from({ length: 5 }, () => new T.Vector4(0, 0, 0, 0)) }, wave: { value: new T.Vector4(0, 0, 0, -1) }, hold: { value: 0 } }, u = { value: 0 };
    const sunCol = new T.Color('#ffd3a0').multiplyScalar(.92), over = new T.Color('#c4ddd0').multiplyScalar(.78), under = new T.Color('#7d5a48').multiplyScalar(.78);
    const uni = { ...shared, u, t: { value: 0 }, road: { value: 0 }, chunk: { value: 0 }, size: { value: 1 }, flatA: { value: 1 }, flatB: { value: 1 }, mA: { value: new T.Matrix4() }, mB: { value: new T.Matrix4() }, mid: { value: new T.Vector3() }, eye: { value: new T.Vector3() }, ray: { value: new T.Vector4() }, sunDir: { value: st.sun.position.clone().normalize() }, sunCol: { value: sunCol }, warm: { value: new T.Color('#f0b27c') }, warm2: { value: new T.Color('#ffe6a8') }, over: { value: over }, under: { value: under }, fogColor: { value: st.scene.fog.color }, fogNear: { value: st.scene.fog.near }, fogFar: { value: st.scene.fog.far } };
    const geo = new T.InstancedBufferGeometry(), cube = new T.BoxGeometry(1, 1, 1); geo.index = cube.index; for (const k of ['position', 'normal', 'uv']) geo.setAttribute(k, cube.attributes[k]);
    const rnd = FreshIsle.seed(41), R = new Float32Array(MAX * 3); for (let i = 0; i < MAX; i++) { R[i * 3] = i / MAX; R[i * 3 + 1] = rnd(); R[i * 3 + 2] = rnd(); } geo.setAttribute('rnd', new T.InstancedBufferAttribute(R, 3));
    const mesh = new T.Mesh(geo, new T.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: uni })); mesh.frustumCulled = false; mesh.visible = false; st.scene.add(mesh);

    /* a list of blocks { x, y, z, s, r, g, b, lit, id: [3 whole numbers], q: how late it lands, yaw } as the numbers the card wants. Short lists are
       filled up by starting again, so that any two can be paired */
    function pack(list) {
      const P = new Float32Array(MAX * 4), C = new Uint8Array(MAX * 4), I = new Float32Array(MAX * 4), Y = new Float32Array(MAX), n = Math.min(MAX, list.length);
      for (let i = 0; i < MAX; i++) { const b = list[i % n], c = (v) => Math.max(0, Math.min(255, Math.round(v * 255))); P.set([b.x, b.y, b.z, b.s], i * 4); C.set([c(b.r), c(b.g), c(b.b), c(b.lit)], i * 4); I.set([...b.id, b.q], i * 4); Y[i] = b.yaw || 0; }
      const A = (a, k, z) => new T.InstancedBufferAttribute(a, k, z);
      return { n, P: A(P, 4), C: A(C, 4, true), I: A(I, 4), Y: A(Y, 1), flat: 1 };
    }
    const key = (x, y, z) => ((x + 64) * 128 + y + 64) * 128 + z + 64;

    /* an island as blocks. Points are laid over every triangle; each cell of the grid that has some becomes a block in their average colour */
    function cells(group) {
      group.updateMatrixWorld(true); const tris = [], a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3();
      group.traverse((m) => { if (!m.isMesh || m.isInstancedMesh || !m.material.color || (m.material.transparent && m.material.opacity < .5)) return;
        const g = m.geometry, p = g.attributes.position, k = m.material.vertexColors && g.attributes.color, col = m.material.color, lit = m.material.isMeshBasicMaterial ? 1 : 0, ix = g.index, n = ix ? ix.count : p.count;
        for (let i = 0; i < n; i += 3) { const [i0, i1, i2] = ix ? [ix.getX(i), ix.getX(i + 1), ix.getX(i + 2)] : [i, i + 1, i + 2]; a.fromBufferAttribute(p, i0).applyMatrix4(m.matrixWorld); b.fromBufferAttribute(p, i1).applyMatrix4(m.matrixWorld); c.fromBufferAttribute(p, i2).applyMatrix4(m.matrixWorld);
          tris.push([a.x, a.y, a.z, b.x - a.x, b.y - a.y, b.z - a.z, c.x - a.x, c.y - a.y, c.z - a.z, k ? k.getX(i0) * col.r : col.r, k ? k.getY(i0) * col.g : col.g, k ? k.getZ(i0) * col.b : col.b, lit]); } });
      let size = cells.last || .19, map; for (let go = 0; go < 5; go++) { map = new Map(); const step = size * .62;
        for (const t of tris) { const n = Math.max(1, Math.min(60, Math.ceil(Math.max(Math.hypot(t[3], t[4], t[5]), Math.hypot(t[6], t[7], t[8]), Math.hypot(t[6] - t[3], t[7] - t[4], t[8] - t[5])) / step))), w = Math.hypot(t[4] * t[8] - t[5] * t[7], t[5] * t[6] - t[3] * t[8], t[3] * t[7] - t[4] * t[6]) / n / n + 1e-6;
          for (let i = 0; i < n; i++) for (let j = 0; j < n - i; j++) { const e = (i + .33) / n, f = (j + .33) / n, x = Math.floor((t[0] + t[3] * e + t[6] * f) / size + GRID), y = Math.floor((t[1] + t[4] * e + t[7] * f) / size + GRID), z = Math.floor((t[2] + t[5] * e + t[8] * f) / size + GRID), h = key(x, y, z);
            let o = map.get(h); if (!o) map.set(h, o = { x, y, z, w: 0, r: 0, g: 0, b: 0, l: 0 }); o.w += w; o.r += t[9] * w; o.g += t[10] * w; o.b += t[11] * w; o.l += t[12] * w; } }
        if (map.size <= MAX) break; size *= Math.sqrt(map.size / MAX) * 1.025; }
      cells.last = size; let lo = 1e9, hi = -1e9; map.forEach((o) => { lo = Math.min(lo, o.y); hi = Math.max(hi, o.y); }); const mid = .5 - GRID, r = FreshIsle.seed(map.size + 3);
      const list = [...map.values()].map((o) => ({ x: (o.x + mid) * size, y: (o.y + mid) * size, z: (o.z + mid) * size, s: size, r: o.r / o.w, g: o.g / o.w, b: o.b / o.w, lit: o.l / o.w > .5 ? 1 : 0, id: [o.x, o.y, o.z], q: (o.y - lo) / (hi - lo || 1), k: o.y + r() * 5 })).sort((x, y) => x.k - y.k);
      return Object.assign(pack(list), { size, lo, hi, has: new Set(map.keys()) });
    }
    // the same blocks high above, for the first island, which falls into place
    const rain = (l) => { const r = FreshIsle.seed(9), P = l.P.array.slice(); for (let i = 0; i < MAX; i++) { P[i * 4] *= 1.5; P[i * 4 + 1] += 11 + r() * 5; P[i * 4 + 2] *= 1.5; } return { ...l, P: new T.InstancedBufferAttribute(P, 4) }; };

    /* the surface of an island that comes away: its materials get a version that leaves out the places whose block is in the air */
    const cut = (m, L) => { m.customProgramCacheKey = () => 'fresh-blocks'; m.onBeforeCompile = (s) => { Object.assign(s.uniforms, L);
      s.vertexShader = 'varying vec3 vCell;uniform mat4 cellM;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvCell=(cellM*modelMatrix*vec4(transformed,1.)).xyz;');
      s.fragmentShader = `varying vec3 vCell;uniform float u,part,cellS;uniform vec2 cellY;${TIMES}${STIR}\n` + s.fragmentShader.replace(/void main\(\)\s*\{/, `void main(){vec3 id=floor(vCell/cellS+${GRID});float hc=hsh(id),qc=clamp((id.y-cellY.x)/(cellY.y-cellY.x),0.,1.);if(part<.5){if(u>outAt(hc,qc)||stir((id+${.5 - GRID})*cellS,hc)>0.)discard;}else if(u<inAt(hc,qc))discard;\n`); }; return m; };
    const link = () => ({ cellM: { value: new T.Matrix4() }, cellS: { value: .2 }, cellY: { value: new T.Vector2() }, part: { value: 0 }, u, ...shared });
    function loosen(o, part) {
      const L = o.L || (o.L = link()); L.cellM.value.copy(o.g.matrixWorld).invert(); L.cellS.value = o.cells.size; L.cellY.value.set(o.cells.lo, o.cells.hi); L.part.value = part; if (o.loose) return; o.loose = true;
      o.g.traverse((x) => { const m = x.material; if (!m) return; if (m.isShaderMaterial) { x.layers.mask = 0; return; }
        const k = x.userData; if (!k.cut) { k.whole = m; k.cut = cut(m.clone(), L); if (x.isMesh && m.isMeshLambertMaterial) x.customDepthMaterial = cut(new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking }), L); }
        if (k.cut.opacity !== undefined) k.cut.opacity = m.opacity; x.material = k.cut; });
    }
    function tighten(o) { if (!o.loose) return; o.loose = false; o.g.traverse((x) => { if (!x.material) return; if (x.material.isShaderMaterial) x.layers.mask = 1; else if (x.userData.whole) x.material = x.userData.whole; }); }
    // everything the card will be asked to draw, prepared before it is needed: an island whole and in pieces, the blocks and the wall
    function warm(o, w) { const seen = mesh.visible; loosen(o, 0); mesh.visible = w.mesh.visible = true; st.R.compile(st.scene, st.camera); mesh.visible = seen; w.mesh.visible = false; tighten(o); st.R.compile(st.scene, st.camera); st.R.initTexture(w.own.map.value); }
    const free = (o) => o.g.traverse((x) => { for (const m of [x.material, x.userData.cut, x.userData.whole, x.customDepthMaterial]) if (m) m.dispose(); if (x.geometry) x.geometry.dispose(); });

    /* every poster on one winding wall. It can be seen from both sides, and says which poster a line of sight meets */
    function wall(list, src) {
      const N = list.length, W = 1.95, H = 2.44, ROUND = 9.2, RAD = 3.4, UP = .3, across = 8, down = Math.ceil(N / across), many = MAX / N, nx = Math.max(4, Math.floor(Math.sqrt(many * .8))), ny = Math.floor(many / nx), cw = st.touch && MAX < 2000 ? 192 : 256, ch = cw * 1.25;
      const pad = document.createElement('canvas'); pad.width = cw * across; pad.height = ch * down; const g = pad.getContext('2d');
      list.forEach((b, i) => { const x = i % across * cw, y = Math.floor(i / across) * ch, f = g.createLinearGradient(0, y, 0, y + ch); f.addColorStop(0, b.sky[2]); f.addColorStop(.6, b.sky[1]); f.addColorStop(1, b.sky[0]); g.fillStyle = f; g.fillRect(x, y, cw, ch); });
      const tex = new T.CanvasTexture(pad); tex.anisotropy = 4; tex.generateMipmaps = true; tex.minFilter = T.LinearMipmapLinearFilter; tex.flipY = false;
      const at = list.map((b, k) => { const a = (k - N / 2) / ROUND * Math.PI * 2; return { a, x: Math.sin(a) * RAD, y: (k - (N - 1) / 2) * -UP, z: Math.cos(a) * RAD }; });
      const plate = new T.InstancedBufferGeometry(), sheet = new T.PlaneGeometry(1, 1); plate.index = sheet.index; plate.setAttribute('position', sheet.attributes.position); plate.setAttribute('uv', sheet.attributes.uv); plate.instanceCount = N;
      plate.setAttribute('at', new T.InstancedBufferAttribute(new Float32Array(at.flatMap((p, k) => [p.a, p.y, k, 0])), 4));
      const own = { map: { value: tex }, u: { value: 1 }, hot: { value: new T.Vector2(-1, 0) }, dim: { value: 0 } };
      const m = new T.Mesh(plate, new T.ShaderMaterial({ side: T.DoubleSide, alphaToCoverage: true, uniforms: own,
        vertexShader: `attribute vec4 at;uniform vec2 hot;varying vec2 vU;varying float vK,vH,vN;void main(){vU=uv;vK=at.z;vH=abs(at.z-hot.x)<.5?hot.y:0.;vec3 p=position*vec3(${W},${H},1.)*(1.+.2*vH);p.z+=${RAD}+.55*vH;float c=cos(at.x),s=sin(at.x);vN=normalize(normalMatrix*vec3(s,0.,c)).z;gl_Position=projectionMatrix*modelViewMatrix*vec4(p.x*c+p.z*s,p.y+at.y,p.z*c-p.x*s,1.);}`,
        fragmentShader: `uniform sampler2D map;uniform float u,dim;varying vec2 vU;varying float vK,vH,vN;${TIMES}
void main(){float id=floor(vK+.5);vec2 n=vec2(${nx}.,${ny}.),c=floor(vU*n);if(u<inAt(hsh(vec3(id,c)),id/${N}.))discard;
vec2 q=abs(vU-.5)*vec2(${W},${H}),b=vec2(${W},${H})*.5-.16;float d=length(max(q-b,0.))-.16,a=clamp(.5-d/max(fwidth(d),.0005),0.,1.);if(a<=0.)discard;
vec2 g=vec2(mod(id,${across}.),floor(id/${across}.+.001)),e=vec2(vU.x,1.-vU.y)*vec2(.994,.995)+.0025;vec3 k=texture2D(map,(g+e)/vec2(${across}.,${down}.)).rgb;
k=gl_FrontFacing?k*(.6+.44*smoothstep(0.,.9,vN))*(1.-dim*.4*(1.-vH)):k*.3;k=mix(k,vec3(.965,.937,.847),smoothstep(-.05,-.03,d)*vH);gl_FragColor=vec4(k,a);}` })); m.frustumCulled = false; m.visible = false; st.scene.add(m);
      const w = { mesh: m, own, load: null, fresh: null, cells: null };
      const small = document.createElement('canvas'); small.width = nx * across; small.height = ny * down;
      function paint() { const s = small.getContext('2d', { willReadFrequently: true }); s.drawImage(pad, 0, 0, small.width, small.height); const px = s.getImageData(0, 0, small.width, small.height).data, l = [];
        for (let k = 0; k < N; k++) for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const o = ((Math.floor(k / across) * ny + ny - 1 - y) * small.width + k % across * nx + x) * 4, dx = ((x + .5) / nx - .5) * W, p = at[k]; l.push({ x: p.x + dx * Math.cos(p.a), y: p.y + ((y + .5) / ny - .5) * H, z: p.z - dx * Math.sin(p.a), s: W / nx, r: px[o] / 255, g: px[o + 1] / 255, b: px[o + 2] / 255, lit: 1, id: [k, x, y], q: k / N, yaw: p.a }); }
        const c = pack(l); c.flat = .2; w.cells = c; tex.needsUpdate = true; }
      paint();
      // the pictures are only fetched when they are nearly needed, then drawn one by one
      w.load = async () => { w.load = () => {}; const pics = await Promise.all(list.map((b) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src(b); })));
        for (let k = 0; k < N; k++) { if (pics[k]) { try { await pics[k].decode(); } catch {} g.drawImage(pics[k], k % across * cw, Math.floor(k / across) * ch, cw, ch); if (k % 3 === 2) await new Promise((r) => setTimeout(r, 16)); } } w.fresh = paint; };
      const inv = new T.Matrix4(), ro = new T.Vector3(), rd = new T.Vector3();
      w.hit = (ray) => { inv.copy(m.matrixWorld).invert(); ro.copy(ray.origin).applyMatrix4(inv); rd.copy(ray.direction).transformDirection(inv); let best = -1, near = 1e9;
        at.forEach((p, k) => { const nx2 = Math.sin(p.a), nz = Math.cos(p.a), s = rd.x * nx2 + rd.z * nz; if (Math.abs(s) < 1e-4) return; const d = ((p.x - ro.x) * nx2 + (p.z - ro.z) * nz) / s; if (d < 0 || d > near) return; const x = ro.x + rd.x * d - p.x, y = ro.y + rd.y * d - p.y, z = ro.z + rd.z * d - p.z; if (Math.abs(x * nz - z * nx2) < W / 2 && Math.abs(y) < H / 2) { near = d; best = s < 0 ? k : -1; } }); return best; };
      return w;
    }

    let now = [null, null];
    function set(a, b) { if (now[0] === a && now[1] === b) return; now = [a, b]; const c = b || a; geo.setAttribute('aP', a.P); geo.setAttribute('aC', a.C); geo.setAttribute('aI', a.I); geo.setAttribute('aY', a.Y); geo.setAttribute('bP', c.P); geo.setAttribute('bC', c.C); geo.setAttribute('bI', c.I); geo.setAttribute('bY', c.Y); uni.flatA.value = a.flat; uni.flatB.value = c.flat; geo.instanceCount = b ? Math.max(a.n, b.n) : a.n; }
    return { mesh, uni, shared, u, cells, rain, wall, set, loosen, tighten, warm, free, key, GRID };
  };
})();
