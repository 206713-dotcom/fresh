import * as THREE from 'three';
import {glowMap,randomSequence} from './cosmic-scene.js';
import {ellipsePoint} from './astronomy-math.js';
import {orbitalSample,cometAt,cometElements} from './orbit-dynamics.js';
const tau=Math.PI*2;

const add={transparent:true,depthWrite:false,blending:THREE.AdditiveBlending};

export function smallBodies(parent){
 const rng=randomSequence(7418), normal=()=>rng()+rng()+rng()-1.5;
 const day={value:0},jove={value:0},light={value:0};
 function population(size,zone){
  const data=[];
  for(let i=0;i<size;i++){
   let r=0,angle=rng()*tau;
   if(zone===0){
    do{r=2.06+rng()*1.25;}while([2.5,2.82,2.96].some(g=>Math.abs(r-g)<.023)&&rng()>.07);
   }else if(zone===1)r=31+17*rng();
   else {r=5.2+.32*normal();angle=(i%2?1:-1)*Math.PI/3+.44*normal();}
   data.push(r,angle,normal()*(zone===1?.165:.102),rng()*tau,rng()**4);
  }
  const geo=new THREE.BufferGeometry(),buf=new THREE.InterleavedBuffer(new Float32Array(data),5);
  geo.setAttribute('position',new THREE.InterleavedBufferAttribute(buf,3,0));
  geo.setAttribute('phase',new THREE.InterleavedBufferAttribute(buf,2,3));
  const m=new THREE.ShaderMaterial({...add,uniforms:{day,jove,light,zone:{value:zone}},
   vertexShader:`attribute vec2 phase;uniform float day,jove,zone;varying float gain;
   void main(){
    float a=position.x,theta=position.y;
    theta+=zone>1.5?jove:day*.0172021/(a*sqrt(a));
    float inc=position.z*sin(theta+phase.x);
    vec3 p=(38.+133.*log(1.+a))*normalize(vec3(cos(theta),inc,-sin(theta)));
    vec4 v=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*v;
    gl_PointSize=clamp((.8+phase.y*2.4)*1150./max(1.,-v.z),1.,6.);
    gain=(.17+.83*phase.y)*(zone==1.?.46:.58);
   }`,
   fragmentShader:`uniform float light,zone;varying float gain;
   void main(){
    vec2 p=2.*gl_PointCoord-1.;
    vec3 c=zone==1.?vec3(.46,.66,.95):zone==2.?vec3(.46,.91,.99):vec3(1.,.8,.57);
    gl_FragColor=vec4(mix(c,c*.28,light),gain*exp(-3.1*dot(p,p)));
   }`});
  const o=new THREE.Points(geo,m);o.frustumCulled=false;parent.add(o);return o;
 }
 const clouds=[population(12500,0),population(16200,1),population(1650,2)];
 function theme(){
  light.value=document.documentElement.dataset.theme==='light'?1:0;
  for(const o of clouds){o.material.blending=light.value?THREE.NormalBlending:THREE.AdditiveBlending;o.material.needsUpdate=true;}
 }
 theme();document.addEventListener('themechange',theme);
 return {clouds,update(days,jupiter){day.value=days;jove.value=Math.atan2(-jupiter.z,jupiter.x);}};
}

export function ornaments(parent,worlds,models,toDisplay,getElements,epoch){
 const map=glowMap(),rng=randomSequence(284);
 const trails=new THREE.Group();parent.add(trails);
 const arcs=worlds.filter(w=>w.a).map(w=>{
  const geo=new THREE.BufferGeometry(),colors=[];
  geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(3*46),3));
  for(let i=0;i<46;i++)colors.push(1,1,1,(1-i/45)**1.8);
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,4));
  const arc=new THREE.Line(geo,new THREE.LineBasicMaterial({color:w.color,transparent:true,vertexColors:true,opacity:.93,depthWrite:false}));
  arc.frustumCulled=false;trails.add(arc);return {arc,w};
 });
 const sun=models.get('sun');
 function glow(target,color,size,opacity){
  const o=new THREE.Sprite(new THREE.SpriteMaterial({...add,map,color,opacity}));
  o.scale.setScalar(size);target.add(o);
 }
 glow(sun,0xff7219,347,.52);glow(sun,0xff9437,152,.75);glow(sun,0xffd074,62,.96);
 const comet=new THREE.Group();parent.add(comet);
 const head=new THREE.Group();comet.add(head);
 glow(head,0x99faff,29,.74);glow(head,0xffffff,10,1);
 const path=new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({length:241},(_,i)=>toDisplay(ellipsePoint(cometElements,tau*i/240)))),new THREE.LineDashedMaterial({color:0x7bcbdc,transparent:true,opacity:.32,dashSize:4,gapSize:6,depthWrite:false}));
 path.computeLineDistances();comet.add(path);
 const tail=new THREE.BufferGeometry(),arr=[],col=[],seeds=[];
 for(let i=0;i<1800;i++){
  const t=rng(),g=(1-t)**1.4;
  arr.push(0,0,0);col.push(...(i%2?[.11*g,.68*g,g]:[g,g*.75,.37*g]));
  seeds.push([t,rng()-.5,rng()-.5]);
 }
 tail.setAttribute('position',new THREE.Float32BufferAttribute(arr,3));tail.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
 const plume=new THREE.Points(tail,new THREE.PointsMaterial({...add,vertexColors:true,map,size:9,opacity:.52}));
 plume.frustumCulled=false;head.add(plume);
 function theme(){
  const light=document.documentElement.dataset.theme==='light';
  for(const sprite of head.children){
   sprite.material.blending=light?THREE.NormalBlending:THREE.AdditiveBlending;
   sprite.material.color.set(light?0x104e71:sprite===head.children[0]?0x99faff:0xffffff);
   sprite.material.needsUpdate=true;
  }
  plume.material.blending=light?THREE.NormalBlending:THREE.AdditiveBlending;
  plume.material.color.setScalar(light?.16:1);plume.material.needsUpdate=true;
  path.material.color.set(light?0x126883:0x7bcbdc);
 }
 theme();document.addEventListener('themechange',theme);
 const p=new THREE.Vector3();
 function update(days){
  if(trails.visible)for(const {arc,w} of arcs){
   const el=getElements(w),M=(el[3]-el[4])*Math.PI/180;
   const a=arc.geometry.attributes.position;
   for(let k=0;k<a.count;k++){
    const pos=toDisplay(orbitalSample(el,M-k*.015));a.setXYZ(k,pos.x,pos.y,pos.z);
   }
   a.needsUpdate=true;
  }
  if(!comet.visible)return;
  const q=cometAt(days,epoch),dist=Math.hypot(...q);
  head.position.copy(toDisplay(q));
  const anti=head.position.clone().normalize(),past=toDisplay(cometAt(days-6,epoch)).sub(head.position).normalize();
  const power=Math.min(1,1.65/dist),a=tail.attributes.position;
  plume.material.opacity=.61*power;
  for(let i=0;i<seeds.length;i++){
   const [t,s,v]=seeds[i],w=t*(i%2?6:13);
   p.copy(anti).multiplyScalar(t*power*130);
   if(!(i%2))p.addScaledVector(past,t*t*power*64);
   a.setXYZ(i,p.x+w*s,p.y+w*v,p.z+w*v);
  }
  a.needsUpdate=true;
 }
 return {trails,comet,head,update};
}
