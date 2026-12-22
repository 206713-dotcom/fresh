import {outflow,polarEarth,auroralVeil,cometIce,rockSurface} from './lab-effects.js';
import {accretion} from './lens.js';
import {equation} from './math-typesetting.js';
import {LAB_EQUATIONS,LAB_FEATURE_EQUATIONS} from './equation-catalog.js';
import {planetMap} from './planetarium.js';
import * as THREE from 'three';
import {V,glowMap,points,path,backdrop,randomSequence} from './cosmic-scene.js';
import {blackHole,pulsar,electronGyro,cometOrbit} from './motion-math.js';
import {LABS,LAB_MAP} from './motion-data.js';
import {stellarMaterial} from './visual-detail.js';
const TAU=Math.PI*2,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const fmt=(x,n=2)=>Number(x).toLocaleString('en',{minimumFractionDigits:n,maximumFractionDigits:n});
const card=(label,value,unit='')=>`<div><span>${label}</span><strong>${value}<small>${unit}</small></strong></div>`;
const configs={
 pulsar:[['period','Spin period',.1,5,.1,.7,'s'],['tilt','Magnetic tilt',0,90,1,35,'°'],['view','Viewing angle',0,180,1,40,'°']],
 blackhole:[['mass','Mass, log₁₀ solar masses',0,9,.1,1,'log₁₀ M☉'],['radius','Supported clock radius',1.1,10,.1,4,'Rs']],
 aurora:[['energy','Electron kinetic energy',1,20,.5,5,'keV'],['field','Local magnetic field',10,100,1,50,'μT'],['pitch','Pitch angle',0,90,1,45,'°']],
 comet:[['a','Semimajor axis',1,8,.1,3,'AU'],['e','Eccentricity',.05,.9,.01,.75,'']]
};
const EXPERIMENT_PRESETS={
 pulsar:[['Beam crosses us',{period:.7,tilt:35,view:35},'The line of sight meets the swept beam in this geometric model. Watch the observer signal through a complete spin.'],['Beam misses us',{period:.7,tilt:35,view:90},'Keep period and magnetic tilt fixed, but move the observer outside this model’s beam sweep. A rotating star need not pulse toward every observer.']],
 blackhole:[['Near the horizon',{mass:1,radius:1.2},'A supported clock close to the horizon runs slowly relative to a distant clock. It requires support; this is not a freely falling observer.'],['Farther clock',{mass:1,radius:8},'Move the supported clock outward at fixed mass. Compare the gravitational clock factor and real distance in kilometres.']],
 aurora:[['Tighter helix',{energy:5,field:100,pitch:45},'Double the local field relative to the default. At fixed energy and pitch, gyroradius halves and gyrofrequency doubles.'],['Wider helix',{energy:5,field:25,pitch:45},'Reduce local field at the same particle energy. The calculated gyroradius grows; the helix remains enlarged on screen.']],
 comet:[['Almost circular',{a:3,e:.05},'Keep semimajor axis fixed and reduce eccentricity. The orbital period stays the same, while the perihelion/aphelion speed contrast narrows.'],['Long ellipse',{a:3,e:.85},'At the same semimajor axis and period, a more eccentric comet races through perihelion and spends more of its time farther out.']]
};
export function createMotionLab({group,camera,controls,canvas,flyTo,goToScene,isFlying}){
 const tex=glowMap(),roots={},models={},themeOriginals=new WeakMap(),params=Object.fromEntries(Object.entries(configs).map(([id,fields])=>[id,Object.fromEntries(fields.map(f=>[f[0],f[5]]))]));
 let active=false,id='pulsar',feature='star',depth='guide',phase=0,running=false,speed=1,lastUI=0,guides=false;
 const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
 const rand=randomSequence(7601),pickTargets=[];
 backdrop(group,tex,950);
 function mesh(root,geo,mat,pos=V(0,0,0),featureId){const m=new THREE.Mesh(geo,mat);m.position.copy(pos);root.add(m);if(featureId){m.userData.labFeature=featureId;pickTargets.push(m);}return m;}
 function sprite(root,color,size,pos=V(0,0,0),opacity=.5){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color,transparent:true,opacity,depthWrite:false,blending:THREE.AdditiveBlending}));m.scale.set(size,size,1);m.position.copy(pos);root.add(m);return m;}
 function ring(root,r,color=.0,y=0){const ps=Array.from({length:193},(_,i)=>V(r*Math.cos(i/192*TAU),y,r*Math.sin(i/192*TAU)));return root.add(path(ps,color,.3));}
 function line(root,ps,color,opacity=.5){const l=path(ps,color,opacity);root.add(l);return l;}
 function rootFor(key){const r=new THREE.Group();r.visible=false;group.add(r);roots[key]=r;return r;}
 // A rotating magnetic axis and a fixed sight line.
 const ps=rootFor('pulsar'),spin=new THREE.Group(),magnetic=new THREE.Group();ps.add(spin);spin.add(magnetic);
 const neutron=mesh(spin,new THREE.SphereGeometry(22,80,48),stellarMaterial(0xa4eaff),V(),'star');
 const beamMaterial=outflow(0),innerMat=outflow(1);
 for(const sign of [-1,1]){
  for(const [r,mat] of [[32,beamMaterial],[10,innerMat]]){
   const cone=mesh(magnetic,new THREE.CylinderGeometry(2,r,180,96,1,true),mat,V(0,sign*112,0),'beam');
   if(sign===1)cone.rotation.z=Math.PI;
  }
 }
 const beamAxis=line(magnetic,[V(0,-202,0),V(0,202,0)],0x63e4f2,.5),spinAxis=line(ps,[V(0,-220,0),V(0,220,0)],0xe4b66d,.5);
 sprite(ps,0x4964ff,345,V(),.26);
 const beamPos=[],beamSeeds=[];for(let i=0;i<3400;i++){beamPos.push(0,0,0);beamSeeds.push([rand(),rand()*TAU,rand(),i%2?1:-1]);}const beamDust=points(beamPos,null,3,tex,.54);beamDust.material.color.set(0x72ddef);magnetic.add(beamDust);
 const observer=line(ps,[V(0,0,0),V(0,180,0)],0xf594bd,.7),observerGlow=sprite(ps,0xf5a0c6,22,V(0,180,0),.7);
 sprite(ps,0x65cfff,172,V(0,0,0),.66);
 // Dipole field curves in the rotating magnetic frame, r = L sin^2(theta).
 const fieldLines=new THREE.Group();
 magnetic.add(fieldLines);
 for(const L of [40,57,78,97,125,146]){
  const start=Math.asin(Math.sqrt(22/L));
  for(let j=0;j<10;j++){
   const phi=TAU*j/10;
   const curve=Array.from({length:91},(_,i)=>{
    const theta=start+(Math.PI-2*start)*i/90;
    const r=L*Math.sin(theta)**2, width=r*Math.sin(theta);
    return V(width*Math.cos(phi),r*Math.cos(theta),width*Math.sin(phi));
   });
   line(fieldLines,curve,L<70?0x77caff:0x976ce3,.4-L*.0021);
  }
 }
 for(const pole of [-1,1])sprite(magnetic,0x9deaff,50,V(0,22*pole,0),.95);
 models.pulsar={anchors:[['star',V(0,0,0)],['beam',V(0,150,0)],['observer',V(130,80,0)]],update(){
  const p=params.pulsar;spin.rotation.y=phase*TAU;magnetic.rotation.z=-p.tilt*Math.PI/180;spin.updateMatrixWorld(true);models.pulsar.anchors[1][1].copy(magnetic.localToWorld(V(0,150,0)));
  const observerPos=V(Math.sin(p.view*Math.PI/180)*200,Math.cos(p.view*Math.PI/180)*200,0);observer.geometry.setFromPoints([V(0,0,0),observerPos]);observerGlow.position.copy(observerPos);models.pulsar.anchors[2][1].copy(observerPos);
  for(let i=0;i<3400;i++){const [f,a,r,s]=beamSeeds[i],d=22+((f+phase*3)%1)*180,rad=(d-22)/180*30*r;beamDust.geometry.attributes.position.array.set([Math.cos(a)*rad,d*s,Math.sin(a)*rad],i*3);}beamDust.geometry.attributes.position.needsUpdate=true;
  fieldLines.visible=true;beamAxis.visible=spinAxis.visible=observer.visible=guides;
  const pulse=pulsar(p.period,p.tilt,p.view,phase).intensity;
  observerGlow.scale.setScalar(15+48*pulse);observerGlow.material.opacity=.45+.55*pulse;
  beamMaterial.uniforms.time.value=innerMat.uniforms.time.value=neutron.material.uniforms.time.value=phase*TAU;
 }};
 // Invisible pick surfaces keep the lens separate from the geometry guides.
 const bh=rootFor('blackhole'),diskShader=accretion();
 const pickOnly=new THREE.MeshBasicMaterial({visible:false,side:THREE.DoubleSide});
 mesh(bh,new THREE.SphereGeometry(48,32,24),pickOnly,V(),'horizon');
 const disk=mesh(bh,new THREE.RingGeometry(55,155,128),pickOnly,V(),'disk');disk.rotation.x=-Math.PI/2;
 const lens=mesh(bh,new THREE.SphereGeometry(185,72,48),diskShader);
 lens.renderOrder=-2;
 const photon=mesh(bh,new THREE.SphereGeometry(30,48,24),new THREE.MeshBasicMaterial({color:0xf9cb86,wireframe:true,transparent:true,opacity:.055,depthWrite:false}));
 const innerBoundary=line(bh,Array.from({length:257},(_,i)=>V(60*Math.cos(i/256*TAU),.5,60*Math.sin(i/256*TAU))),0xffdba0,.5);
 const heldClock=mesh(bh,new THREE.OctahedronGeometry(5,1),new THREE.MeshStandardMaterial({color:0xf897c2,emissive:0xc94283,emissiveIntensity:.7,metalness:.4,roughness:.25}),V(80,20,0),'clock');
 const radiusLine=line(bh,[V(20,20,0),V(80,20,0)],0xf39bbc,.55);sprite(heldClock,0xf3a9cb,18,V(0,0,0),.5);
 models.blackhole={anchors:[['horizon',V(0,0,0)],['disk',V(-110,0,30)],['clock',V(80,22,0)]],update(){
  diskShader.uniforms.time.value=phase*TAU;diskShader.uniforms.light.value=document.documentElement.dataset.theme==='light'?1:0;
  heldClock.position.set(params.blackhole.radius*20,0,0);models.blackhole.anchors[2][1].copy(heldClock.position);radiusLine.geometry.setFromPoints([V(20,0,0),heldClock.position]);photon.visible=innerBoundary.visible=radiusLine.visible=heldClock.visible=guides||feature==='clock'||ui.classList.contains('labels-on');
 }};
 // Dipole guides and two animated polar curtains. The separate helix has an enlarged local scale.
 const au=rootFor('aurora'),earthRoot=new THREE.Group();au.add(earthRoot);earthRoot.position.x=-12;
 const earthMap=planetMap('earth');
 const globe=mesh(earthRoot,new THREE.SphereGeometry(70,144,92),polarEarth(earthMap,planetMap('2k_earth_nightmap'),planetMap('earth_clouds')),V(),'earth');
 sprite(earthRoot,0x3e85ff,230,V(),.45);
 const fieldGroup=new THREE.Group();earthRoot.add(fieldGroup);
 for(let k=0;k<12;k++){const phi=k/12*TAU,L=155+(k%3)*25,start=Math.asin(Math.sqrt(70/L)),p=[];for(let j=0;j<=100;j++){const t=start+(Math.PI-2*start)*j/100,r=L*Math.sin(t)**2;p.push(V(r*Math.sin(t)*Math.cos(phi),r*Math.cos(t),r*Math.sin(t)*Math.sin(phi)));}line(fieldGroup,p,0x65a6d7,.2);}
 const curtainShader=auroralVeil();
 for(const sign of [-1,1]){const pos=[],uv=[],indices=[],segments=512;for(let i=0;i<=segments;i++){const a=i/segments*TAU,t=.40+.048*Math.sin(a*5)+.033*Math.sin(a*3);for(let j=0;j<=8;j++){const r=70.55+j*1.9;pos.push(r*Math.sin(t)*Math.cos(a),sign*r*Math.cos(t),r*Math.sin(t)*Math.sin(a));uv.push(i/segments,j/8);}}for(let i=0;i<segments;i++)for(let j=0;j<8;j++){const a=i*9+j,b=a+9;indices.push(a,b,a+1,b,b+1,a+1);}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(indices);mesh(earthRoot,geo,curtainShader,V(0,0,0),'curtain');}
 const particlePos=[],particleSeeds=[];for(let i=0;i<500;i++){particlePos.push(0,0,0);particleSeeds.push([rand(),rand()*TAU,i%2?1:-1]);}const fieldParticles=points(particlePos,null,3.3,tex,.8);fieldParticles.material.color.set(0x85eecf);earthRoot.add(fieldParticles);
 const helix=line(au,Array.from({length:241},()=>V(0,0,0)),0xf5ba6b,.8),localHead=sprite(au,0xffd99b,13),localAxis=line(au,[V(98,-65,0),V(98,65,0)],0xf3bb78,.3);
 models.aurora={anchors:[['earth',V(-33,0,55)],['curtain',V(-25,78,0)],['particle',V(98,55,0)]],update(){
  const p=params.aurora,g=electronGyro(p.energy,p.field,p.pitch),radius=Math.min(30,g.radiusMetres*4),ps=[];
  for(let i=0;i<=240;i++){const a=i/240*TAU*5+phase*TAU*3;ps.push(V(98+radius*Math.cos(a),-60+120*i/240,radius*Math.sin(a)));}helix.geometry.setFromPoints(ps);const q=phase;localHead.position.copy(ps[Math.round(q*240)]);
  for(let i=0;i<500;i++){const [f,a,s]=particleSeeds[i],t=.4+((f-phase*1.7+10)%1)*.9,r=175*Math.sin(t)**2,wiggle=.035*Math.sin(t*80+phase*TAU*5);fieldParticles.geometry.attributes.position.array.set([r*Math.sin(t)*Math.cos(a+wiggle),s*r*Math.cos(t),r*Math.sin(t)*Math.sin(a+wiggle)],i*3);}fieldParticles.geometry.attributes.position.needsUpdate=true;
  curtainShader.uniforms.time.value=phase*TAU;curtainShader.uniforms.light.value=document.documentElement.dataset.theme==='light'?1:0;fieldGroup.visible=guides;localAxis.visible=helix.visible=localHead.visible=guides||feature==='particle'||ui.classList.contains('labels-on');
  globe.material.uniforms.phase.value=phase;globe.rotation.y=-1.8+phase*.46;
  fieldParticles.material.opacity=guides?.75:.30;
 }};
 // Linear display distances within each orbit; orbital speed comes from Kepler's equation.
 let tracking=true,previousBearing=null;
 const co=rootFor('comet'),orbitRoot=new THREE.Group();co.add(orbitRoot);
 const sun=mesh(orbitRoot,new THREE.SphereGeometry(9,64,48),stellarMaterial());sprite(sun,0xffba64,65,V(0,0,0),.28);
 const orbit=line(orbitRoot,Array.from({length:257},()=>V(0,0,0)),0x82a8bd,.25),nucleusRoot=new THREE.Group();orbitRoot.add(nucleusRoot);
 const nucleus=mesh(nucleusRoot,cometIce(),rockSurface(),V(0,0,0),'nucleus');nucleus.scale.set(1.6,.85,1);
 const coma=sprite(nucleusRoot,0xb8e7ed,38,V(0,0,0),.5);
 const ionPos=[],dustPos=[],tailSeed=[];for(let i=0;i<7600;i++){ionPos.push(0,0,0);dustPos.push(0,0,0);tailSeed.push([rand(),rand()*TAU,rand()]);}
 const ion=points(ionPos,null,2.6,tex,.14);ion.material.color.set(0x2074ff);const dust=points(dustPos,null,3.15,tex,.12);dust.material.color.set(0xff9931);orbitRoot.add(ion,dust);ion.frustumCulled=dust.frustumCulled=false;
 // Both tails are in changing orbital coordinates. Fade the older particles
 // in the shader rather than clipping them at a single sharp edge.
 const ages=new THREE.BufferAttribute(new Float32Array(tailSeed.length),1);
 for(const cloud of [dust,ion]){
  cloud.geometry.setAttribute('tailAge',ages);
  cloud.material.onBeforeCompile=s=>{
   s.vertexShader='attribute float tailAge; varying float opacityFactor;\n'+s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n opacityFactor=1.-smoothstep(.28,1.,tailAge);');
   s.fragmentShader='varying float opacityFactor;\n'+s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.a*=opacityFactor;');
  };
 }
 const sunDirection=line(orbitRoot,[V(0,0,0),V(0,0,0)],0x90cbe1,.3);
 function trackComet(fresh=false){
  const p=params.comet,c=cometOrbit(p.a,p.e,phase);
  const angle=Math.atan2(c.z,c.x),radial=V(...c.tail);
  const centre=V(140*p.e+c.x*140/p.a,0,c.z*140/p.a);
  const offset=fresh?V(-53,68,79).multiplyScalar(canvas.clientWidth<761?1.2:1):camera.position.clone().sub(controls.target);
  offset.applyAxisAngle(V(0,1,0),(fresh?0:previousBearing??angle)-angle);
  previousBearing=angle;
  centre.addScaledVector(radial,Math.min(16,offset.length()*.14));
  controls.target.copy(centre);
  camera.position.copy(centre).add(offset);
  camera.lookAt(centre);
  if(fresh)controls.update();
 }
 models.comet={orbitKey:'',anchors:[['nucleus',V(0,0,0)],['ion',V(0,0,0)],['orbit',V(-130,0,0)]],update(){
  const p=params.comet,c=cometOrbit(p.a,p.e,phase),scale=140/p.a;orbitRoot.position.x=140*p.e;const x=c.x*scale,z=c.z*scale;
  nucleusRoot.position.set(x,0,z);nucleus.rotation.set(phase*TAU*8,phase*TAU*5,0);nucleus.material.uniforms.sun.value.set(-c.tail[0],0,-c.tail[2]);
  sun.material.uniforms.time.value=phase*TAU;
  const activity=clamp(1/c.rAU**2,.015,1),length=38+56*Math.sqrt(activity);coma.material.opacity=.15+activity*.6;coma.scale.setScalar(18+activity*28);
  const anti=V(...c.tail),side=V(-anti.z,0,anti.x),ionArray=ion.geometry.attributes.position.array,dustArray=dust.geometry.attributes.position.array;for(let i=0;i<7600;i++){const [f,a,r]=tailSeed[i],t=(f+phase*2)%1,spread=Math.sqrt(t)*(1+5*r),bx=x+anti.x*t*length,bz=z+anti.z*t*length,ix=Math.cos(a)*spread*.52+Math.sin(14*t+phase*TAU*11)*t+1.5*t*Math.sin(4*a),dx=-t*t*length*.47+Math.cos(a)*spread*2.5,j=i*3;
   ages.array[i]=t;ionArray[j]=bx+side.x*ix;ionArray[j+1]=Math.sin(a)*spread*.55;ionArray[j+2]=bz+side.z*ix;dustArray[j]=bx+side.x*dx;dustArray[j+1]=Math.sin(a)*spread;dustArray[j+2]=bz+side.z*dx;}
  ages.needsUpdate=true;ion.geometry.attributes.position.needsUpdate=dust.geometry.attributes.position.needsUpdate=true;ion.material.opacity=.025+activity*.12;dust.material.opacity=.02+activity*.10;
  const orbitKey=p.a+'|'+p.e;if(models.comet.orbitKey!==orbitKey){const orbitPoints=[];for(let i=0;i<=256;i++){const q=cometOrbit(p.a,p.e,i/256);orbitPoints.push(V(q.x*scale,0,q.z*scale));}orbit.geometry.setFromPoints(orbitPoints);models.comet.orbitKey=orbitKey;}orbit.visible=!tracking||guides;sunDirection.visible=guides;sunDirection.geometry.setFromPoints([V(0,0,0),V(x,0,z).addScaledVector(anti,length)]);
  if(tracking&&active)trackComet();
  ion.material.size=tracking?1.91:2.6;dust.material.size=tracking?2.34:3.15;
  if(tracking){
   const exposure=canvas.clientWidth<761?.35:1;
   ion.material.opacity=exposure*(.31+activity*.24);dust.material.opacity=exposure*(.24+activity*.21);
   coma.material.opacity=.23+activity*.38;
  }
  models.comet.anchors[0][1].set(x+orbitRoot.position.x,0,z);models.comet.anchors[1][1].copy(models.comet.anchors[0][1]).addScaledVector(anti,length*.65);models.comet.anchors[2][1].set(-140+orbitRoot.position.x,0,0);
 }};
 const ui=document.createElement('div');ui.className='motion-ui';ui.hidden=true;
 ui.innerHTML=`<section class="motion-intro"><div class="eyebrow">ANIMATION LAB</div><h1>See the physics<br><em>in motion.</em></h1><p>Explore pulsars, black holes, Earth’s aurora, and comets with live calculations.</p><nav class="motion-menu" aria-label="Animation experiments">${LABS.map((l,i)=>`<button data-lab="${l.id}" aria-pressed="${l.id===id}"><i>${l.icon}</i><span>${l.name}<small>EXPERIMENT 0${i+1}</small></span><b>↗</b></button>`).join('')}</nav><button class="motion-home" data-home>← Return to the Solar System</button><button class="motion-home" data-cosmos>Explore the wider universe ↗</button></section>
 <div class="motion-caption"><span id="motion-tag"></span><strong id="motion-title"></strong><small>DRAG TO ORBIT · SCROLL TO ZOOM · CLICK LABELS</small></div><div class="motion-labels"></div>
 <div class="motion-stats" id="motion-stats" aria-label="Live experiment values"></div>
 <aside class="motion-desk" aria-label="Animation experiment controls and explanations"><div class="motion-desk-top">EXPERIMENT NOTEBOOK <span>LIVE MATH</span></div><p id="motion-lead"></p><div id="motion-controls"></div><label class="motion-guide-toggle"><input type="checkbox" id="motion-guides"> Geometry guides</label><div class="motion-tabs" role="tablist" aria-label="Animation explanation depth">${['guide','calculations','graphs'].map((d,i)=>`<button role="tab" id="motion-tab-${d}" aria-controls="motion-panel" data-depth="${d}" aria-selected="${i===0}" tabindex="${i===0?0:-1}">${['Discover','Calculations','Graphs'][i]}</button>`).join('')}</div><div id="motion-panel" role="tabpanel" aria-labelledby="motion-tab-guide"></div></aside>
 <div class="motion-clock"><button id="motion-play" aria-label="Play animation">▶</button><button id="motion-restart" aria-label="Restart animation">↺</button><div class="motion-time"><span id="motion-time-label">PHYSICAL FLIGHT TIME</span><strong id="motion-time-value"></strong></div><label class="motion-phase-label"><span class="sr-only">Animation progress</span><input id="motion-phase" type="range" min="0" max="1" step=".001" value="0" aria-label="Animation progress"><span id="motion-ticks"></span></label><label class="motion-speed">PLAYBACK<select id="motion-speed" aria-label="Animation playback speed"><option value=".5">0.5×</option><option value="1" selected>1×</option><option value="2">2×</option></select></label><small id="motion-clock-note"></small></div>`;
 document.getElementById('exploration-page').append(ui);
 const $=s=>ui.querySelector(s),labels=$('.motion-labels'),desk=$('.motion-desk');
 function data(){const p=params[id];return id==='pulsar'?pulsar(p.period,p.tilt,p.view,phase):id==='blackhole'?blackHole(10**p.mass,p.radius):id==='aurora'?electronGyro(p.energy,p.field,p.pitch):cometOrbit(p.a,p.e,phase);}
 function renderControls(){const p=params[id];$('#motion-controls').innerHTML=configs[id].map(([key,label,min,max,step,,unit])=>`<label class="motion-control">${label}<output id="motion-output-${key}">${fmt(p[key],key==='e'?2:key==='mass'?1:1)} ${unit}</output><input data-param="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${p[key]}" aria-label="${label}"></label>`).join('');}
 function liveCards(d){
  if(id==='pulsar')return card('Spin frequency',fmt(d.frequency),'Hz')+card('Beam signal',fmt(d.intensity,3),'relative')+card('Viewing separation',fmt(d.separationDeg,1),'°')+card('Light cylinder',fmt(d.lightCylinderKm,0),'km');
  if(id==='blackhole')return card('Horizon radius',fmt(d.horizonKm,d.horizonKm>1e5?0:1),'km')+card('Photon sphere',fmt(d.photonKm,d.photonKm>1e5?0:1),'km')+card('Static clock rate',fmt(d.clockRate,3),'τ / t')+card('Mass',fmt(10**params[id].mass,0),'M☉');
  if(id==='aurora')return card('Local gyroradius',fmt(d.radiusMetres),'m')+card('Gyrofrequency',fmt(d.frequencyHz/1e6,3),'MHz')+card('Electron speed',fmt(d.beta*100,1),'% c')+card('Lorentz factor',fmt(d.gamma,4));
  return card('Distance from Sun',fmt(d.rAU),'AU')+card('Orbital speed',fmt(d.speedKmS,1),'km/s')+card('Perihelion',fmt(d.perihelionAU),'AU')+card('Period',fmt(d.periodDays/365.25),'years');
 }
 function calculations(d){
  const p=params[id];let formula,rows,explain;
  if(id==='pulsar'){formula=LAB_EQUATIONS[id];rows=[['Period',fmt(p.period)+' s'],['Magnetic tilt α',fmt(p.tilt,0)+'°'],['Viewing angle ζ',fmt(p.view,0)+'°'],['Rotation phase φ',fmt(phase*360,1)+'°'],['Assumed Gaussian width σ','10°'],['Spin frequency',fmt(d.frequency,4)+' Hz'],['Light-cylinder radius',fmt(d.lightCylinderKm,1)+' km'],['Signal at current phase',fmt(d.intensity,5)]];explain='Signal units are arbitrary. Emission physics, beaming altitude, relativistic aberration, and interstellar propagation are omitted. A missing pulse here means the assumed beam missed your line of sight.';}
  if(id==='blackhole'){formula=LAB_EQUATIONS[id];rows=[['Mass',fmt(10**p.mass,1)+' M☉'],['Horizon',fmt(d.horizonKm,2)+' km'],['Photon sphere',fmt(d.photonKm,2)+' km'],['Nonrotating ISCO',fmt(d.iscoKm,2)+' km'],['Supported clock radius',fmt(p.radius,1)+' Rs'],['Clock rate',fmt(d.clockRate,5)],['Gravitational redshift',fmt(d.redshift,5)],['Rs / c',d.crossingSeconds<.01?fmt(d.crossingSeconds*1e6,2)+' μs':fmt(d.crossingSeconds,3)+' s']];explain='G = 6.67430 × 10⁻¹¹ SI; c = 299,792,458 m/s; M☉ = 1.98847 × 10³⁰ kg. This clock is supported at a fixed radius. These values do not include the velocity time dilation of an orbiting or infalling clock.';}
  if(id==='aurora'){formula=LAB_EQUATIONS[id];rows=[['Electron energy',fmt(p.energy,1)+' keV'],['Local magnetic field',fmt(p.field,0)+' μT'],['Pitch angle ψ',fmt(p.pitch,0)+'°'],['Relativistic γ',fmt(d.gamma,6)],['Speed',fmt(d.speedKmS,1)+' km/s'],['Gyroradius',fmt(d.radiusMetres,4)+' m'],['Gyrofrequency',fmt(d.frequencyHz/1e6,5)+' MHz']];explain='The calculation uses a uniform local magnetic field. The helix radius is shown at 4 scene units per metre, capped at 30 units; the Earth is on a separate display scale. Brightness is not predicted from energy.';}
  if(id==='comet'){formula=LAB_EQUATIONS[id];rows=[['Semimajor axis',fmt(p.a)+' AU'],['Eccentricity',fmt(p.e)],['Mean anomaly',fmt(phase*360,1)+'°'],['Current distance',fmt(d.rAU,4)+' AU'],['Current speed',fmt(d.speedKmS,3)+' km/s'],['Perihelion',fmt(d.perihelionAU,3)+' AU'],['Aphelion',fmt(d.aphelionAU,3)+' AU'],['Period',fmt(d.periodDays,2)+' days'],['Anti-solar unit vector',d.tail.map(x=>fmt(x,3)).join(', ')]];explain='Distance units convert with 1 AU = 149,597,870,700 m. A normalized phase is the fraction of orbital time, not the fraction of the ellipse’s perimeter. The rendered orbit uses a linear distance scale within this scene.';}
  return `<h2>Follow the numbers.</h2>${equation(formula,'motion-formula')}<table class="motion-audit"><tbody>${rows.map(([label,value])=>`<tr><th>${label}</th><td>${value}</td></tr>`).join('')}</tbody></table><p>${explain}</p>`;
 }
 function chart(){
  const p=params[id];let title,xlabel,ylabel,xmax=1,min=0,max=1,cursor=phase,fn,extra;
  if(id==='pulsar'){title='A full rotation';xlabel='Rotation phase (turns)';ylabel='Relative beam intensity';fn=x=>pulsar(p.period,p.tilt,p.view,x).intensity;max=1.05;extra='Two Gaussian pole beams of width 10°. Change tilt or your viewing angle to create or lose peaks.';}
  if(id==='blackhole'){title='Clock rate above the horizon';xlabel='Supported radius (Rs)';ylabel='Proper time / distant time';min=1.001;max=1;xmax=10;cursor=(p.radius-min)/(xmax-min);fn=x=>blackHole(10**p.mass,x).clockRate;extra='The clock-rate curve is independent of mass at fixed r/Rs. The vertical marker follows your selected radius.';}
  if(id==='aurora'){title='Energy changes the spiral';xlabel='Electron kinetic energy (keV)';ylabel='Gyroradius (metres)';xmax=20;min=1;max=Math.max(.1,electronGyro(20,p.field,p.pitch).radiusMetres*1.08);cursor=(p.energy-min)/(xmax-min);fn=x=>electronGyro(x,p.field,p.pitch).radiusMetres;extra='Field and pitch angle stay at your selected values. At zero pitch every point lies on the horizontal axis.';}
  if(id==='comet'){title='Distance over one orbit';xlabel='Fraction of orbital time';ylabel='Distance from Sun (AU)';fn=x=>cometOrbit(p.a,p.e,x).rAU;max=p.a*(1+p.e)*1.08;extra='The long, broad peak is time spent near aphelion. The rapid perihelion passage occurs at each end of the orbit.';}
  const w=320,h=230,L=47,R=14,T=28,B=47,X=x=>L+(x-min)/(xmax-min)*(w-L-R),Y=y=>h-B-y/max*(h-T-B);
  const pts=Array.from({length:241},(_,i)=>{const x=min+(xmax-min)*i/240;return `${X(x).toFixed(2)},${Y(fn(x)).toFixed(2)}`;}).join(' '),cx=min+cursor*(xmax-min),cy=fn(cx);
  return `<h2>${title}</h2><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}: ${ylabel} versus ${xlabel}"><title>${title}</title>${[0,.25,.5,.75,1].map(f=>`<path d="M${L},${Y(f*max)}H${w-R}" stroke="currentColor" opacity=".15"/><text x="${L-7}" y="${Y(f*max)+3}" text-anchor="end">${fmt(f*max,2)}</text><text x="${X(min+(xmax-min)*f)}" y="${h-B+18}" text-anchor="middle">${fmt(min+(xmax-min)*f,1)}</text>`).join('')}<polygon points="${L},${h-B} ${pts} ${w-R},${h-B}" fill="var(--cyan)" opacity=".06"/><polyline points="${pts}" fill="none" stroke="var(--cyan)" stroke-width="2.7" stroke-linejoin="round"/><path d="M${X(cx)},${T}V${h-B}" stroke="var(--gold)" stroke-dasharray="4 4"/><circle cx="${X(cx)}" cy="${Y(cy)}" r="4" fill="var(--gold)"/><text x="${L}" y="13">${ylabel}</text><text x="${w/2}" y="${h-8}" text-anchor="middle">${xlabel}</text></svg><div class="motion-graph-value">Current point: ${fmt(cx,3)} → ${fmt(cy,4)}</div><p>${extra}</p>`;
 }
 function renderPanel(){const lab=LAB_MAP[id],f=lab.features.find(f=>f.id===feature)||lab.features[0];
  $('#motion-panel').setAttribute('aria-labelledby','motion-tab-'+depth);
  $('#motion-panel').innerHTML=(depth==='guide'?`<div class="motion-feature-list" aria-label="Features to explain">${lab.features.map(q=>`<button data-feature="${q.id}" aria-pressed="${q.id===feature}">${q.title} ↗</button>`).join('')}</div><div class="motion-kicker">CLICK A LABEL TO GO DEEPER</div><h2>${f.title}</h2><p class="motion-emphasis">${f.lead}</p><p>${f.body}</p>${equation(LAB_FEATURE_EQUATIONS[id][f.id],'motion-formula')}<details open><summary>Try this experiment</summary><p>${f.try}</p></details>`:depth==='calculations'?calculations(data()):chart())+`<details class="motion-limits"><summary>What is calculated, and what is illustrated?</summary><p>${lab.limits}</p></details><a class="motion-source" href="${lab.source[1]}" target="_blank" rel="noopener">${lab.source[0]} ↗</a>`;
 }
 function renderTime(){const d=data();let value,note,ticks,label;
  if(id==='pulsar'){value=fmt(phase*params.pulsar.period,3)+' s';label='TIME WITHIN ONE TURN';note='One displayed cycle = one physical rotation. Animation slowed for inspection.';ticks='<i>0 turns</i><i>½</i><i>1 turn</i>';}
  if(id==='blackhole'){value=fmt(phase*60*d.clockRate)+' s';label='SUPPORTED CLOCK · 60 S REFERENCE';note='Clock readout uses a 0–60 s distant reference interval. Disk motion is illustrative.';ticks='<i>Distant clock · 0 s</i><i>30 s</i><i>60 s</i>';}
  if(id==='aurora'){value=fmt(phase*360,0)+'°';label='DISPLAY ANIMATION PHASE';note='Field motion is schematic. The enlarged helix is slowed; its real frequency is shown above.';ticks='<i>0°</i><i>180°</i><i>360°</i>';}
  if(id==='comet'){value=fmt(phase*d.periodDays,1)+' days';label='TIME SINCE PERIHELION';note='Kepler’s equation controls orbital speed. Coma and tail animation is illustrative.';ticks='<i>Perihelion</i><i>Aphelion</i><i>Perihelion</i>';}
  $('#motion-time-label').textContent=label;$('#motion-time-value').textContent=value;$('#motion-clock-note').textContent=note;$('#motion-ticks').innerHTML=ticks;$('#motion-phase').value=phase;
 }
 function updateUI(full=false){$('#motion-stats').innerHTML=liveCards(data());renderTime();if(full||depth!=='guide'){
  // Keep open model-limit explanations open while live numbers update.
  const open=$('.motion-limits')?.open;renderPanel();if(open&&$('.motion-limits'))$('.motion-limits').open=true;
 }}
 function setRunning(value){running=value;$('#motion-play').textContent=running?'Ⅱ':'▶';$('#motion-play').setAttribute('aria-label',running?'Pause animation':'Play animation');}
 function showReading(){if(canvas.clientWidth<761)$('#motion-panel').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});else desk.scrollTop=Math.max(0,$('.motion-tabs').offsetTop-18);}
 function focusFeature(key){ui.dispatchEvent(new Event('details'));if(!LAB_MAP[id].features.some(f=>f.id===key))return;feature=key;models[id].update();depth='guide';syncTabs();renderPanel();showReading();labels.querySelectorAll('[data-feature]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.feature===feature));}
 function syncTabs(){ui.querySelectorAll('[data-depth]').forEach(b=>{const selected=b.dataset.depth===depth;b.setAttribute('aria-selected',selected);b.tabIndex=selected?0:-1;});}
 function reset(){
  ui.dataset.tracking=String(tracking);
  if(id==='comet'&&tracking){controls.minDistance=21;controls.maxDistance=490;trackComet(true);return;}
  const preset=id==='pulsar'?V(160,150,640):id==='aurora'?V(83,235,250):id==='comet'?V(-68,322,-570):V(0,92,555);if(id==='pulsar')preset.multiplyScalar(1.16);
 controls.minDistance=id==='blackhole'?215:140;controls.maxDistance=1800;flyTo(preset,V(0,0,0),true);}
 function select(key){if(!LAB_MAP[key])throw new Error('Unknown animation experiment');id=key;tracking=true;previousBearing=null;feature=LAB_MAP[id].features[0].id;phase=0;depth='guide';setRunning(false);Object.entries(roots).forEach(([k,r])=>r.visible=k===id);ui.querySelectorAll('[data-lab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lab===id));$('#motion-tag').textContent=LAB_MAP[id].tag;$('#motion-title').textContent=LAB_MAP[id].title;$('#motion-lead').textContent=LAB_MAP[id].lead;
  labels.innerHTML=models[id].anchors.map(([key])=>`<button class="motion-object-label" data-feature="${key}" aria-label="Explain ${LAB_MAP[id].features.find(f=>f.id===key).title}" aria-pressed="${key===feature}"><i></i>${LAB_MAP[id].features.find(f=>f.id===key).title}<b>+</b></button>`).join('');renderControls();renderPresets();syncTabs();models[id].update();updateUI(true);desk.scrollTop=0;if(active){reset();setRunning(!reducedMotion.matches);}}
 function renderPresets(){let host=ui.querySelector('#motion-presets');if(!host){host=document.createElement('div');host.id='motion-presets';host.className='experiment-box';$('#motion-controls').after(host);}host.innerHTML=`<div class="experiment-kicker">TRY TWO CONTROLLED CASES</div><div class="experiment-actions">${EXPERIMENT_PRESETS[id].map(([name],i)=>`<button data-preset="${i}">${name}</button>`).join('')}<button data-preset="reset">Defaults</button></div><div id="motion-preset-reading" aria-live="polite"><p>Choose a case, then play or scrub the animation. The calculations and graphs follow the same parameters.</p></div>`;}
 function configure(input){const next=input.experiment||id;if(!LAB_MAP[next])throw new Error('Unknown animation experiment');if(input.parameters){if(typeof input.parameters!=='object'||Array.isArray(input.parameters))throw new TypeError('Parameters must be an object');for(const [key,value]of Object.entries(input.parameters)){const c=configs[next].find(f=>f[0]===key);if(!c||!Number.isFinite(value)||value<c[2]||value>c[3])throw new RangeError('Invalid experiment parameter: '+key);}}if(next!==id)select(next);if(input.parameters){Object.assign(params[id],input.parameters);renderControls();}if(input.phase!==undefined)phase=clamp(input.phase,0,1);if(input.playing!==undefined)setRunning(input.playing);if(input.depth){depth=input.depth;syncTabs();}models[id].update();updateUI(true);return read();}
 function read(){return {experiment:id,phase,playing:running,playbackSpeed:speed,feature,depth,parameters:{...params[id]},calculated:data(),modelLimits:LAB_MAP[id].limits};}
 ui.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.preset!==undefined){const key=b.dataset.preset;phase=0;setRunning(false);if(key==='reset'){params[id]=Object.fromEntries(configs[id].map(f=>[f[0],f[5]]));$('#motion-preset-reading').innerHTML='<p>Default parameters restored.</p>';}else{const preset=EXPERIMENT_PRESETS[id][+key];Object.assign(params[id],preset[1]);$('#motion-preset-reading').innerHTML='<p>'+preset[2]+'</p>';}renderControls();models[id].update();updateUI(true);return;}if(b.dataset.lab)select(b.dataset.lab);else if(b.dataset.feature)focusFeature(b.dataset.feature);else if(b.dataset.depth){depth=b.dataset.depth;syncTabs();renderPanel();showReading();}else if(b.hasAttribute('data-home'))goToScene('solar');else if(b.hasAttribute('data-cosmos'))goToScene('universe');else if(b.id==='motion-play'){if(phase>=1)phase=0;setRunning(!running);}else if(b.id==='motion-restart'){phase=0;setRunning(true);models[id].update();updateUI();}});
 ui.addEventListener('input',e=>{const key=e.target.dataset.param;if(key){params[id][key]=+e.target.value;const c=configs[id].find(f=>f[0]===key);$('#motion-output-'+key).textContent=fmt(params[id][key],key==='e'?2:1)+' '+c[6];models[id].update();updateUI();}if(e.target.id==='motion-phase'){phase=+e.target.value;setRunning(false);models[id].update();updateUI();}});
 $('#motion-speed').onchange=e=>speed=+e.target.value;$('#motion-guides').onchange=e=>{guides=e.target.checked;models[id].update();};
 $('.motion-tabs').onkeydown=e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const all=['guide','calculations','graphs'],n=all.indexOf(depth);depth=e.key==='Home'?all[0]:e.key==='End'?all[2]:all[(n+(e.key==='ArrowRight'?1:2))%3];syncTabs();renderPanel();$('#motion-tab-'+depth).focus();};
 const raycaster=new THREE.Raycaster();raycaster.params.Line.threshold=5;let down=null;
 canvas.addEventListener('pointerdown',e=>{if(active)down=[e.clientX,e.clientY];});canvas.addEventListener('pointerup',e=>{if(!active||!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return;const r=canvas.getBoundingClientRect();raycaster.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),camera);const target=raycaster.intersectObjects(pickTargets.filter(o=>{let node=o;while(node){if(!node.visible)return false;node=node.parent;}return true;}),false)[0];if(target)focusFeature(target.object.userData.labFeature);down=null;});
 function projectLabels(){
  const r=canvas.getBoundingClientRect(),mobile=r.width<761,occupied=[];
  const statRect=$('#motion-stats').getBoundingClientRect();
  const lowerEdge=mobile?r.height*.41:r.height-180;
  for(const [key,p]of models[id].anchors){
   const b=labels.querySelector(`[data-feature="${key}"]`),q=p.clone().project(camera),x=(q.x*.5+.5)*r.width,y=(-q.y*.5+.5)*r.height;
   const offset={horizon:50,disk:-42,clock:-32,beam:-15,observer:35,path:0,detector:18,star:35,earth:40,curtain:-20,particle:-35,nucleus:-35,ion:20,orbit:25}[key]||0;
   const show=q.z<1&&x>(mobile?0:r.width*.35)&&x<r.width-15&&y>28&&y<lowerEdge;
   b.hidden=!show;if(!show)continue;
   const w=b.offsetWidth,h=b.offsetHeight,left=clamp(x+12,mobile?10:r.width*.39,r.width-20-w),base=clamp(y+offset,120,Math.max(120,lowerEdge-h));
   const top=[base,base-36,base+36,base-72,base+72].find(candidate=>candidate>=110&&candidate+h<=lowerEdge&&!occupied.some(box=>left<box.right+8&&left+w>box.left-8&&candidate<box.bottom+8&&candidate+h>box.top-8));
   if(top===undefined){b.hidden=true;continue;}
   b.style.left=left+'px';b.style.top=top+'px';occupied.push({left,top,right:left+w,bottom:top+h});
  }
 }
 function theme(){const light=document.documentElement.dataset.theme==='light';group.traverse(o=>{const m=o.material;if(!m)return;let original=themeOriginals.get(m);if(!original){original={color:m.color?.clone(),blending:m.blending,opacity:m.opacity};themeOriginals.set(m,original);}if(original.blending===THREE.AdditiveBlending){m.blending=light?THREE.NormalBlending:original.blending;if(original.color)m.color.copy(original.color).multiplyScalar(light?.38:1);m.needsUpdate=true;}if(m.isLineBasicMaterial)m.opacity=light?Math.min(1,original.opacity*1.5):original.opacity;});diskShader.uniforms.light.value=curtainShader.uniforms.light.value=light?1:0;}
 document.addEventListener('themechange',theme);theme();select('pulsar');
 return {updateGuides(){models[id].update();},switchCamera(){
   if(id==='comet'){tracking=!tracking;reset();models.comet.update();}
  },setActive(value){active=value;ui.hidden=!value;if(!value)setRunning(false);else{reset();models[id].update();updateUI(true);if(phase===0)setRunning(!reducedMotion.matches);}},select,configure,read,reset,pause:()=>setRunning(false),update(dt){if(!active)return;const changed=running;if(running){phase=Math.min(1,phase+dt*.06*speed);if(phase>=1){if(id==='blackhole')setRunning(false);else phase=0;}models[id].update();}projectLabels();lastUI+=dt;if(changed&&(lastUI>.1||!running)){lastUI=0;updateUI();}}};
}
