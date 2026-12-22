// One 3D model for each lesson. Every builder returns {update, camera, labels}.
// Sizes are chosen for reading; the numbers beside them come from learn-math.js.
import * as THREE from 'three';
import {V,glowMap,points,path,galaxy,randomSequence} from './cosmic-scene.js';
import {planetMap} from './planetarium.js';
import {stellarMaterial,interiorFace,noiseGLSL} from './visual-detail.js';
import {outflow} from './lab-effects.js';
import {WORLDS} from './astronomy-data.js';
import {solveKepler} from './astronomy-math.js';
import {TILT,YEAR,SYNODIC,circularOrbit,starColour,redshift,hubbleSI,HUBBLE,LIGHT_YEAR,PARSEC} from './learn-math.js';

const TAU=Math.PI*2,RAD=Math.PI/180;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const smooth=THREE.MathUtils.smoothstep,mix=THREE.MathUtils.lerp;
const circle=(r,y=0,n=192)=>Array.from({length:n+1},(_,i)=>V(r*Math.cos(i/n*TAU),y,r*Math.sin(i/n*TAU)));
const ball=new THREE.SphereGeometry(1,96,64);
let glow;
function sprite(parent,color,size,opacity=.5,at=V()){
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glow,color,transparent:true,opacity,depthWrite:false,blending:THREE.AdditiveBlending}));
 s.scale.setScalar(size);s.position.copy(at);parent.add(s);return s;
}
function mesh(parent,geometry,material,radius=1){const m=new THREE.Mesh(geometry,material);m.scale.setScalar(radius);parent.add(m);return m;}
// Sunlight from a chosen direction, with a readable night side.
function litGlobe(parent,id,radius){
 const uniforms={map:{value:planetMap(id)},sun:{value:V(1,0,0)},night:{value:.11}};
 const m=mesh(parent,ball,new THREE.ShaderMaterial({uniforms,
  vertexShader:'varying vec2 uv0;varying vec3 n;void main(){uv0=uv;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform sampler2D map;uniform vec3 sun;uniform float night;varying vec2 uv0;varying vec3 n;
  void main(){float d=dot(normalize(n),sun);vec3 c=texture2D(map,uv0).rgb;
  gl_FragColor=vec4(c*(night+1.25*smoothstep(-.03,.12,d)*pow(max(d,0.),.6)),1.);
  #include <colorspace_fragment>
  }`}),radius);
 m.sunlight=uniforms;return m;
}
function sun(parent,radius){
 const m=mesh(parent,ball,stellarMaterial(),radius);
 sprite(m,0xffb45c,7,.5);return m;
}
function arrow(parent,color){
 const a=new THREE.ArrowHelper(V(0,1,0),V(),20,color,6,4);
 a.set=(from,dir,length)=>{a.position.copy(from);a.setDirection(dir.clone().normalize());a.setLength(length,Math.min(7,length*.4),Math.min(4,length*.25));};
 parent.add(a);return a;
}

function seasons(root){
 const R=128,star=sun(root,15),orbit=path(circle(R),0x91b6da,.45);root.add(orbit);
 // Quarter markers keep the axis direction visible through the whole year.
 const pole=V(Math.sin(TILT*RAD),Math.cos(TILT*RAD),0);
 const place=day=>{const a=day/YEAR*TAU+Math.PI/2;return V(R*Math.cos(a),0,-R*Math.sin(a));};
 for(let i=0;i<4;i++){
  const at=place(i*YEAR/4),axis=path([at.clone().addScaledVector(pole,-15),at.clone().addScaledVector(pole,15)],0xf4cc96,.5);
  root.add(axis);const dot=mesh(root,ball,new THREE.MeshBasicMaterial({color:0x7e9dbb}),2);dot.position.copy(at);
 }
 const tilted=new THREE.Group();tilted.rotation.z=-TILT*RAD;root.add(tilted);
 const earth=litGlobe(tilted,'earth',30);
 const axis=path([V(0,-46,0),V(0,46,0)],0xf4cc96,.95);tilted.add(axis);
 const ring=path(circle(1),0xffdf9f,1);tilted.add(ring);
 const equator=path(circle(30.4),0x9ad6ff,.35);tilted.add(equator);
 const beam=path([V(),V()],0xffd394,.55);root.add(beam);
 const top=V();
 return {camera:V(150,215,390),labels:[['Sun',()=>V(0,-24,0)],['Axis',()=>top],['21 June',()=>place(YEAR/4).add(V(0,-24,0))],['21 December',()=>place(YEAR*3/4).add(V(0,-24,0))]],
  update(p,t){
   const at=place(p.day);tilted.position.copy(at);
   const toSun=at.clone().negate().normalize();earth.sunlight.sun.value.copy(toSun);earth.rotation.y=t*.9;
   const lat=p.latitude*RAD;ring.scale.setScalar(30.5*Math.cos(lat));ring.position.y=30.5*Math.sin(lat);
   beam.geometry.setFromPoints([toSun.clone().multiplyScalar(-17),at.clone().addScaledVector(toSun,31)]);
   top.copy(at).addScaledVector(pole,50);star.material.uniforms.time.value=t;
  }};
}

function moon(root){
 const R=112,earth=litGlobe(root,'earth',27),m=litGlobe(root,'moon',13);earth.rotation.z=-TILT*RAD;
 root.add(path(circle(R),0x9fb8d0,.5));m.sunlight.night.value=.07;
 for(let i=-3;i<=3;i++){const z=i*34;const ray=path([V(184,0,z),V(152,0,z)],0xffcf87,.75);root.add(ray);
  const head=mesh(root,new THREE.ConeGeometry(3,9,20),new THREE.MeshBasicMaterial({color:0xffcf87}));head.position.set(148,0,z);head.rotation.z=Math.PI/2;}
 const sight=path([V(),V()],0xaad8ff,.65);root.add(sight);
 const at=V();
 return {camera:V(0,330,265),labels:[['Earth',()=>V(0,-34,8)],['Moon',()=>at.clone().add(V(0,20,0))],['Sunlight',()=>V(166,14,-116)]],
  update(p,t){
   const a=p.day/SYNODIC*TAU;at.set(R*Math.cos(a),0,-R*Math.sin(a));m.position.copy(at);
   m.rotation.y=a+Math.PI; // the same face always points at the Earth
   earth.rotation.y=t*.7;
   const dir=at.clone().normalize();sight.geometry.setFromPoints([dir.clone().multiplyScalar(29),dir.clone().multiplyScalar(R-14)]);
  }};
}

function orbits(root){
 const UNIT=29,star=sun(root,7);
 for(const [id,a] of [['mercury',.387],['venus',.723],['earth',1],['mars',1.524],['jupiter',5.203]])root.add(path(circle(a*UNIT),id==='earth'?0x86cfff:0x93a6ba,id==='earth'?.34:.2));
 const orbit=path(circle(1),0xffd08c,.95);root.add(orbit);
 const planet=litGlobe(root,'earth',7);
 const velocity=arrow(root,0x86e6df),gravity=arrow(root,0xffa77d);
 let phase=0,last=0,key='';const at=V(),tip=V(),pull=V();
 return {camera:V(35,330,255),labels:[['Sun',()=>V(0,-13,0)],['velocity',()=>tip],['pull of gravity',()=>pull],['Earth’s orbit',()=>V(UNIT*.75,0,UNIT*.75)],['Jupiter’s orbit',()=>V(-5.2*UNIT*.7,0,-5.2*UNIT*.7)]],
  read:()=>({r:at.length()/UNIT}),
  update(p,t){
   const T=circularOrbit(p.radius).periodDays;
   phase=(phase+(t-last)*365.25/T/7)%1;last=t;
   const e=p.e,point=E=>V(p.radius*(Math.cos(E)-e)*UNIT,0,-p.radius*Math.sqrt(1-e*e)*Math.sin(E)*UNIT);
   const now=p.radius+'|'+e;if(now!==key){orbit.geometry.setFromPoints(Array.from({length:257},(_,i)=>point(i/256*TAU)));key=now;}
   const E=solveKepler(phase*TAU,e);at.copy(point(E));planet.position.copy(at);planet.rotation.y=t;
   const inward=at.clone().negate().normalize();planet.sunlight.sun.value.copy(inward);
   const heading=point(E+.002).sub(point(E-.002)).normalize(),r=at.length()/UNIT;
   const speed=Math.sqrt(2/r-1/p.radius); // 1 is the Earth's speed
   const start=at.clone().addScaledVector(heading,8);
   velocity.set(start,heading,clamp(speed*30,8,75));tip.copy(start).addScaledVector(heading,clamp(speed*30,8,75)+7);
   const g=clamp(17/Math.sqrt(r),7,Math.max(7,at.length()-18));gravity.set(at.clone().addScaledVector(inward,8),inward,g);pull.copy(at).addScaledVector(inward,8+g/2).add(V(0,0,12));
   star.material.uniforms.time.value=t;
  }};
}

function planets(root){
 const worlds=WORLDS.slice(1,9),scale=41/69911,gap=11;
 let x=0;const items=worlds.map(b=>{
  const r=Math.max(1.4,b.radius*scale),extra=b.id==='saturn'?r*1.05:0;
  x+=r+extra;const holder=new THREE.Group();holder.position.x=x;x+=r+extra+gap;
  holder.rotation.z=-b.tilt*RAD;root.add(holder);
  const globe=litGlobe(holder,b.id,r);globe.sunlight.sun.value.set(-.7,.35,.85).normalize();globe.sunlight.night.value=.1;
  if(extra){
   for(const [from,to,opacity] of [[1.24,1.52,.22],[1.53,1.95,.72],[2.03,2.27,.5]]){
    const ring=mesh(holder,new THREE.RingGeometry(r*from,r*to,128),new THREE.MeshBasicMaterial({color:0xd8c39a,transparent:true,opacity,side:THREE.DoubleSide,depthWrite:false}));
    ring.rotation.x=-Math.PI/2;
   }
   holder.rotation.x=.32;
  }
  return {b,holder,globe,r};
 });
 for(const i of items)i.holder.position.x-=(x-gap)/2;
 const mark=path(circle(1),0xffd08c,1);mark.rotation.x=Math.PI/2;root.add(mark);
 return {camera:V(0,40,520),labels:items.map((i,n)=>[i.b.name,()=>V(i.holder.position.x,n%2?-(i.r+14):i.r+12,0),i.b.id]),
  update(p,t){
   for(const i of items){i.globe.rotation.y=t*.25;}
   const chosen=items.find(i=>i.b.id===p.planet);mark.position.copy(chosen.holder.position);mark.scale.setScalar(chosen.r+5);
  }};
}

function cutSun(root){
 const layers=[[.25,0xfff2c4],[.7,0xffa73f],[1,0xff7428]],R=92,body=new THREE.Group();root.add(body);
 const surface=mesh(body,new THREE.SphereGeometry(R,96,64,Math.PI/2,Math.PI*1.5),stellarMaterial());surface.material.side=THREE.DoubleSide;
 layers.forEach(([edge,color],i)=>{
  const inner=i?layers[i-1][0]*R:0;
  for(let side=0;side<2;side++){
   const face=mesh(body,new THREE.RingGeometry(inner,edge*R,96,4,side?-Math.PI/2:Math.PI/2,Math.PI),interiorFace(color,inner,edge*R));
   if(side)face.rotation.y=-Math.PI/2;
  }
 });
 const core=mesh(body,ball,new THREE.MeshBasicMaterial({color:0xfff3cf}),R*.2),shine=sprite(body,0xffd98a,150,.55);
 shine.material.depthTest=false;
 sprite(body,0xff8a3a,430,.26);
 body.rotation.y=.42;
 const ins=[],outs=[],inLabel=V(),outLabel=V();
 for(let i=0;i<8;i++){const a=(i+.5)/8*TAU,d=V(Math.cos(a),Math.sin(a),0);ins.push([arrow(root,0x79c8ff),d]);outs.push([arrow(root,0xffe28e),d]);}
 let size=1,last=0;
 return {camera:V(-95,70,480),labels:[['Core: fusion',()=>V(0,34,20)],['gravity',()=>inLabel],['pressure',()=>outLabel]],
  update(p,t){
   const target=1+(p.power-1)*.5,dt=Math.min(.1,Math.max(0,t-last));last=t;size+=(target-size)*(dt?Math.min(1,dt*2.5):1);
   body.scale.setScalar(size);surface.material.uniforms.time.value=t;
   core.scale.setScalar(R*.2*(1+.03*Math.sin(t*5)));shine.material.opacity=.3+.35*p.power;
   const edge=R*size+4;
   inLabel.copy(ins[3][1]).applyAxisAngle(V(0,0,1),.16).multiplyScalar(edge+52);outLabel.copy(outs[0][1]).applyAxisAngle(V(0,0,1),-.16).multiplyScalar(edge+32*p.power+18);
   for(const [a,d] of ins){a.set(d.clone().applyAxisAngle(V(0,0,1),.16).multiplyScalar(edge+36),d.clone().applyAxisAngle(V(0,0,1),.16).negate(),32);}
   for(const [a,d] of outs)a.set(d.clone().applyAxisAngle(V(0,0,1),-.16).multiplyScalar(edge),d.clone().applyAxisAngle(V(0,0,1),-.16),32*p.power);
  }};
}

// Stage tables: [position, radius, colour temperature, cloud radius, cloud opacity]
const PATHS={
 sun:[[0,2,2600,150,.8],[.13,13,3000,70,.75],[.22,24,5800,40,0],[.55,24,5900,40,0],[.68,78,3300,80,0],[.77,82,3100,84,.12],[.86,5,24000,125,.8],[1,5,12000,200,.12]],
 massive:[[0,2,2600,150,.8],[.13,18,4000,80,.75],[.22,38,20000,55,0],[.55,40,19000,55,0],[.68,104,3500,100,0],[.77,110,3300,105,0],[.80,3,30000,70,1],[1,3,30000,185,.75]],
};
PATHS.heaviest=PATHS.massive;
export const STAGES={
 sun:[[0,'Cloud of gas and dust'],[.1,'Protostar'],[.2,'Stable star'],[.61,'Red giant'],[.79,'Planetary nebula'],[.94,'White dwarf']],
 massive:[[0,'Cloud of gas and dust'],[.1,'Protostar'],[.2,'Stable star'],[.61,'Red supergiant'],[.785,'Supernova'],[.88,'Neutron star and nebula']],
 heaviest:[[0,'Cloud of gas and dust'],[.1,'Protostar'],[.2,'Stable star'],[.61,'Red supergiant'],[.785,'Supernova'],[.88,'Black hole and nebula']],
};
export const stageAt=(mass,x)=>STAGES[mass].findLast(s=>x>=s[0]);
function stars(root){
 const star=mesh(root,ball,stellarMaterial(),20),halo=sprite(root,0xffffff,80,.5);
 const N=5200,rand=randomSequence(4711),seeds=[],pos=[],col=[];
 for(let i=0;i<N;i++){
  const z=rand()*2-1,a=rand()*TAU,s=Math.sqrt(1-z*z),lump=.72+.28*Math.sin(a*5+z*7)*Math.sin(z*9-a*2);
  seeds.push([s*Math.cos(a),z,s*Math.sin(a),lump,rand()]);pos.push(0,0,0);
  const k=rand();col.push(...(k<.45?[1,.25,.24]:k<.8?[.25,.5,1]:[.25,1,.7]));
 }
 const cloud=points(pos,col,8,glow,.5);cloud.frustumCulled=false;root.add(cloud);
 const flash=sprite(root,0xcfe6ff,10,0);
 const hole=mesh(root,ball,new THREE.MeshBasicMaterial({color:0x000000}),11),disc=new THREE.Group();root.add(disc);
 for(let i=0;i<9;i++){const r=path(circle(16+i*2.6),i<4?0xffe3b0:0xff9a52,.85-.07*i);disc.add(r);}disc.rotation.x=.3;
 const jets=new THREE.Group();root.add(jets);
 const beam=outflow(0);
 for(const s of [-1,1]){const c=mesh(jets,new THREE.CylinderGeometry(1,17,120,64,1,true),beam);c.position.y=s*63;if(s>0)c.rotation.z=Math.PI;}
 // Broad soft patches give the cloud its body between the points.
 const haze=[0xff5f6d,0x4f8dff,0x57e0c0,0xb06bff].flatMap((c,n)=>Array.from({length:6},(_,k)=>{const [x,y,z]=seeds[n*6+k],s=sprite(root,c,10,.1);s.userData.at=V(x,y,z);return s;}));
 let R=20;
 return {camera:V(0,60,470),labels:[],
  update(p,t){
   const table=PATHS[p.mass],i=Math.max(0,Math.min(table.length-2,table.findLastIndex(k=>p.stage>=k[0])));
   const a=table[i],b=table[i+1],f=smooth(p.stage,a[0],b[0]),at=n=>mix(a[n],b[n],f);
   const late=p.stage>=.80,black=p.mass==='heaviest'&&late,neutron=p.mass==='massive'&&late;
   R=at(1);star.visible=!black;star.scale.setScalar(R*(1+(p.stage>.6&&p.stage<.78?.025*Math.sin(t*1.4):0)));
   const rgb=starColour(at(2));tintStar(star.material.uniforms.color,at(2),.6);star.material.uniforms.time.value=t;
   halo.visible=!black;halo.material.color.setRGB(...rgb);halo.scale.setScalar(R*5+12);halo.material.opacity=p.stage<.08?.25:.5;
   hole.visible=disc.visible=black;disc.rotation.z=.2;disc.children.forEach((r,n)=>r.rotation.y=t*(1.5-.1*n));
   jets.visible=neutron;jets.rotation.set(0,t*3,.42,'YXZ');
   const size=at(3),young=p.stage<.2,array=cloud.geometry.attributes.position.array;
   cloud.material.opacity=Math.min(1,at(4)*1.05);
   for(const h of haze){h.visible=at(4)>.01;h.position.copy(h.userData.at).multiplyScalar(size*(young?.45:.78));h.scale.setScalar(size*1.15);h.material.opacity=at(4)*(black||neutron?.2:.16);}
   beam.uniforms.time.value=t;cloud.visible=at(4)>.01;
   if(cloud.visible)for(let n=0;n<N;n++){
    const [x,y,z,lump,k]=seeds[n],spin=young?t*.12:t*.02,shell=young?Math.cbrt(k):.72+.28*k,r=size*shell*lump,flat=young?.75:1;
    array[n*3]=r*(x*Math.cos(spin)-z*Math.sin(spin));array[n*3+1]=r*y*flat;array[n*3+2]=r*(x*Math.sin(spin)+z*Math.cos(spin));
   }
   cloud.geometry.attributes.position.needsUpdate=true;
   const burst=p.mass==='sun'?0:Math.exp(-(((p.stage-.80)/.022)**2));flash.material.opacity=.45*burst;cloud.material.opacity*=1-.72*burst;flash.scale.setScalar(20+420*burst);
  }};
}

function milkyWay(root){
 const R=165,g=galaxy(R,glow,91,20000);root.add(g);
 const home=V(R*.52,3,0); // 26,000 light-years from the centre of a 50,000 light-year disc
 const dot=mesh(root,ball,new THREE.MeshBasicMaterial({color:0xffe1a3}),2.6);dot.position.copy(home);sprite(root,0xffd28a,24,.8,home);
 const front=path(circle(1),0xffdf9f,.95);front.position.copy(home);root.add(front);
 const shell=mesh(root,ball,new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,
  vertexShader:'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);v=p.xyz;n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*p;}',
  fragmentShader:'varying vec3 n,v;void main(){float r=1.-abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(1.,.82,.5,.3*pow(r,3.));}'}));shell.position.copy(home);
 return {camera:V(0,300,300),labels:[['Sun',()=>home.clone().add(V(0,10,0))],['Centre',()=>V(0,12,0)]],
  update(p){const r=Math.max(.01,p.years/50000*R);front.scale.setScalar(r);shell.scale.setScalar(r);}};
}

function universe(root){
 const rand=randomSequence(8123),items=[],N=150;
 for(let i=0;i<N;i++){
  const z=rand()*2-1,a=rand()*TAU,s=Math.sqrt(1-z*z),d=22+88*Math.cbrt(rand());
  const at=V(d*s*Math.cos(a),d*z,d*s*Math.sin(a)),q=sprite(root,0xffffff,5+rand()*5,.9);
  const disc=sprite(root,0xffffff,3,1);items.push({at,q,disc,d,size:7+rand()*6});
 }
 const home=sprite(root,0xa9d4ff,20,1);sprite(root,0xffffff,8,1);
 const dir=V(.86,.36,.38).normalize(),marked=sprite(root,0xffffff,17,1),line=path([V(),V()],0xffd08c,.7),ring=path(circle(1),0xffd08c,1);root.add(line,ring);
 const wave=path(Array.from({length:200},()=>V()),0xffffff,.9);root.add(wave);
 const tint=z=>new THREE.Color().lerpColors(new THREE.Color(0xbcdcff),new THREE.Color(0xff4b2e),clamp(z,0,1));
 let far=V();
 return {camera:V(-60,90,430),labels:[['Milky Way',()=>V(0,-12,0)],['marked galaxy',()=>far.clone().add(V(0,15,0))]],
  update(p,t,camera){
   const scale=p.scale||1,H=p.h0?hubbleSI(p.h0):HUBBLE;
   const metres=p.mpc?p.mpc*PARSEC*1e6:p.distance*1e6*LIGHT_YEAR,share=p.mpc?p.mpc/900:p.distance/3000;
   for(const i of items){const c=tint(i.d/115);for(const s of [i.q,i.disc]){s.position.copy(i.at).multiplyScalar(scale);s.material.color.copy(c);}i.q.scale.setScalar(i.size);}
   const r=(26+92*share)*scale;far.copy(dir).multiplyScalar(r);marked.position.copy(far);
   const z=redshift(metres,H).z;marked.material.color.copy(tint(z*4.5));
   ring.position.copy(far);ring.scale.setScalar(12);if(camera)ring.quaternion.copy(camera.quaternion).multiply(new THREE.Quaternion().setFromAxisAngle(V(1,0,0),Math.PI/2));
   const side=V(0,1,0).cross(dir).normalize(),up=dir.clone().cross(side),pts=[];
   for(let i=0;i<200;i++){const f=i/199,s=f*(r-20)+8,l=6.5*(1+z*3)*scale;pts.push(dir.clone().multiplyScalar(s).addScaledVector(up,3*Math.sin((s+t*16)/l*TAU)*Math.sin(f*Math.PI)));}
   wave.geometry.setFromPoints(pts);wave.material.color.copy(tint(z*4.5));line.geometry.setFromPoints([V(),far]);
  }};
}

function candles(root){
 const UNIT=78,off=V(-150,0,0),star=mesh(root,ball,stellarMaterial(0xffd27a),13);star.position.copy(off);const halo=sprite(root,0xffcf82,90,.6,off);
 const half=.27,squares=[];
 const frame=d=>{const g=new THREE.Group();const n=d,w=half*UNIT*d;
  const sheet=mesh(g,new THREE.PlaneGeometry(w*2,w*2),new THREE.MeshBasicMaterial({color:0xffd38c,transparent:true,opacity:.5/d,side:THREE.DoubleSide,depthWrite:false}));sheet.rotation.y=Math.PI/2;
  for(let i=0;i<=n;i++){const c=-w+2*w*i/n;for(const pts of [[V(0,c,-w),V(0,c,w)],[V(0,-w,c),V(0,w,c)]])g.add(path(pts,0xffe0a8,.9));}
  g.position.set(off.x+d*UNIT,0,0);root.add(g);return g;};
 for(let d=1;d<=3;d++)squares.push(frame(d));
 for(const [y,z] of [[1,1],[1,-1],[-1,1],[-1,-1]])root.add(path([off,V(off.x+3.15*UNIT,y*half*UNIT*3.15,z*half*UNIT*3.15)],0xffcf87,.4));
 const probe=new THREE.Group();root.add(probe);const w=half*UNIT;
 const plate=mesh(probe,new THREE.PlaneGeometry(w*2,w*2),new THREE.MeshBasicMaterial({color:0x8fe3ff,transparent:true,opacity:.6,side:THREE.DoubleSide,depthWrite:false}));plate.rotation.y=Math.PI/2;
 probe.add(path([V(0,-w,-w),V(0,-w,w),V(0,w,w),V(0,w,-w),V(0,-w,-w)],0xc6f2ff,1));
 return {camera:V(185,150,360),labels:[['star',()=>off.clone().add(V(0,-24,0))],['d',()=>V(off.x+UNIT,-w-13,w)],['2d',()=>V(off.x+2*UNIT,-2*w-13,2*w)],['3d',()=>V(off.x+3*UNIT,-3*w-13,3*w)],['detector',()=>probe.position.clone().add(V(0,w+9,0))]],
  update(p,t){probe.position.set(off.x+p.distance*UNIT,0,0);plate.material.opacity=clamp(.75*p.luminosity/p.distance**2,.06,.95);
   const s=Math.sqrt(p.luminosity);halo.scale.setScalar(55+45*s);halo.material.opacity=clamp(.35+.18*s,0,.9);star.material.uniforms.time.value=t;}};
}

function radii(root){
 const star=mesh(root,ball,stellarMaterial(),50),halo=sprite(root,0xffffff,200,.45);
 const ref=path(circle(50),0xbdd6ee,.75);ref.rotation.x=Math.PI/2;root.add(ref);
 return {camera:V(0,0,520),labels:[['size of the Sun',()=>V(-37,-46,0)]],
  update(p,t,camera){
   const r=46*p.radius,rgb=starColour(p.temperature);star.scale.setScalar(r);ref.scale.setScalar(46/50);
   if(camera)ref.quaternion.copy(camera.quaternion).multiply(new THREE.Quaternion().setFromAxisAngle(V(1,0,0),Math.PI/2));
   ref.renderOrder=3;ref.material.depthTest=false;
   tintStar(star.material.uniforms.color,p.temperature,clamp(.35+p.temperature/20000,.5,.95));star.material.uniforms.time.value=t;
   halo.material.color.setRGB(...rgb);halo.scale.setScalar(r*4.2);halo.material.opacity=clamp(.2+p.temperature/20000,.25,.7);
  }};
}

// Star colours are deepened so that small differences in temperature show.
function tintStar(uniform,T,strength){uniform.value.setRGB(...starColour(T).map(c=>c**(T<6600?9:4)*strength));}

const builders={seasons,moon,orbits,planets,sun:cutSun,stars,galaxy:milkyWay,universe,candles,radii};
export function buildScene(id,parent){
 glow??=glowMap();
 const root=new THREE.Group();root.visible=false;parent.add(root);
 return {root,...builders[id](root)};
}
