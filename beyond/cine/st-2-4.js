/* 3D film: Black holes (lecture st-2-4). How a film is written: the top of js/cine.js. Lengths near the hole are in units of its radius. */
Cine.add('st-2-4', {
  title: 'Black holes', sub: 'Fly to one, squeeze the Sun into one, and fall into one.', mins: 5, poster: [9, 9],
  make(K) {
    const { V, TAU, cl, lerp, C, col, THREE } = K, sm = K.smooth, ease = K.ease;
    const wordsOf = n => Math.round(n).toLocaleString('en-GB');

    /* ---------- the hole and its sky ---------- */
    const H = K.set('hole', {}); K.hole(H);
    // someone falling in, feet first: a small figure of capsules, stretched along the fall (u0) and reddened (u1)
    const cap = (r, l) => { const p = []; for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + i / 8 * Math.PI / 2; p.push(new THREE.Vector2(r * Math.cos(a), r * Math.sin(a))); } for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI / 2; p.push(new THREE.Vector2(r * Math.cos(a), l + r * Math.sin(a))); } return new THREE.LatheGeometry(p, 16); };
    const put = (g, x, y, rz) => { g.rotateZ(rz || 0); g.translate(x, y, 0); return g; };
    const body = [put(cap(.085, .17), 0, .05), put(cap(.044, .27), -.052, -.29, .06), put(cap(.044, .27), .052, -.29, -.06), put(cap(.034, .22), -.085, .2, 2.3), put(cap(.034, .22), .085, .2, -2.3), put(new THREE.SphereGeometry(.105, 24, 16), 0, .385), put(new THREE.BoxGeometry(.15, .22, .09).translate(0, 0, -.1), 0, .15), put(new THREE.SphereGeometry(.05, 14, 10).scale(1, .7, 1.5).translate(0, 0, .02), -.07, -.33), put(new THREE.SphereGeometry(.05, 14, 10).scale(1, .7, 1.5).translate(0, 0, .02), .07, -.33)];
    const man = body.map((g, i) => H.mesh(g, { c: i === 5 ? '#f2f6f4' : '#cfd9da', amb: .4, rim: .5, vert: 'p.y=p.y*(1.+u0*(1.2-p.y)); p.xz*=1./sqrt(1.+u0*(1.2-p.y));', post: 'col=mix(col,vec3(max(col.r,.5),col.g*.18,col.b*.06),u1);', frag: i === 5 ? 'if(p.z>.045&&abs(p.x)<.075) col=vec3(.12,.2,.28);' : '' }));
    const pull = H.arrows(2, { w: .018, c: C.gold });
    const showMan = (f, x, y, s, st, red, a) => man.forEach(m => { m.a = a; m.position.set(x, y, 0); m.scale.set(s, s, s); m.rotation.set(0, 0, Math.PI * -.5 * 0); m.U.u0.value = st; m.U.u1.value = red; });

    /* ---------- the Earth, and a ball thrown up ---------- */
    const E = K.set('earth', { sky: 5 });
    const earthFrag = 'float h=fbm(p*1.55+3.)+.18*fbm(p*7.); float land=smoothstep(.56,.585,h); vec3 sea=mix(vec3(.02,.10,.22),vec3(.04,.22,.36),smoothstep(.35,.56,h)); vec3 gr=mix(vec3(.13,.27,.13),vec3(.42,.36,.20),smoothstep(.6,.78,h+abs(p.y)*.12)); col=mix(sea,gr,land); col=mix(col,vec3(.9),smoothstep(.80,.9,abs(normalize(p).y)+.08*h)); float cd=smoothstep(.52,.74,fbm(p*2.6+vec3(t*.012,0.,9.))); col=mix(col,vec3(.95),cd*.8);';
    const earth = E.ball(2, { seg: 72, amb: .05, rim: .9, rc: '#5fb4ff', sun: [.7, .35, .75], frag: earthFrag });
    const throwOf = (h, x) => K.curve(s => V(x + (s - .5) * h * .34, 2 + h * 4 * s * (1 - s), 0), 0, 1, 70);
    const TH = [.45, 1.05, 2.1].map((h, i) => ({ h, x: [-.42, -.1, .1][i], pts: throwOf(h, [-.42, -.12, .1][i]) }));
    TH.forEach(o => { o.l = E.line(o.pts, { w: 2.6, c: '#cfe0da' }); o.b = E.ball(.045, { c: C.ink, amb: .8, seg: 16 }); });
    const away = K.curve(s => V(.45 + s * 2.2 + s * s * 2.5, 2 + s * 13, -s * 3), 0, 1, 90), awayL = E.line(away, { w: 3.4, c: C.gold, tip: 1 }), awayB = E.ball(.06, { c: C.gold, amb: 1, seg: 16 });

    /* ---------- the Sun, squeezed ---------- */
    const S = K.set('sun', { sky: 9 });
    const sun = S.ball(1, { seg: 96, flat: 1, frag: 'vec3 q=normalize(p); float a=fbm(q*5.+vec3(0.,t*.05,0.)), b=fbm(q*17.-vec3(t*.12)); float m=max(dot(N,normalize(-vE)),0.); col=mix(vec3(.95,.30,.05),vec3(1.,.80,.38),smoothstep(.25,.8,a*.65+b*.55)); col=mix(col,vec3(1.,.97,.86),smoothstep(.66,1.02,b*.6+a*.5+u0*.34)); col=mix(col,mix(vec3(.40,.62,1.),vec3(1.),smoothstep(.3,.8,a*.5+b*.6)),smoothstep(.35,1.,u0)); col*=.34+.66*pow(m,.55)*(1.-.15*u0); col*=1.-u1;' });
    const halo = S.mesh(new THREE.PlaneGeometry(2, 2), { flat: 1, add: 1, glass: 1, frag: 'float r=length(uv-.5)*2.; col=vec3(1.,.55,.18)*pow(max(1.-r,0.),2.6)*1.1; al=1.;' });
    const rim = S.line(K.ring(1, 160).map(p => V(p.x, p.z, 0)), { w: 2.2, c: '#fff3dc' }), ruler = [S.line([V(0, 0, 0), V(1, 0, 0)], { w: 2.4, c: C.ink, depth: false })];
    // light leaving the surface: straight at first, then bent back when the body is almost a hole. Paths of light near a mass, worked out once for each size
    const RAY = 13, rays = Array.from({ length: RAY }, () => S.line(Array.from({ length: 90 }, () => V(0, 0, 0)), { max: 90, w: 2.2, c: '#ffe6b0', c2: '#2a1206', add: 1 }));
    function lightFrom(R, k) {   // a ray that leaves a ball of radius R (in units of the hole's own radius) at an angle; drawn with the ball at size 1
      const out = [], th = (k - (RAY - 1) / 2) / ((RAY - 1) / 2) * 1.42, a0 = Math.PI / 2; let x = 0, y = R, vx = Math.sin(th), vy = Math.cos(th); const L = x * vy - y * vx, h2 = L * L;
      for (let i = 0; i < 90; i++) { out.push([x / R, y / R]); for (let j = 0; j < 6; j++) { const r2 = x * x + y * y, r = Math.sqrt(r2), dt = R * .0125 * (R < 3 ? 1 : 1); if (r < Math.max(1, R * .985) && i > 1) break; const a = -1.5 * h2 / (r2 * r2 * r); vx += a * x * dt; vy += a * y * dt; x += vx * dt; y += vy * dt; } }
      return out;
    }
    const RAYS = {}; const raysAt = R => { const key = Math.round(Math.log(R) * 40); return RAYS[key] || (RAYS[key] = Array.from({ length: RAY }, (_, k) => lightFrom(Math.exp(key / 40), k))); };
    // km: the radius we squeeze the Sun to. rs = 2.95 km
    const RS = 2.95, V0 = 299792, esc = km => V0 * Math.sqrt(Math.min(1, RS / km)), logk = (a, b, k) => Math.exp(lerp(Math.log(a), Math.log(b), k));
    function drawSun(f, km, o) {
      o = o || {}; const r = o.size, hot = cl(1 - Math.log(km / RS) / Math.log(696000 / RS)), black = sm(3.35, 2.96, km); sun.a = 1; sun.scale.setScalar(r); sun.rotation.y = f.T * .06; sun.U.u0.value = hot * .9; sun.U.u1.value = black; halo.a = (1 - black) * .9; halo.scale.setScalar(r * 2.6); halo.position.z = -.4; rim.a = black * .9; rim.scale.setScalar(r * 1.005);
      if (o.rays) { const R = Math.max(1.0005, km / RS), P = raysAt(Math.min(R, 400)); rays.forEach((l, i) => { l.a = o.rays * (1 - black * .999); if (l._R !== P) { l._R = P; l.set(P[i].map(q => V(q[0], q[1], 0))); } l.scale.setScalar(r); l.position.z = r * .02 + .01; l.U.grow.value = o.grow == null ? 1 : o.grow; l.U.w.value = 2.4; }); }
    }
    const speedCard = km => `${wordsOf(esc(km) / (esc(km) > 1000 ? 100 : 1)) * 1 ? '' : ''}${wordsOf(esc(km) >= 299000 ? 300000 : esc(km))} km/s<small>the speed you need to get away</small>`;
    const sizeName = km => km > 20000 ? wordsOf(Math.round(km / 1000) * 1000) + ' km' : km > 100 ? wordsOf(Math.round(km / 10) * 10) + ' km' : km > 10 ? wordsOf(km) + ' km' : km.toFixed(1) + ' km';

    /* ---------- the size of it: over a city ---------- */
    const T = K.set('town', { bg: '#0b1a22' });
    const N = 5200, box = new THREE.BoxGeometry(1, 1, 1); box.translate(0, .5, 0);
    const town = T.mesh(box, { count: N, c: '#6f8c97', amb: .42, sun: [.5, .7, .4], rim: .12, frag: 'if(abs(n.y)<.5){ vec2 w=vec2((abs(n.x)>.5?p.z:p.x)*7.,p.y*22.); vec2 k=floor(w); float on=step(.62,h13(vec3(k,floor(vI.x*91.)))); vec2 q=abs(fract(w)-.5); float win=step(max(q.x,q.y),.3); col=mix(col*.55,vec3(1.,.78,.42)*1.5,on*win*.85); }', post: 'float fg=smoothstep(9.,34.,length(vE)); col=mix(col,vec3(.043,.102,.133),fg);' });
    { const m = new THREE.Matrix4(); K.seed(4); let i = 0; const cc = new THREE.Color(); while (i < N) { const x = (Math.floor(K.rnd() * 110) - 55) * .36, z = (Math.floor(K.rnd() * 110) - 55) * .36, d = Math.hypot(x, z); const h = (.10 + .9 * Math.pow(K.rnd(), 4)) * Math.exp(-d * .10) * 1.7 + .05; m.makeScale(.16 + .1 * K.rnd(), h, .16 + .1 * K.rnd()); m.setPosition(x, 0, z); town.setMatrixAt(i, m); cc.setScalar(.7 + .4 * K.rnd()); town.setColorAt(i, cc); i++; } }
    const ground = T.mesh(new THREE.PlaneGeometry(120, 120), { c: '#15262d', flat: 1, frag: 'vec2 g=abs(fract(p.xy/.36+.5)-.5); float r=smoothstep(.40,.46,max(g.x,g.y)); col=mix(col,vec3(.42,.32,.17),r*.5); col=mix(col,vec3(.043,.102,.133),smoothstep(9.,34.,length(vE)));' });
    const orb = T.ball(1, { seg: 80, c: '#000000', amb: 0, rim: 1.5, rc: '#a9c6d8' }), orbL = T.line([V(-1, 0, 0), V(1, 0, 0)], { w: 2.6, c: C.gold, depth: false });
    const grape = K.set('grape', { bg: '#101c1f' });
    const table = grape.mesh(new THREE.PlaneGeometry(60, 60), { c: '#5b4632', amb: .5, frag: 'float g=fbm(vec3(p.x*.5,p.y*7.,1.)); col*=.72+.5*g; col*=1.-.6*exp(-dot(p.xy-vec2(-.55,-.1),p.xy-vec2(-.55,-.1))*1.3)-.55*exp(-dot(p.xy-vec2(1.75,-.1),p.xy-vec2(1.75,-.1))*1.1)-.55*exp(-dot(p.xy-vec2(3.3,1.6),p.xy-vec2(3.3,1.6))*.9); ', post: 'col*=1./(1.+.03*dot(vE,vE)*.35);' });
    const gEarth = grape.ball(1, { seg: 72, amb: .1, rim: .9, rc: '#5fb4ff', sun: [.6, .6, .7], frag: earthFrag }), gHole = grape.ball(1, { seg: 48, c: '#000000', amb: 0, rim: 1.4, rc: '#a9c6d8' });
    const grapes = [[1.75, 0, .1], [3.3, 0, -1.6], [-3.4, 0, -2.6]].map(p => { const m = grape.ball(1.02, { seg: 40, c: '#6d8f35', amb: .34, rim: .7, rc: '#d8f0a0', sun: [.6, .6, .7], frag: 'float g=fbm(vec3(atan(p.x,p.z)*2.5,p.y*1.2,4.)); col=mix(col,vec3(.70,.78,.36),.55*g); float br=smoothstep(.985,.999,normalize(p).y); col=mix(col,vec3(.30,.22,.10),br);', post: 'vec3 hh=normalize(sun-normalize(vE)*.0+vec3(0.,0.,1.)); col+=vec3(1.,1.,.9)*pow(max(dot(N,normalize(vec3(.35,.55,.75))),0.),70.)*.7; col+=vec3(.35,.45,.10)*pow(max(dot(-n,sun),0.)*.6+.2,2.)*.6;' }); m._p = p; return m; });

    /* ---------- the Sun's planets ---------- */
    const Y = K.set('system', { sky: 3 });
    const sun2 = Y.ball(.9, { seg: 48, flat: 1, frag: 'float a=fbm(normalize(p)*6.+t*.05); float m=max(dot(N,normalize(-vE)),0.); col=mix(vec3(1.,.42,.08),vec3(1.,.9,.6),a*.6+m*.4)*(.5+.7*m);' }), glow2 = Y.mesh(new THREE.PlaneGeometry(1, 1), { flat: 1, add: 1, glass: 1, frag: 'float r=length(uv-.5)*2.; col=vec3(1.,.6,.25)*pow(max(1.-r,0.),2.8);' }), bh2 = Y.ball(.05, { seg: 24, c: '#000', amb: 0, rim: 1.6, rc: '#cfe4ff' }), ring2 = Y.line(K.ring(.16, 60).map(p => V(p.x, p.z, 0)), { w: 2, c: '#cfe4ff' });
    const PL = [[2, .1, '#b9a58c', .24], [2.9, .17, '#e6cfa0', .62], [4.1, .2, '#5da8e6', 1], [5.4, .14, '#d0704a', 1.88], [8.2, .52, '#d9b48c', 6]].map(([r, s, c, y], i) => ({ r, y, o: Y.line(K.ring(r, 140), { w: i === 2 ? 2.8 : 1.3, c: i === 2 ? C.blue : '#48605f' }), b: Y.ball(s, { seg: 32, c, amb: .02, rim: .1, un: {}, frag: i === 2 ? 'float h=fbm(p*9.); col=mix(vec3(.05,.24,.5),vec3(.22,.42,.2),smoothstep(.5,.56,h));' : '' }) }));
    function planets(f, dark, t) {
      sun2.a = 1 - dark; glow2.a = 1 - dark; glow2.scale.setScalar(6.5); bh2.a = dark; ring2.a = dark * .8;
      PL.forEach((q, i) => { const a = t * 1.05 / Math.sqrt(q.y * q.y * .35 + .65 * q.y) + i * 1.9, x = q.r * Math.cos(a), z = q.r * Math.sin(a); q.o.a = i === 2 ? 1 : .8; q.b.a = 1; q.b.position.set(x, 0, z); q.b.U.sun.value.set(-x, 0, -z).normalize(); q.b.U.amb.value = lerp(.06, .5, dark); q.b.U.rim.value = lerp(.1, .7, dark); q.b.U.sun.value.multiplyScalar(1 - dark * .93); if (i === 2) q.now = V(x, 0, z); });
    }

    /* ---------- the middle of the galaxy: real shapes of orbits, S2 with e = 0.88 and 16 years ---------- */
    const M = K.set('middle', { sky: 13 });
    const OR = [[1, .884, 16, .5, .4, .2, C.gold], [1.9, .56, 42, 2.1, 1.1, .7, '#9fd0ff'], [1.35, .3, 25, 4, .5, 2.1, '#ffd9b0'], [2.6, .35, 67, 1.1, 1.35, 3.2, '#cfe4ff'], [1.7, .75, 36, 5.2, .9, 4.4, '#ffb48a'], [2.2, .18, 52, 3.1, .3, 5.6, '#bfe3ff'], [1.15, .5, 20, .2, 1.3, 1.4, '#fff0cf'], [3, .62, 83, 2.7, .75, .1, '#a8c8ff']].map(([a, e, P, w, inc, om, c], i) => {
      const at = E0 => { const x = a * (Math.cos(E0) - e), y = a * Math.sqrt(1 - e * e) * Math.sin(E0), X = x * Math.cos(w) - y * Math.sin(w), Yy = x * Math.sin(w) + y * Math.cos(w), yi = Yy * Math.cos(inc), zi = Yy * Math.sin(inc); return V(X * Math.cos(om) - yi * Math.sin(om), zi, X * Math.sin(om) + yi * Math.cos(om)).multiplyScalar(1.7); };
      const pos = yr => { let m = ((yr / P + i * .23) % 1) * TAU, E1 = m; for (let k = 0; k < 9; k++) E1 -= (E1 - e * Math.sin(E1) - m) / (1 - e * Math.cos(E1)); return at(E1); };
      return { pos, path: M.line(K.curve(at, 0, TAU, 160), { w: i ? 1.2 : 2.2, c }), tr: M.line(Array.from({ length: 40 }, () => V(0, 0, 0)), { max: 40, w: 3, c: '#000000', c2: c, add: 1 }), c };
    });
    const stars = M.dots(OR.length, { s: 1, soft: .8 }), here = M.line(K.ring(.2, 60), { w: 1.8, c: C.ink }), crowd = M.dots(2600, { s: 1, soft: .8 });

    K.seed(31); for (let i = 0; i < 2600; i++) { const z = K.rnd() * 2 - 1, a = K.rnd() * TAU, r = 7 + 60 * Math.pow(K.rnd(), 1.4), q = Math.sqrt(1 - z * z), b = Math.pow(K.rnd(), 3); crowd.put(i, r * q * Math.cos(a), r * z * .5, r * q * Math.sin(a), (.05 + .16 * b) * Math.pow(r / 14, .8), col(K.rnd() > .35 ? '#ffb36b' : '#a9c8ff').multiplyScalar(.35 + .65 * b)); } crowd.done();

    /* ---------- two of them meet: ripples through a net ---------- */
    const W = K.set('waves', { sky: 21 });
    const NG = 170, net = W.mesh(new THREE.PlaneGeometry(36, 36, NG, NG), { two: 1, flat: 1, glass: 1, vert: 'float r=length(p.xy)+.001, a=atan(p.y,p.x), d=smoothstep(.5,2.6,r), s=u0+r/3.4; float ph=-9.*pow(max(s,0.)+.42,.62)+5.2*max(-s,0.); float am=s>0.?.34+.66*smoothstep(6.,0.,s):exp(s*1.15); float h=am*.66*cos(2.*(a-ph))*d/(.55+.14*r); p.z=h-.95/(r*1.4+.75); vI=vec3(h);', frag: 'vec2 g=p.xy*1.6; vec2 q=abs(fract(g)-.5); vec2 w=fwidth(g); float l=max(smoothstep(.5-w.x*1.3,.5,q.x),smoothstep(.5-w.y*1.3,.5,q.y)); vec3 k=mix(vec3(.10,.34,.38),vec3(1.,.80,.42),smoothstep(-.02,.42,vI.x)); k=mix(k,vec3(.35,.62,1.),smoothstep(.02,-.42,vI.x)); col=k*(.10+l*1.05); al=(.32+.68*l)*smoothstep(18.,9.,length(p.xy));' });
    const duo = [0, 1].map(() => W.ball(.34, { seg: 32, c: '#000', amb: 0, rim: 2, rc: '#ffe2b0' })), one = W.ball(.47, { seg: 40, c: '#000', amb: 0, rim: 2, rc: '#ffe2b0' });

    const Hc = (r, el, az) => [r * Math.cos(el) * Math.sin(az), r * Math.sin(el), r * Math.cos(el) * Math.cos(az)];
    const scenes = [
      { set: 'hole', mood: 0, say: "There's something in front of you right now, and you can't see it. Look at the stars instead. See how they slide around one empty spot? Nothing's shining there. Nothing's coming out at all. That's a black hole.",
        draw(f) { const u = f.t / f.d; f.cam(Hc(lerp(26, 7.2, ease(u * .95)), lerp(.05, .22, u), -.55 + u * 1.15), [0, 0, 0], 46, lerp(-.1, .06, u)); f.X.hole.U.disc.value = 0; f.post.glow = .5; },
        over: [{ at: 5, html: 'Black holes', cls: 'huge', pos: 'bl' }] },
      { set: 'earth', mood: 1, say: "Let's start with something easy. Throw a ball up, and it comes back. Throw it harder, and it goes higher, but it still comes back. Now throw it at eleven kilometres a second. It never does. That's the speed you need to leave the Earth.",
        draw(f) {
          earth.a = 1; earth.rotation.y = 1.2 + f.T * .02; const ks = [f.at(1), f.at(2), f.at(2.45)], ds = [2.2, 3, 3.8];
          TH.forEach((o, i) => { const g = cl((f.t - ks[i]) / ds[i]); o.l.a = g > 0 ? .75 : 0; o.l.U.grow.value = g; const j = g * 70, a = o.pts[Math.floor(j)], b = o.pts[Math.min(70, Math.floor(j) + 1)]; o.b.a = g > 0 ? 1 : 0; o.b.position.copy(a).lerp(b, j % 1); });
          const g = cl((f.t - f.at(3.35)) / 5.5), gg = 1 - Math.pow(1 - g, 1.5); awayL.a = g > 0 ? 1 : 0; awayL.U.grow.value = gg; awayB.a = g > 0 ? 1 : 0; const j = gg * 90; awayB.position.copy(away[Math.floor(j)]).lerp(away[Math.min(90, Math.floor(j) + 1)], j % 1);
          const k = ease((f.t - f.at(3.2)) / 5); f.cam([lerp(-1.6, -4.6, k), lerp(3.05, 4.6, k), lerp(4.4, 13.5, k)], [lerp(-.05, 1, k), lerp(2.55, 4, k), 0], 42); },
        over: [{ at: 3.3, html: '11.2 km/s', cls: 'num gold', pos: 'tl' }, { at: 5, html: 'The speed you need to leave the Earth', cls: 'note', pos: 'bl' }] },
      { set: 'sun', mood: 2, say: "The Sun's far heavier, so you'd need much more. Six hundred and eighteen kilometres a second. Now here's the trick. Don't add anything to the Sun. Just squeeze it. Make it four times smaller, and the speed you need doubles.",
        draw(f) { const k = f.p(5, 2.6), km = logk(696000, 174000, k); this._km = km; drawSun(f, km, { size: lerp(1.5, .92, k), rays: f.p(1, 1.4), grow: f.p(1, 1.8) }); f.cam([lerp(-3.4, .5, ease(f.u)), lerp(1.1, .9, f.u), lerp(4.6, 5.6, f.u)], [f.phone ? 0 : -.7, lerp(.1, .45, k), 0], 44); },
        over: [{ at: 1, fn: q => speedCard(logk(696000, 174000, q.p(5, 2.6))), cls: 'num gold', pos: 'tl' }, { at: 1, fn: q => `${sizeName(logk(696000, 174000, q.p(5, 2.6)))}<small>from the middle to the edge</small>`, cls: 'num', pos: 'bl' }] },
      { set: 'sun', mood: 2, flow: 1.5, say: "So keep going. Smaller, and smaller. The light has a harder and harder time getting away. It bends. It falls back. And at one size, the speed you'd need is the speed of light. Nothing's faster than light. So now nothing gets out.",
        draw(f) { const g = [f.p(0, 6, 0), f.p(3, 5), f.p(5, 3.4)], km = logk(logk(logk(174000, 40, g[0]), 3.6, g[1]), 2.9, g[2]); f.S; this._k = km; drawSun(f, km, { size: lerp(.92, 1.05, f.u), rays: 1 }); f.cam([lerp(.5, 0, f.u), lerp(.9, .55, f.u), lerp(5.6, 4.4, ease(f.u))], [f.phone ? 0 : -.7, .45, 0], 44); f.post.glow = lerp(.55, .75, g[1]) * (1 - .3 * g[2]); },
        over: [{ at: 0, last: 1, fn: q => { const km = logk(logk(logk(174000, 40, q.p(0, 6) * 0 + cl((q.t - q.at(0)) / 6)), 3.6, q.p(3, 5)), 2.9, q.p(5, 3.4)); return speedCard(km); }, cls: 'num gold', pos: 'tl' }, { at: 0, last: 1, fn: q => { const km = logk(logk(logk(174000, 40, cl((q.t - q.at(0)) / 6)), 3.6, q.p(3, 5)), 2.9, q.p(5, 3.4)); return `${sizeName(km)}<small>from the middle to the edge</small>`; }, cls: 'num', pos: 'bl' }] },
      { set: 'sun', mood: 3, flow: 1.2, say: "Try it yourself. Squeeze the Sun, and watch what happens to its light.",
        play: { label: 'How big is the Sun now?', min: 0, max: 1, value: .72, fmt: v => sizeName(logk(696000, 2.9, v)) },
        draw(f) { const km = f.val == null ? logk(2.9, logk(696000, 2.9, .72), f.p(1, 2)) : logk(696000, 2.9, f.val); drawSun(f, km, { size: 1.05, rays: 1 }); f.cam([0, .55, 4.4], [f.phone ? 0 : -.7, .42, 0], 44); },
        over: [{ at: 0, fn: q => speedCard(q.val == null ? logk(2.9, logk(696000, 2.9, .72), q.p(1, 2)) : logk(696000, 2.9, q.val)), cls: 'num gold', pos: 'tl' }] },
      { set: 'town', mood: 1, say: "How small is that? About three kilometres for every Sun of mass. So our whole Sun would have to fit in a ball six kilometres wide. You could park it over a city.",
        draw(f) { town.a = ground.a = 1; ground.rotation.x = -Math.PI / 2; const k = ease(f.t / (f.d * .7)), y = lerp(9, 3.9, k); orb.a = 1; orb.scale.setScalar(3); orb.position.set(0, y, 0); const g = f.p(2.3, 1.4); orbL.a = g; orbL.scale.set(3 * g, 1, 1); const az = -.5 + f.u * .7; orbL.position.set(0, y, 0); orbL.rotation.y = az; f.cam([17 * Math.sin(az), lerp(1.5, 3.4, f.u), 17 * Math.cos(az)], [0, 3, 0], 42); f.post.glow = .4; },
        over: [{ at: 1, tex: 'r=\\dfrac{2GM}{c^2}\\approx 3\\text{ km for each Sun}', pos: 'tl' }, { at: 2.6, w: [0, 4.3, 0], html: '6 km', cls: 'num gold mid' }] },
      { set: 'grape', mood: 3, say: "And the Earth? Every mountain, every ocean, everybody you know. All of it would have to fit inside something smaller than a grape.",
        draw(f) { table.a = 1; table.rotation.x = -Math.PI / 2; table.position.y = -1; grapes.forEach(m => { m.a = 1; m.position.set(m._p[0], m._p[1], m._p[2]); m.scale.set(1.05, 1, .98).multiplyScalar(.98); }); const k = f.p(2.1, 3.2), r = lerp(5.2, .86, k), b = sm(.9, 1, k); gEarth.a = 1 - b; gEarth.scale.setScalar(r); gEarth.position.set(lerp(-1.4, -.55, k), r - 1, lerp(-3.5, .1, k)); gEarth.rotation.y = f.T * .1; gHole.a = b; gHole.scale.setScalar(.86); gHole.position.copy(gEarth.position); f.cam([lerp(1.8, .9, f.u), lerp(3.2, 1.5, ease(f.u)), lerp(11.5, 6.4, ease(f.u))], [lerp(.2, .75, k), lerp(1.2, -.1, k), 0], 40); f.post.glow = .35; },
        over: [{ at: 2.95, w: [-.55, .75, .1], html: 'the whole Earth: 1.8 cm', cls: 'up gold' }] },
      { set: 'system', mood: 0, k: 'q', q: 'The Sun is suddenly replaced by a black hole with the same mass. What happens to the Earth?', qn: 'One night the Sun is swapped for a black hole with exactly the same mass. What happens to the Earth?', o: ['It is sucked in', 'It goes on circling as before', 'It flies away', 'It explodes'], c: 1, a: 'It goes on circling as before.', an: "Nothing happens to its path. Same mass, same distance, same pull. It'd get dark, and terribly cold, but we'd go on circling, just like before. A black hole isn't a vacuum cleaner. It's only dangerous close up.", m: 1,
        draw(f) { const dark = this.phase ? f.p(0, 2.2) : 0, k = this.phase ? 1 : ease(f.t / 6); planets(f, dark, f.T); f.cam([lerp(-2, -4.5, k), lerp(11, 7.6, k), lerp(17, 16.5, k)], [-5, 0, 0], 42); if (f.phone) f.cam([0, 12, 17], this.phase ? [0, -1.5, 0] : [0, -5.8, 0], 40); f.post.dim = 1; },
        over2: [{ at: 1, w: () => PL[2].now, html: 'us', cls: 'blue up' }] },
      { set: 'hole', mood: 2, say: "So let's go and visit one. Most of them are dark, but some have hot gas racing round them, at up to half the speed of light. And here's the surprising part. See that arch over the top? That's the back of the disc. It's behind the hole. Its light was bent right over the top to reach you.",
        draw(f) { const k = ease(f.t / f.d), D = f.X.hole.U; D.disc.value = 1; f.cam(Hc(lerp(34, 14.5, ease(f.t / (f.d * .55))), lerp(.42, .10, k), lerp(-1.1, .15, k)), [0, 0, 0], 42, lerp(.16, 0, k)); f.post.glow = .7; },
        over: [{ at: 3.4, html: 'the back of the disc, bent into view', cls: 'up gold', w: [0, 4.25, 0] }] },
      { set: 'hole', mood: 2, say: "One side's brighter, because that gas is rushing towards you. And the thin ring right at the edge? That's light that went round the hole, and only just got away.",
        draw(f) { const D = f.X.hole.U; D.disc.value = 1; const k = ease(f.u); f.cam(Hc(lerp(14.5, 9.4, k), lerp(.10, .16, k), lerp(.15, .5, k)), [0, 0, 0], lerp(42, 38, k)); f.post.glow = .65; },
        over: [{ at: 0, w: [4.2, 2.3, 0], html: 'coming towards you', cls: 'gold up' }, { at: 1.1, w: [0, -3.1, 0], html: 'light that went round', cls: 'down' }] },
      { set: 'hole', mood: 3, say: "Now jump in, feet first. Your feet are closer to it than your head, so they're pulled harder. You get stretched, longer and longer, thinner and thinner, like a noodle. Scientists really do call it spaghettification.",
        draw(f) { const D = f.X.hole.U; D.disc.value = 0; const k = cl((f.t - 1) / (f.d - 1)), st = Math.pow(f.p(2, f.d - f.at(2) - .5), 1.5) * 1.5; showMan(f, 0, lerp(3.75, 2.45, ease(k)), 1.25, st, 0, cl(f.t / .8)); pull.a = f.p(1, 1) * (1 - f.p(2.6, 1)); const y = lerp(3.7, 2.35, ease(k)); pull.put(0, V(.34, y + .3, 0), V(0, -.24, 0), 1); pull.put(1, V(.34, y - .2, 0), V(0, -.75, 0), 1); pull.done(); f.cam([lerp(1.8, -.7, ease(f.u)), lerp(3.6, 3, k), lerp(4.4, 5.4, k)], [0, lerp(3.2, 2.3, k), 0], 42, lerp(.05, -.05, f.u)); f.post.glow = .4; } },
      { set: 'hole', mood: 0, flow: 2.2, say: "And a friend watching from far away would see something even stranger. Your clock runs slower, and slower. Your light turns red, and fades. They never see you cross the edge.",
        draw(f) { const D = f.X.hole.U; const k = cl(f.t / f.d), y = 1.05 + 1.3 * Math.exp(-k * 3.2), red = f.p(2, 3.5); showMan(f, 0, y + .28 * 0, 1.2 - .4 * k, 1.5, red, 1 - .93 * f.p(2.5, 5)); f.cam([lerp(-.7, -1.6, f.u), lerp(3, 2.2, f.u), lerp(5.4, 7.4, ease(f.u))], [0, lerp(2.3, 1.3, k), 0], 42, -.05); },
        over: [{ at: 1, pos: 'tr', cls: 'num', fn: q => { const s = Math.max(0, q.t - q.at(1)); const tau = 9.6 * (1 - Math.exp(-s / 3.2)); return `12:00:${tau.toFixed(1).padStart(4, '0')}<small>your clock, seen by your friend</small>`; } }] },
      { set: 'middle', mood: 1, say: "How do we know they're real? Look at the middle of our own galaxy. These stars are racing round a point where there's nothing to see. This one needs just sixteen years. From their paths we can work out the mass in the middle. Four million Suns.",
        draw(f) { const yr = f.t * 1.5; OR.forEach((o, i) => { const g = f.p(.5, 3); o.path.a = (i ? .32 : .75) * g; const pts = []; for (let j = 0; j < 40; j++) pts.push(o.pos(yr - (39 - j) * .16)); o.tr.set(pts); o.tr.a = .9; const p = pts[39]; stars.put(i, p.x, p.y, p.z, i ? .17 : .24, col(o.c)); if (!i) this.s2 = p; }); stars.done(); stars.a = 1; here.a = f.p(2.5, 1); crowd.a = .9; const az = .4 + f.u * 1.1; f.cam([lerp(11, 6.6, ease(f.u)) * Math.sin(az), lerp(6.5, 3.6, f.u), lerp(11, 6.6, ease(f.u)) * Math.cos(az)], [0, 0, 0], 42); f.post.glow = .8; },
        over: [{ at: 3, to: 4, w() { return scenes[12].s2; }, html: 'S2 · 16 years', cls: 'gold' }, { at: 5, w: [0, 0, 0], html: '4 million Suns', cls: 'num gold down' }] },
      { set: 'hole', mood: 2, say: "And in twenty nineteen, telescopes all over the Earth worked together as one, and showed us this. A glowing ring, and a shadow in the middle. The very first picture of a black hole.",
        draw(f) { const D = f.X.hole.U; D.disc.value = 1; D.stars.value = 1 - f.p(.6, 2); const k = ease(f.u); f.cam(Hc(lerp(15, 13, k), lerp(.5, 1.27, ease(f.t / (f.d * .5))), .5 + k * .25), [0, 0, 0], 48); f.post.glow = lerp(.6, 1, f.p(1, 2)); },
        over: [{ at: 0.4, html: '2019', cls: 'num gold', pos: 'tl' }, { at: 1.5, html: 'Our own drawing. The real picture is blurrier: the hole is 55 million light years away, in the galaxy M87.', cls: 'note', pos: 'bl' }] },
      { set: 'waves', mood: 3, say: "When two of them meet, they circle each other, faster and faster, until they join. And space itself trembles. In twenty fifteen we caught one of those ripples, here on Earth. It changed lengths by less than a thousandth of the width of a proton.",
        draw(f) { const tm = f.at(2) - .2, s = tm - f.t, ph = -9 * Math.pow(Math.max(s, 0) + .42, .62), R = s > 0 ? Math.max(.3, .52 * Math.pow(s + .25, .36)) * 1.25 : 0; net.a = 1; net.rotation.x = -Math.PI / 2; net.position.y = -.35; net.U.u0.value = s; duo.forEach((b, i) => { b.a = s > .02 ? 1 : 0; const a = ph + i * Math.PI; b.position.set(R * Math.cos(a), -.25, -R * Math.sin(a)); }); one.a = s <= .02 ? 1 : 0; one.position.y = -.25; const fl = Math.exp(-Math.pow((f.t - tm) * 2.4, 2)); f.post.glow = .6 + fl * 1.4; const az = .3 + f.u * .5, r = lerp(7.5, 12.5, ease(f.t / f.d)); f.cam([r * Math.sin(az), lerp(3, 5.6, ease(f.u)), r * Math.cos(az)], [0, -.4, 0], 44); },
        over: [{ at: 3, html: '2015', cls: 'num gold', pos: 'tl' }] },
      { set: 'hole', mood: 0, say: "So here's what to remember. It isn't the mass that makes a black hole. It's how small you squeeze it. And one for the comments. If you could drop one thing in, and watch, what would it be?",
        draw(f) { const D = f.X.hole.U; D.disc.value = 1; const k = ease(f.u); f.cam(Hc(lerp(11, 30, k), lerp(.12, .3, k), lerp(.7, 1.5, k)), [0, 0, 0], 40, lerp(0, .12, k)); f.post.glow = .65; if (f.t > f.d - 1.2) f.post.dim = cl((f.d - f.t) / 1.2 + .12); },
        over: [{ at: 1, to: 3, html: 'Not how heavy.<br><span class="gold">How small.</span>', cls: 'big', pos: 'tl' }] },
    ];
    scenes[7].phase = 0;
    return { scenes };
  },
});
