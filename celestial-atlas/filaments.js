import * as THREE from 'three';
import {V,points,randomSequence} from './cosmic-scene.js';
import {noiseGLSL} from './visual-detail.js';

// Curved filaments with compact nodes and diffuse outskirts. Positions
// are synthetic. Pin two knots to the interactive large-scale examples.
export function cosmicWeb(map){
 const rng=randomSequence(511),bell=()=>rng()+rng()+rng()-1.5;
 const web=new THREE.Group(),core=[],dust=[],tint=[],halos=[],hues=[];
 const nodes=[V(285,-80,-120),V(-210,75,90)];
 const compact=innerWidth<720;
 while(nodes.length<125){
  const p=V((rng()-.5)*1160,(rng()-.5)*790,(rng()-.5)*1030);
  if(p.length()<685 && p.distanceTo(V(30,140,325))>160)nodes.push(p);
 }
 nodes.forEach((a,i)=>{
  const s=.15+.85*rng()**2;
  core.push(...a.toArray());
  const count=(compact?75:160)*s;
  for(let n=0;n<count;n++){
   const f=4+rng()**2*72;
   dust.push(a.x+bell()*f,a.y+bell()*f,a.z+bell()*f);
   tint.push(1.,.52+.34*rng(),.42+.52*rng());
  }
  const near=nodes.map((b,j)=>[a.distanceTo(b),j]).sort((a,b)=>a[0]-b[0]).slice(1,6);
  for(const [dist,j] of near){
   if(j<i||dist>365)continue;
   const b=nodes[j],bend=V(bell(),bell(),bell()).multiplyScalar(dist*.21);
   const n=compact?125:240;
   for(let k=0;k<n;k++){
    const t=rng(),u=Math.sin(Math.PI*t),braid=Math.sin(10*t+i);
    const x=a.x*(1-t)+b.x*t+u*bend.x,y=a.y*(1-t)+b.y*t+u*bend.y,z=a.z*(1-t)+b.z*t+u*bend.z;
    const w=3+4*u+33*rng()**4;
    dust.push(x+w*bell(),y+u*braid*6+w*bell(),z+bell()*w);
    const f=.21+.7*rng()**3;
    tint.push(f*(.36+.32*braid),f*.5,f);
    if(k%8===0){halos.push(x,y,z);hues.push(.31+.21*braid,.24,.71);}
   }
  }
 });
 web.add(points(dust,tint,3.4,map,.71),points(halos,hues,39,map,.093),points(core,null,14,map,.88));
 return web;
}
export function horizonShell(){
 const mat=new THREE.ShaderMaterial({side:THREE.DoubleSide,transparent:true,depthWrite:false,
 vertexShader:`varying vec3 P,N,D;
 void main(){P=position;N=normalMatrix*normal;vec4 v=modelViewMatrix*vec4(position,1.);D=-v.xyz;gl_Position=projectionMatrix*v;}`,
 fragmentShader:`${noiseGLSL}
 varying vec3 P,N,D;
 void main(){
  float mu=abs(dot(normalize(N),normalize(D)));
  float rim=pow(1.-mu,3.);
  vec3 p=normalize(P);
  float clump=fbm3(p*23.)*.72+fbm3(p*95.)*.28;
  vec3 cold=mix(vec3(.09,.2,.48),vec3(.32,.74,.93),smoothstep(.2,.53,clump));
  vec3 c=mix(cold,vec3(.98,.51,.27),smoothstep(.48,.71,clump));
  gl_FragColor=vec4(c+pow(1.-mu,16.)*.45,.035+rim*.86+smoothstep(.51,.73,clump)*.08);
 }`});
 return new THREE.Mesh(new THREE.SphereGeometry(765,160,96),mat);
}
