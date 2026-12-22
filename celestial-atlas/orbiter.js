import * as T from 'three';
import {blend} from './ascent.js';
const V=(...v)=>new T.Vector3(...v),tau=Math.PI*2;
const white=0xf5f6ee,black=0x182230,titanium=0x667688,orange=0xe36921;
// Paint the hull in UV space so seams, markings and windows wrap around the vehicle.
function livery(crew){
 const c=document.createElement('canvas');c.width=1024;c.height=1536;
 const p=c.getContext('2d');
 p.fillStyle='#f4f5ef';p.fillRect(0,0,1024,1536);
 const stripe=(y,h,col)=>{p.fillStyle=col;p.fillRect(0,y,1024,h);};
 for(let i=0;i<32;i++){
  p.fillStyle='#27334a30';p.fillRect(i*32,0,1,1536);
  for(let j=0;j<14;j++)p.fillRect(i*32+5,j*120+7,3,3);
 }
 for(let i=0;i<13;i++)stripe(i*120,1,'#575b68');
 const dark='#142136',gold='#f07a24';
 stripe(0,crew?222:140,dark);stripe(crew?222:140,14,gold);
 stripe(1370,166,dark);stripe(1343,13,gold);
 for(let i=0;i<32;i++){
  p.fillStyle=i%2?'#2e3a4b':'#58616d';p.fillRect(i*32+1,1392,29,126);
  if(!crew&&i%2)p.fillRect(i*32,0,32,130);
 }
 for(let x=0;x<=1024;x+=256){
  if(crew){
   p.fillStyle='#9caebb';p.fillRect(x-98,52,196,111);
   for(let i=-1;i<2;i++){
    p.fillStyle='#03111e';p.fillRect(x+i*63-29,58,58,99);
    p.fillStyle='#387592';p.fillRect(x+i*63-25,62,50,28);
    p.fillStyle='#a3dcea';p.fillRect(x+i*63-25,62,50,6);
   }
  }
  p.fillStyle=dark;p.textAlign='center';p.font='bold 92px Arial';
  const label=crew?'ATLAS':'01';
  for(let i=0;i<label.length;i++)p.fillText(label[i],x,crew?580+i*148:740+i*120);
  p.beginPath();p.arc(x,375,77,0,tau);p.fill();
  p.fillStyle=gold;p.beginPath();p.moveTo(x-53,421);p.lineTo(x+15,310);p.lineTo(x+39,425);p.lineTo(x,389);p.fill();
  p.strokeStyle='white';p.lineWidth=6;p.beginPath();p.ellipse(x,378,101,27,-.45,0,tau);p.stroke();
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 return new T.MeshStandardMaterial({map,roughness:.46,metalness:.08});
}
function group(parent){const g=new T.Group();parent.add(g);return g;}
function mesh(parent,geo,mat,y=0){
 const m=new T.Mesh(geo,mat);m.position.y=y;parent.add(m);return m;
}
const metal=color=>new T.MeshStandardMaterial({color,metalness:.32,roughness:.35});
function shell(parent,profile,color){
 const geo=new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),56);
 return mesh(parent,geo,metal(color));
}
function sleeve(parent,r,a,b,mat){
 return mesh(parent,new T.CylinderGeometry(r,r,b-a,56),[mat,metal(black),metal(black)],(a+b)/2);
}
// Instance all the bands, pipes, fasteners and stiffeners on each movable section.
function trim(parent){
 const parts=[[],[]],dummy=new T.Object3D();
 function add(k,a,r,y,w,h,d,color){
  dummy.position.set(r*Math.sin(a),y,r*Math.cos(a));dummy.rotation.y=a;
  dummy.scale.set(w,h,d);dummy.updateMatrix();parts[k].push([dummy.matrix.clone(),new T.Color(color)]);
 }
 return {
  ring:(r,y,h,col)=>add(0,0,0,y,r,h,r,col),
  rib:(...args)=>add(1,...args),
  finish(){
   for(const [k,list] of parts.entries()){
    if(!list.length)continue;
    const m=new T.InstancedMesh(k?new T.BoxGeometry():new T.CylinderGeometry(1,1,1,48),metal(white),list.length);
    list.forEach(([mat,col],i)=>{m.setMatrixAt(i,mat);m.setColorAt(i,col);});parent.add(m);
   }
  }
 };
}
function bell(parent,y,r){
 const g=group(parent);g.position.y=y;g.scale.setScalar(r);
 shell(g,[[.82,0],[1,0],[.94,.33],[.39,1.28],[.51,1.72],[0,1.72]],0x474959);
 shell(g,[[0,1.36],[.37,1.21],[.82,0]],0x111925);
 shell(g,[[.97,.035],[1.04,.035],[1.04,.11],[.95,.11]],0x956642);
 const band=metal(titanium);
 for(let i=0;i<6;i++){
  mesh(g,new T.TorusGeometry(.96-i*.084,.036,6,36),band,.18+i*.16).rotation.x=Math.PI/2;
 }
 return g;
}
function plume(parent,upper){
 const uni={age:{value:0},power:{value:0},cool:{value:upper?1:0}};
 // Camera-facing sheets with a pulsing hot core and turbulent outer exhaust.
 const g=group(parent);
 const hot=mesh(g,new T.CircleGeometry(.95,32),new T.MeshBasicMaterial({color:upper?0xcbf4ff:0xffe694,transparent:true,depthWrite:false,side:T.DoubleSide}),.035);
 hot.rotation.x=Math.PI/2;
 const fx=mesh(g,new T.PlaneGeometry(1,1),new T.ShaderMaterial({
  uniforms:uni,transparent:true,depthWrite:false,side:T.DoubleSide,
  vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 q;uniform float age,power,cool;
   void main(){
    float t=1.-q.y, x=(q.x-.5)*2., z=t*26.-age*13.;
    float noise=sin(z*2.4+x*16.)*.12+sin(z*5.1-x*40.)*.06+sin(z+x*9.)*.16;
    float r=abs(x)/(.16+t*.41+noise*t*.28);
    float core=exp(-r*r*4.)*(1.-t)*(1.+.23*cos(z*1.5));
    float edge=exp(-r*r)*pow(1.-t,1.7);
    vec3 tint=mix(vec3(1.,.39,.065),vec3(.18,.6,1.),cool);
    vec3 col=mix(tint,vec3(1.,.995,.93),smoothstep(.02,.47,core));
    gl_FragColor=vec4(col,clamp((edge*1.7+core*3.)*power,0.,1.));
   }`
 }));
 fx.material.forceSinglePass=true;
 const v=V();
 return (eye,clock,power,length)=>{
  g.visible=power>.015;if(!g.visible)return;
  hot.material.opacity=Math.min(1,power*4);uni.age.value=clock;uni.power.value=Math.min(1,power*3);
  const h=length*(.36+.64*power)*(.96+.04*Math.sin(clock*61));
  fx.scale.set(11,h,1);fx.position.y=-h*.5+.22;
  parent.worldToLocal(v.copy(eye.position));g.rotation.y=Math.atan2(v.x,v.z);
 };
}
export function makeOrbiter(){
 const scene=new T.Scene(),eye=new T.PerspectiveCamera(52,1,.18,6200);
 const attitude=group(scene),stack=group(attitude),upper=group(stack),lower=group(stack);
 const sunlight=new T.DirectionalLight(0xfff2df,3.4),rim=new T.DirectionalLight(0xbadfff,2.1);
 const ambient=new T.HemisphereLight(0xc4defe,0xb6a38e,1.65);
 const amber=new T.Color(0xff9849),blue=new T.Color(0x97bdff);
 const ignition=new T.PointLight(0xff7526,0,48,1.65);
 ignition.position.set(-4,-36,6);
 scene.add(sunlight,rim,ambient,ignition);
 lower.position.y=-18;
 sleeve(lower,4.35,-10.8,14,livery(false));
 sleeve(upper,4.35,-3.99,24,livery(true));
 shell(upper,[[4.34,24],[4.15,25],[3.62,26.5],[2.46,29],[1.39,31],[.86,31.5],[0,31.6]],white);
 const trimU=trim(upper),trimL=trim(lower);
 trimU.ring(4.38,24,.45,black);trimU.ring(1.42,31,.23,titanium);
 trimU.ring(.87,31.6,.17,black);trimU.ring(.17,32.2,1.2,titanium);
 for(const [t,a,b] of [[trimU,-4,24],[trimL,-10.8,14]]){
  for(const y of [a+.15,a+3,b-3.8,b-.22])t.ring(4.41,y,.145,titanium);
  for(let i=0;i<48;i++){
   const angle=i*tau/48;
   t.rib(angle,4.36,a+1.45,.17,2.62,.14,titanium);
   t.rib(angle,4.38,b-.66,.15,.21,.13,white);
   if(i%12===6){
    t.rib(angle,4.37,(a+b)/2,.54,b-a-.6,.24,0x8794a5);
    t.rib(angle,4.51,(a+b)/2,.23,b-a-.6,.12,white);
   }
  }
 }
 for(let i=0;i<24;i++){
  const a=i*tau/24;
  trimU.rib(a,3.17,-4.12,.54,.28,1.64,i%3===0?0xd6a45c:titanium);
  trimU.rib(a,3.78,-4.29,.32,.12,.28,black);
  trimU.rib(a,2.66,-4.28,.19,.3,1.42,black);
 }
 trimU.ring(2.36,-4.18,.54,0x343b44);
 trimU.ring(1.79,-4.55,.5,0x8d674a);
 trimU.finish();trimL.finish();
 // Folding photovoltaic wings. Both hinges follow the spacecraft in local space.
 const wings=[-1,1].map(side=>{
  const hinge=group(upper),panels=trim(hinge);
  hinge.position.set(4.59*side,15,0);
  panels.rib(0,0,1.2,.42,2.4,.45,0xaea088);
  for(let i=0;i<3;i++){
   const y=4.4+i*5.22;
   panels.rib(0,0,y,.21,5.11,5.5,0x997445);
   for(let j=0;j<6;j++)for(let k=0;k<6;k++){
    panels.rib(0,(k-2.5)*.87,y+(j-2.5)*.817,.25,.797,.848,(k+j)%3?0x234e91:0x264f9e);
   }
   for(let j of [-1,1])panels.rib(0,2.69*j,y,.32,5.22,.12,titanium);
  }
  panels.finish();return hinge;
 });
 const cruise=plume(bell(upper,-7.5,2.2),true),engines=[];
 for(let i=0;i<5;i++){
  const nozzle=bell(lower,-13.35,1.28);
  nozzle.position.x=2.56*Math.sin(i*tau/5);nozzle.position.z=2.56*Math.cos(i*tau/5);
  engines.push(plume(nozzle,false));
 }
 const boosters=[-1,1].map(side=>{
  const b=group(stack),t=trim(b);
  shell(b,[[0,-14],[1.95,-14],[1.95,10],[1.75,11.5],[.85,14.1],[.4,15],[0,15.4]],white);
  for(const y of [-12,-6,0,6,10])t.ring(1.99,y,.18,titanium);
  t.ring(2,-13.3,1.45,black);t.ring(2,8.93,1.83,orange);t.ring(2,7.6,.59,black);
  for(const y of [-10,4])t.rib(-side*Math.PI/2,2.2,y,1,1.3,1,titanium);
  for(let i=0;i<4;i++)t.rib(i*tau/4,1.96,-1,.16,21,.13,titanium);
  t.finish();engines.push(plume(bell(b,-16.5,1.63),false));return b;
 });

 const end=new T.Quaternion().setFromEuler(new T.Euler(-.31,0,-.115,'YXZ'));
 const forward=new T.Quaternion().setFromAxisAngle(V(1,0,0),-Math.PI/2);
 const view=V(),look=V(),q=new T.Quaternion();
 function update(pilot,aspect,reduced){
  const r=pilot.ride,t=r.t,age=Math.max(0,r.separationAge),flying=!r.active;
  const turns=blend(t,5,37),detach=blend(age,.3,6),chase=blend(t,31,40);
  const clock=flying?pilot.time+40:r.clock;
  const power=flying?(pilot.mode!=='manual'?Math.min(1,pilot.speed/120):pilot.boost?1:pilot.throttle):r.thrust;
  // The rocket renders in its own scene. Carry the pad's light into ascent,
  // fading to the orbital light rig as the atmosphere thins.
  const air=flying?0:1-blend(r.h,15,120);
  const dusk=r.light==='sunset'?air:0,night=r.light==='night'?air:0;
  sunlight.position.set(5-2*dusk,4-3.5*dusk-5*night,2-7.6*dusk+4*night);
  sunlight.color.set(0xfff2df).lerp(amber,dusk).lerp(blue,night);
  sunlight.intensity=3.4+2.2*dusk-.5*night;
  rim.position.set(-4,2,-4+7*dusk);
  rim.intensity=2.1-.9*dusk+1.25*night;
  ambient.intensity=1.65-.7*dusk-1.33*night;
  ignition.intensity=air*power*(1-blend(t,1,6))*(375+35*Math.sin(t*41));
  const wide=Math.min(1,aspect/.94);
  attitude.rotation.x=-1.49*turns;
  q.copy(flying?pilot.rotation:end);
  if(flying)q.multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),pilot.bank));
  attitude.quaternion.slerp(q.clone().multiply(forward),chase);
  stack.position.y=-13*detach;
  wings.forEach((w,i)=>{
   const deploy=blend(t,31.5,38);
   w.rotation.order='ZYX';
   w.rotation.z=(2*i-1)*Math.PI*(1-.5*deploy);
   w.rotation.y=deploy*(i?1.3:-1.3);
   w.scale.y=.62+.38*deploy;
  });
  lower.visible=age<8;
  lower.position.y=-18-age*(3.1+2.6*age);
  lower.rotation.z=age*.14;lower.rotation.x=-age*.065;
  boosters.forEach((b,i)=>{
   const side=2*i-1;
   b.visible=age<7;
   b.position.set(side*(6.68+age*4.8),-15-age*(5+3.5*age),-age*1.2);
   b.rotation.z=-side*age*.31;b.rotation.x=age*.23;
  });
  const photo=pilot.photo;
  eye.aspect=aspect;eye.fov=52/(photo?.zoom||1);eye.updateProjectionMatrix();
  // The external camera shares the launch site's metre scale. Ease into
  // a shoulder view tied to the pilot's attitude before handing over.
  const az=-.33+(reduced?0:1.31*blend(t,1,26))+r.lookX*1.54;
  const range=(118-48*detach)*(1+(.98-wide)*(.27+.7*turns));
  const elevation=Math.max(-.19-blend(t,2,10)*.55,.074+.29*blend(t,1,11)-.24*turns-r.lookY);
  eye.position.set(Math.sin(az)*Math.cos(elevation),Math.sin(elevation),Math.cos(az)*Math.cos(elevation)).multiplyScalar(range);
  eye.position.lerp(view.set(13,15,56+31*(1-wide)).applyQuaternion(q),chase);
  look.set(0,-7+5*detach,0).lerp(view.set(0,3,-4).applyQuaternion(q),chase);
  eye.up.set(0,1,0).lerp(view.set(0,1,0).applyQuaternion(q),chase).normalize();
  if(photo){
   look.set(0,0,0);
   const offset=eye.position.clone();
   // Leave space to see the wingtips from the side on portrait displays.
   offset.setLength(Math.max(offset.length(),(56-10*detach)/aspect));
   offset.applyAxisAngle(eye.up,photo.yaw);
   const axis=V().crossVectors(eye.up,offset).normalize();
   const tilt=Math.asin(T.MathUtils.clamp(offset.clone().normalize().dot(eye.up),-1,1));
   const min=Math.max(-1.4,Math.asin(Math.max(-1,(3-34-1000*r.h-look.y)/offset.length())));
   offset.applyAxisAngle(axis,tilt-T.MathUtils.clamp(tilt+photo.pitch,min,1.4));
   eye.position.copy(look).add(offset);
  }
  eye.lookAt(look);
  if(!reduced&&r.active)eye.rotateX(r.shaking*.0017*Math.sin(clock*65));
  if(lower.visible)engines.forEach((fx,i)=>fx(eye,clock+i*.68,age===0?power:0,Math.min(18+7*blend(t,2,18),2+r.h*610)));
  cruise(eye,clock,age>0?power:0,flying?5:8.7);
 }
 function lander(moon,cam,time){
  stack.position.y=-13;lower.visible=false;
  boosters.forEach(b=>b.visible=false);
  wings.forEach(w=>{w.rotation.z=Math.PI;w.scale.y=.62;});
  attitude.position.set(moon.x,moon.h+8-moon.compression,moon.z);
  attitude.scale.setScalar(.35);
  const airborne=blend(moon.h,0,2);
  attitude.rotation.set(Math.min(.08,-moon.vz*.008)*airborne,0,-moon.vx*.006*airborne);
  cruise(cam,time,moon.thrust*.01,Math.min(5,.75+moon.h));
 }
 return {scene,eye,update,attitude,lander};
}
