/* Fresh Beyond: the drawing kit of the 3D films (js/cine.js). Everything here is three.js (../practical/vendor/three.min.js,
   r128) with small shaders of its own, so a film is code, not a video file. A film's make(K) builds its sets with it:
     K.set(name, { bg })            a stage of its own (a scene); K.hole(set) puts the black hole and the starry sky in its background
     set.line(pts, o)               a line of even width on the screen; .grow = how much of it is drawn, .set(pts) moves it
     set.arrows(n, o)               many arrows drawn at once; .put(i, from, to) then .done()
     set.dots(n, o)                 many round points; .put(i, x, y, z, size, colour) then .done()
     set.ball(r, o) · set.mesh(geometry, o)   lit things; o.frag is a line of shader that sets vec3 col from p, n, uv and t
   Every thing has .a (0 to 1, how visible) and is hidden at the start of each frame: a scene shows what it needs. */
(function () {
  'use strict';
  const TAU = Math.PI * 2, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k;
  const NOISE = `
    float h13(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
    vec3 h33(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }
    float ns(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z); }
    float fbm(vec3 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*ns(p); p=p*2.03+7.1; a*=.5; } return s; }`;
  const SKY = `
    vec3 sky(vec3 d){
      vec3 c=vec3(0.); float px=length(fwidth(d));   // stars never get thinner than a pixel, so none of them flicker
      for(int k=0;k<3;k++){ float s=k==0?26.:k==1?52.:100.; vec3 q=d*s, id=floor(q); vec3 h=h33(id+float(k)*17.); vec3 o=.25+.5*h33(id+9.3); float r=length(q-id-o);
        float near=1.-abs(dot(d,vec3(.352,.886,-.302))); if(h.x>(k==2?.90-.38*near*near:k==1?.80:.82)){ float m=pow(h.y,5.)*1.7+.22; float w0=.085+.06*m, w=min(max(w0,px*s*.62),.30); m*=min(1.,w0*1.3/w); c+=mix(vec3(1.,.74,.50),vec3(.62,.80,1.),h.z)*m*smoothstep(w,0.,r)*(k==0?3.4:k==1?2.2:1.3); } }
      float b=dot(d,normalize(vec3(.35,.88,-.3))); float band=exp(-b*b*9.); float n=fbm(d*3.2), n2=fbm(d*7.+3.);
      float dust=smoothstep(.40,.66,fbm(d*5.+11.))*exp(-b*b*60.); c+=band*(vec3(.17,.19,.30)*n*n*1.9+vec3(.42,.27,.17)*exp(-b*b*26.)*pow(n2,1.6)*1.5)*(1.-.8*dust); c+=vec3(.05,.10,.14)*pow(fbm(d*2.1+5.),3.)*1.2; c+=vec3(.007,.012,.018);
      return c; }`;
  // the picture on a plane that always fills the view
  const FULL = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';
  /* Light near a black hole of radius 1: every pixel's ray is followed backwards along its bent path (the exact path of light
     round a mass that does not spin), so the arch over the hole, the thin ring and the sliding stars are worked out, not drawn. */
  const HOLE = `
    varying vec2 vUv; uniform vec3 cam; uniform mat3 rot; uniform vec2 tanF; uniform float t,disc,stars,bend,far; uniform float steps;
    ${NOISE}${SKY}
    vec4 gas(vec3 p, vec3 v){
      float r=length(p); if(r<2.7||r>11.5) return vec4(0.);
      float a=atan(p.z,p.x), w=1.9/pow(r,1.5);
      float A=0.,k0=fract(t*.06),k1=fract(t*.06+.5);
      for(int i=0;i<2;i++){ float k=i==0?k0:k1; float b=a+w*(k-.5)*16.; vec3 q=vec3(cos(b)*r*.55,sin(b)*r*.55,r*2.4+float(i)*5.); float f=fbm(q*vec3(1.,1.,1.)); f=.45+1.5*pow(f,1.6); A+=f*(1.-abs(2.*k-1.)); }
      float edge=smoothstep(2.7,3.25,r)*smoothstep(11.5,6.,r);
      vec3 dir=normalize(vec3(-p.z,0.,p.x)); float be=sqrt(.5/max(r-1.,.6)); float mu=dot(dir,-normalize(v));
      float g=sqrt(max(1.-1.5/r,.05))/(1.-be*mu); float I=A*edge*pow(3.3/r,1.7)*pow(g,3.);
      vec3 c=mix(vec3(1.,.30,.07),vec3(1.,.72,.38),cl01(I*.85)); c=mix(c,vec3(1.,.95,.9),cl01(I*.55-.35));
      return vec4(c*I*1.9,cl01(I*1.35)*edge); }
    void main(){
      vec2 q=(vUv*2.-1.)*tanF; vec3 v=normalize(rot*vec3(q,-1.)), p=cam; vec3 L=cross(p,v); float h2=dot(L,L)*bend;
      vec3 col=vec3(0.); float T=1.; bool in_=false; int hit=0; float r0=length(p), b=sqrt(h2/max(1.-h2/(r0*r0*r0),.02));
      for(int i=0;i<220;i++){
        if(float(i)>steps) break; float r2=dot(p,p), r=sqrt(r2); if(r<1.0){ in_=true; break; } if(r>far&&dot(p,v)>0.) break;
        float dt=r*mix(.055,.17,smoothstep(1.8,9.,r)); vec3 a=-1.5*h2*p/(r2*r2*r); v+=a*dt*.5; vec3 o=p; p+=v*dt; r2=dot(p,p); r=sqrt(r2); v+=-1.5*h2*p/(r2*r2*r)*dt*.5;
        if(disc>.001&&o.y*p.y<0.){ float k=o.y/(o.y-p.y); vec4 g=hit>1?vec4(0.):gas(mix(o,p,k),v); hit++; g*=disc; col+=T*g.rgb; T*=1.-g.a*.86; if(T<.02) break; }
      }
      if(!in_&&bend>.5&&length(p)<1.6) in_=true;
      if(!in_) col+=T*sky(normalize(v))*stars;
      // the ring of light that went right round the hole: too thin to be found by single rays, so its place (2.6 radii) is put in smoothly
      if(bend>.5&&r0>1.8){ float w=max(.016,tanF.y*r0*.0021), z=(b-2.612)/w; float ring=exp(-z*z)*min(1.,.03/w+.35); col+=T*ring*(vec3(1.,.62,.30)*disc*1.5+vec3(.30,.36,.46)*(1.-disc)*stars*.8); }
      col=1.-exp(-col*1.25); gl_FragColor=vec4(col,1.);
    }`.replace(/cl01\(/g, 'cl01(').replace('vec4 gas(', 'float cl01(float x){ return clamp(x,0.,1.); }\n    vec4 gas(');

  function kit(THREE, R) {
    const K = { THREE, TAU, cl, lerp, sets: {}, w: 1, h: 1, px: 1, aspect: 1 };
    const V = (x, y, z) => new THREE.Vector3(x, y, z), COL = c => new THREE.Color(c);
    K.V = V; K.col = COL;
    K.ease = k => { k = cl(k); return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
    K.out = k => 1 - Math.pow(1 - cl(k), 3); K.smooth = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
    K.C = { ink: '#f0f4e8', gold: '#f0c66a', blue: '#7fc4ff', rose: '#ff9d85', green: '#93e8b5', violet: '#c3adff', dim: '#6f8a80', night: '#050d10', teal: '#1b4a44' };
    let seed = 1; K.seed = s => { seed = s; }; K.rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    K.curve = (f, a, b, n) => Array.from({ length: n + 1 }, (_, i) => f(a + (b - a) * i / n));
    K.ring = (r, n, y, c) => K.curve(t => V((c ? c.x : 0) + r * Math.cos(t), (c ? c.y : 0) + (y || 0), (c ? c.z : 0) + r * Math.sin(t)), 0, TAU, n || 96);
    const clock = { value: 0 }, res = { value: new THREE.Vector2(1, 1) }, pxr = { value: 1 }; K._clock = clock; K._res = res; K._pxr = pxr;

    function set(name, o) {
      o = o || {}; const S = new THREE.Scene(), all = []; if (o.bg !== null) S.background = COL(o.bg || K.C.night);
      const reg = m => { m.a = 0; m.frustumCulled = false; all.push(m); S.add(m); return m; };
      const X = {
        name, scene: S, all, hole: null,
        clear() { all.forEach(m => { m.a = 0; m.position.set(0, 0, 0); m.rotation.set(0, 0, 0); m.scale.set(1, 1, 1); if (m.U.grow) m.U.grow.value = 1; }); },
        ready() { all.forEach(m => { m.visible = m.a > .003; m.U.op.value = m.a; }); },
        /* a line of even width on the screen */
        line(pts, q) {
          q = q || {}; const n = q.max || pts.length, G = new THREE.BufferGeometry(), P = new Float32Array(n * 6), A = new Float32Array(n * 6), B = new Float32Array(n * 6), S2 = new Float32Array(n * 2), U = new Float32Array(n * 2), I = [];
          for (let i = 0; i < n; i++) { S2[i * 2] = -1; S2[i * 2 + 1] = 1; if (i < n - 1) I.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); }
          G.setAttribute('position', new THREE.BufferAttribute(P, 3)); G.setAttribute('a0', new THREE.BufferAttribute(A, 3)); G.setAttribute('a1', new THREE.BufferAttribute(B, 3)); G.setAttribute('sd', new THREE.BufferAttribute(S2, 1)); G.setAttribute('u', new THREE.BufferAttribute(U, 1)); G.setIndex(I);
          const un = { op: { value: 1 }, grow: { value: 1 }, tail: { value: q.tail || 0 }, w: { value: q.w || 3 }, c: { value: COL(q.c || K.C.ink) }, c2: { value: COL(q.c2 || q.c || K.C.ink) }, dash: { value: q.dash || 0 }, run: { value: 0 }, len: { value: 1 }, res, pxr, tip: { value: q.tip ? 1 : 0 } };
          const m = new THREE.Mesh(G, new THREE.ShaderMaterial({ uniforms: un, transparent: true, depthWrite: false, depthTest: q.depth !== false, blending: q.add ? THREE.AdditiveBlending : THREE.NormalBlending, side: THREE.DoubleSide,
            vertexShader: `attribute vec3 a0,a1; attribute float sd,u; uniform vec2 res; uniform float w,pxr,grow,tip; varying float vU,vS; void main(){ vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.), q0=projectionMatrix*modelViewMatrix*vec4(a0,1.), q1=projectionMatrix*modelViewMatrix*vec4(a1,1.); if(q0.w<.02) q0=mix(p,q0,clamp((p.w-.02)/max(p.w-q0.w,1e-4),0.,1.)); if(q1.w<.02) q1=mix(p,q1,clamp((p.w-.02)/max(p.w-q1.w,1e-4),0.,1.)); vec2 d=(q1.xy/q1.w-q0.xy/q0.w)*res; float l=length(d); d=l>1e-5?d/l:vec2(1.,0.); vec2 n=vec2(-d.y,d.x); float ww=(w*.5+1.)*pxr; p.xy+=n*sd*ww/res*2.*p.w; vU=u; vS=sd*(w*.5+1.); gl_Position=p; }`,
            fragmentShader: `uniform vec3 c,c2; uniform float op,grow,tail,w,dash,run,len,tip; varying float vU,vS; void main(){ if(vU>grow) discard; float a=op*clamp(w*.5+.5-abs(vS),0.,1.); if(tail>0.) a*=clamp(1.-(grow-vU)/tail,0.,1.); if(dash>0.&&fract(vU*len/dash-run)>.55) discard; vec3 k=mix(c,c2,vU); if(tip>0.&&grow<.999) k=mix(k,vec3(1.),smoothstep(grow-.03,grow,vU)); gl_FragColor=vec4(k,a); }` }));
          m.U = un; reg(m);
          m.set = p => {
            const N = Math.min(n, p.length); let L = 0;
            for (let i = 0; i < n; i++) { const j = Math.min(i, N - 1), v = p[j], a = p[Math.max(0, j - 1)], b = p[Math.min(N - 1, j + 1)]; if (i && i < N) L += v.distanceTo(p[i - 1]); for (let s = 0; s < 2; s++) { const k = (i * 2 + s) * 3; P[k] = v.x; P[k + 1] = v.y; P[k + 2] = v.z; A[k] = a.x; A[k + 1] = a.y; A[k + 2] = a.z; B[k] = b.x; B[k + 1] = b.y; B[k + 2] = b.z; U[i * 2 + s] = L; } }
            for (let i = 0; i < n * 2; i++) U[i] /= L || 1; un.len.value = L; for (const k of ['position', 'a0', 'a1', 'u']) G.attributes[k].needsUpdate = true; return m;
          };
          m.set(pts); return m;
        },
        /* arrows, all drawn in one go */
        arrows(n, q) {
          q = q || {}; const base = new THREE.CylinderGeometry(.5, .5, 1, q.flat ? 6 : 10, 1); base.translate(0, .5, 0); const tip = new THREE.ConeGeometry(1, 1, q.flat ? 6 : 12); tip.translate(0, .5, 0);
          const join = (a, b) => { const g = new THREE.InstancedBufferGeometry(), A = a.toNonIndexed(), B = b.toNonIndexed(), na = A.attributes.position.count, nb = B.attributes.position.count; ['position', 'normal'].forEach(k => { const z = new Float32Array((na + nb) * 3); z.set(A.attributes[k].array); z.set(B.attributes[k].array, na * 3); g.setAttribute(k, new THREE.BufferAttribute(z, 3)); }); const h = new Float32Array(na + nb); h.fill(1, na); g.setAttribute('hd', new THREE.BufferAttribute(h, 1)); return g; };
          const G = join(base, tip), F = new Float32Array(n * 3), D = new Float32Array(n * 3), O = new Float32Array(n * 4); G.instanceCount = n;
          const bf = new THREE.InstancedBufferAttribute(F, 3), bd = new THREE.InstancedBufferAttribute(D, 3), bo = new THREE.InstancedBufferAttribute(O, 4); G.setAttribute('fr', bf); G.setAttribute('dr', bd); G.setAttribute('ic', bo);
          const un = { op: { value: 1 }, w: { value: q.w || .03 }, hw: { value: q.head || 2.6 }, t: clock }; const c0 = COL(q.c || K.C.gold);
          const m = new THREE.Mesh(G, new THREE.ShaderMaterial({ uniforms: un, transparent: true, depthWrite: q.solid !== false, blending: q.add ? THREE.AdditiveBlending : THREE.NormalBlending,
            vertexShader: `attribute vec3 fr,dr; attribute vec4 ic; attribute float hd; uniform float w,hw; varying vec3 vN; varying vec4 vC; varying vec3 vP; void main(){ float l=length(dr); vec3 y=l>1e-5?dr/l:vec3(0.,1.,0.); vec3 h=abs(y.y)<.99?vec3(0.,1.,0.):vec3(1.,0.,0.); vec3 x=normalize(cross(h,y)), z=cross(x,y); float ww=min(w,l*.22); float hl=ww*hw*2.1; float s=max(l-hl,0.); vec3 q=hd>.5?vec3(position.x*ww*hw,position.y*hl+s,position.z*ww*hw):vec3(position.x*ww*2.,position.y*s,position.z*ww*2.); vec3 p=fr+x*q.x+y*q.y+z*q.z; vN=normalize(normalMatrix*(x*normal.x+y*normal.y+z*normal.z)); vC=ic; vec4 e=modelViewMatrix*vec4(p,1.); vP=e.xyz; gl_Position=projectionMatrix*e; }`,
            fragmentShader: `uniform float op; varying vec3 vN,vP; varying vec4 vC; void main(){ vec3 n=normalize(vN); float d=max(dot(n,normalize(vec3(.4,.8,.6))),0.); float r=pow(1.-max(dot(n,normalize(-vP)),0.),3.); float a=op*vC.a; if(a<.01) discard; gl_FragColor=vec4(vC.rgb*(.42+.68*d)+r*.22,a); }` }));
          m.U = un; reg(m); m.n = n;
          m.put = (i, f, d, a, c) => { F[i * 3] = f.x; F[i * 3 + 1] = f.y; F[i * 3 + 2] = f.z; D[i * 3] = d.x; D[i * 3 + 1] = d.y; D[i * 3 + 2] = d.z; const k = c || c0; O[i * 4] = k.r; O[i * 4 + 1] = k.g; O[i * 4 + 2] = k.b; O[i * 4 + 3] = a == null ? 1 : a; };
          m.done = () => { bf.needsUpdate = bd.needsUpdate = bo.needsUpdate = true; }; return m;
        },
        dots(n, q) {
          q = q || {}; const G = new THREE.BufferGeometry(), P = new Float32Array(n * 3), Z = new Float32Array(n), C = new Float32Array(n * 3), c0 = COL(q.c || K.C.ink); for (let i = 0; i < n; i++) { Z[i] = 1; C[i * 3] = c0.r; C[i * 3 + 1] = c0.g; C[i * 3 + 2] = c0.b; }
          G.setAttribute('position', new THREE.BufferAttribute(P, 3)); G.setAttribute('sz', new THREE.BufferAttribute(Z, 1)); G.setAttribute('ic', new THREE.BufferAttribute(C, 3));
          const un = { op: { value: 1 }, s: { value: q.s || 1 }, res, soft: { value: q.soft == null ? .35 : q.soft } };
          const m = new THREE.Points(G, new THREE.ShaderMaterial({ uniforms: un, transparent: true, depthWrite: false, depthTest: q.depth !== false, blending: q.add === false ? THREE.NormalBlending : THREE.AdditiveBlending,
            vertexShader: 'attribute float sz; attribute vec3 ic; uniform float s; uniform vec2 res; varying vec3 vC; varying float vA; void main(){ vec4 e=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*e; float d=sz*s*res.y*projectionMatrix[1][1]*.5/max(-e.z,.05); vA=min(1.,d/1.6); gl_PointSize=sz<=0.?0.:clamp(d,1.6,res.y*.4); vC=ic; }',
            fragmentShader: 'uniform float op,soft; varying vec3 vC; varying float vA; void main(){ float r=length(gl_PointCoord-.5)*2.; float a=smoothstep(1.,1.-max(soft,.05),r)*op*vA; if(a<.004) discard; gl_FragColor=vec4(vC,a); }' }));
          m.U = un; reg(m); m.n = n; m.put = (i, x, y, z, sz, c) => { P[i * 3] = x; P[i * 3 + 1] = y; P[i * 3 + 2] = z; if (sz != null) Z[i] = sz; if (c) { C[i * 3] = c.r; C[i * 3 + 1] = c.g; C[i * 3 + 2] = c.b; } }; m.done = () => { ['position', 'sz', 'ic'].forEach(k => { G.attributes[k].needsUpdate = true; }); }; return m;
        },
        /* a lit thing. o.frag may change "vec3 col" (and "float al"), with p (its own coordinates), n, N (facing the camera), uv, t and u0..u3 */
        mesh(geo, q) {
          q = q || {}; const un = Object.assign({ op: { value: 1 }, t: clock, c: { value: COL(q.c || K.C.ink) }, sun: { value: V(...(q.sun || [.5, .8, .6])).normalize() }, amb: { value: q.amb == null ? .32 : q.amb }, rim: { value: q.rim == null ? .25 : q.rim }, rc: { value: COL(q.rc || '#bfe6ff') }, u0: { value: 0 }, u1: { value: 0 }, u2: { value: 0 }, u3: { value: 0 } }, q.un || {});
          const mat = new THREE.ShaderMaterial({ uniforms: un, transparent: true, depthWrite: q.glass ? false : true, side: q.two ? THREE.DoubleSide : THREE.FrontSide, blending: q.add ? THREE.AdditiveBlending : THREE.NormalBlending,
            vertexShader: `varying vec3 vp,vn,vN,vE; varying vec2 vuv; varying vec3 vI; uniform float t,u0,u1,u2,u3; void main(){ vec3 p=position,n=normal; vuv=uv; vI=vec3(1.); ${q.vert || ''} vp=p; mat4 im=mat4(1.);\n#ifdef USE_INSTANCING\n im=instanceMatrix;\n#endif\n#ifdef USE_INSTANCING_COLOR\n vI=instanceColor;\n#endif\n vec4 w=modelMatrix*im*vec4(p,1.); vn=normalize(mat3(modelMatrix)*mat3(im)*n); vec4 e=viewMatrix*w; vE=e.xyz; vN=normalize(mat3(viewMatrix)*vn); gl_Position=projectionMatrix*e; }`,
            fragmentShader: `uniform vec3 c,sun,rc; uniform float op,t,amb,rim,u0,u1,u2,u3; varying vec3 vp,vn,vN,vE; varying vec2 vuv; varying vec3 vI; ${NOISE}\n void main(){ vec3 p=vp,n=normalize(vn),N=normalize(vN); if(!gl_FrontFacing){ n=-n; N=-N; } vec2 uv=vuv; vec3 col=c*vI; float al=1.; float li=max(dot(n,sun),0.), fr=pow(1.-max(dot(N,normalize(-vE)),0.),3.); ${q.frag || ''} ${q.flat ? '' : 'col*=amb+(1.-amb)*li; col+=rc*fr*rim;'} ${q.post || ''} gl_FragColor=vec4(col,al*op); }` });
          const m = q.count ? new THREE.InstancedMesh(geo, mat, q.count) : new THREE.Mesh(geo, mat); m.U = un; return reg(m);
        },
        ball(r, q) { return X.mesh(new THREE.SphereGeometry(r, (q && q.seg) || 48, (q && q.seg) ? Math.round(q.seg * .66) : 32), q); },
        tube(pts, r, q) { return X.mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), (q && q.seg) || 160, r, 10, false), q); },
      };
      // the starry sky behind a set: the same sky as the black hole's, turned differently for each set
      if (o.sky) { const a = o.sky * 1.7, m = new THREE.Mesh(new THREE.SphereGeometry(900, 24, 16), new THREE.ShaderMaterial({ uniforms: { op: { value: 1 }, turn: { value: new THREE.Matrix3().setFromMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(a, a * 1.3, a * .7))) }, lum: { value: o.lum == null ? .72 : o.lum } }, side: THREE.BackSide, depthWrite: false, depthTest: false, vertexShader: 'varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `precision highp float; varying vec3 d; uniform mat3 turn; uniform float lum,op; ${NOISE}${SKY} void main(){ vec3 c=sky(turn*normalize(d)); gl_FragColor=vec4((1.-exp(-c*1.25))*lum*op,1.); }` })); m.renderOrder = -10; m.U = m.material.uniforms; reg(m); X.sky = m; }
      return (K.sets[name] = X);
    }
    K.set = set;
    /* a set whose background is the black hole's sky */
    K.hole = X => {
      const U = { cam: { value: V(0, 0, 10) }, rot: { value: new THREE.Matrix3() }, tanF: { value: new THREE.Vector2(1, 1) }, t: clock, disc: { value: 0 }, stars: { value: 1 }, bend: { value: 1 }, far: { value: 40 }, steps: { value: 170 } };
      const S = new THREE.Scene(), m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: U, vertexShader: FULL, fragmentShader: 'precision highp float;' + HOLE, depthTest: false, depthWrite: false })); m.frustumCulled = false; S.add(m); X.scene.background = null; X.hole = { U, scene: S }; return X.hole;
    };
    return K;
  }
  window.CineKit = { kit, NOISE, FULL };
})();
