import * as THREE from 'three';
import {V,randomSequence,points,path,galaxy} from './cosmic-scene.js';
import {stellarMaterial,plasmaShell} from './visual-detail.js';
let gasTexture;
function softGasTexture(){
 if(gasTexture)return gasTexture;const canvas=document.createElement('canvas');canvas.width=canvas.height=128;const ctx=canvas.getContext('2d'),image=ctx.createImageData(128,128);
 for(let y=0;y<128;y++)for(let x=0;x<128;x++){const u=(x-64)/64,v=(y-64)/64,r=Math.hypot(u,v),noise=.6+.17*Math.sin(x*.09+y*.06)*Math.cos(y*.12-x*.05)+.11*Math.sin(x*.28+y*.15)+.07*Math.cos(y*.46-x*.23);const i=(y*128+x)*4;image.data[i]=image.data[i+1]=image.data[i+2]=255;image.data[i+3]=Math.round(Math.max(0,1-r*r)**2*Math.max(0,noise)*150);}
 ctx.putImageData(image,0,0);gasTexture=new THREE.CanvasTexture(canvas);return gasTexture;
}
// Enlarged diagrammatic miniatures, never catalogue reconstructions.
export function cosmicMiniature(object,map){
 const g=new THREE.Group(),rand=randomSequence(object.id.length*173+object.level*71),p=[],c=[],type=object.visual;
 const color=new THREE.Color(object.color);
 const emit=(x,y,z,hue)=>{p.push(x,y,z);const q=color.clone().lerp(new THREE.Color(hue||'#ffffff'),rand()*.5);c.push(q.r,q.g,q.b);};
 if(['nebula','remnant','shell'].includes(type)){
  const n=type==='nebula'?2400:1600;
  for(let i=0;i<n;i++){const a=rand()*Math.PI*2,z=rand()*2-1,s=Math.sqrt(1-z*z),r=type==='nebula'?70*rand()**.55:45+rand()*15;const knot=1+.2*Math.sin(5*a+z*8);emit(Math.cos(a)*s*r*knot,z*r*.62,Math.sin(a)*s*r*knot,i%3?'#deb09d':'#879bf0');}
  g.add(points(p,c,type==='nebula'?2.6:3,map,type==='nebula'?.13:.26));
  for(let j=0;j<(type==='nebula'?26:16);j++){const a=rand()*Math.PI*2,r=type==='nebula'?rand()*52:48,sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:softGasTexture(),color:j%3===0?0x729fc7:j%3===1?0xea92b0:0xbaa0d5,transparent:true,opacity:type==='nebula'?.32:.28,depthWrite:false,blending:THREE.AdditiveBlending}));sprite.position.set(Math.cos(a)*r,(rand()-.5)*r,Math.sin(a)*r);sprite.scale.set(type==='nebula'?55:28,type==='nebula'?42:28,1);g.add(sprite);}
  if(type!=='nebula'){
   for(let j=0;j<3;j++){const shell=new THREE.Mesh(new THREE.SphereGeometry(43+j*5,96,64),plasmaShell(j%2?0xd8828d:0x67b4c8,.55));shell.scale.set(1,.65,1);shell.rotation.set(j*.13,j*.8,0);g.add(shell);}
   for(let j=0;j<58;j++){const a=rand()*Math.PI*2,start=rand()*Math.PI*2,arc=.2+rand()*.9;g.add(path(Array.from({length:48},(_,i)=>{const t=start+i/47*arc,r=46+5*Math.sin(t*4+j);return V(Math.cos(t)*r,Math.sin(t)*r*Math.cos(a)*.65,Math.sin(t)*r*Math.sin(a));}),j%2?0x90d9e1:0xe9a4a9,.24));}
  }else{
   const cloud=new THREE.Mesh(new THREE.SphereGeometry(52,96,64),plasmaShell(0xc078a3,.45));cloud.scale.set(1.25,.55,.85);g.add(cloud);
  }
  const star=new THREE.Mesh(new THREE.SphereGeometry(2,32,24),stellarMaterial(0xd8edff));g.add(star);
 }else if(['globular','open-cluster','elliptical','irregular'].includes(type)){
  const n=type==='open-cluster'?100:type==='globular'?2200:3000;
  for(let i=0;i<n;i++){const a=rand()*Math.PI*2,z=rand()*2-1,s=Math.sqrt(1-z*z),r=58*rand()**(type==='globular'||type==='elliptical'?1.5:.55);emit(Math.cos(a)*s*r,z*r*(type==='irregular'?.3:1),Math.sin(a)*s*r*(type==='elliptical'?.65:1));}
  g.add(points(p,c,type==='open-cluster'?3.8:2,map,.55));
  if(type==='elliptical'){g.add(path([V(),V(0,100,25)],0x72e4e2,.75));const packet=points([0,20,5,0,45,11,0,70,17,0,90,22],null,8,map,.8);packet.userData.jet=true;g.add(packet);}
 }else if(type==='spiral-pair'){
  g.add(galaxy(70,map,38,4000));const companion=galaxy(20,map,77,600);companion.position.set(70,8,40);g.add(companion);
 }else if(type==='binary'){
  for(let i=0;i<2;i++){const r=i?25:15;g.add(path(Array.from({length:97},(_,j)=>V(Math.cos(j/96*Math.PI*2)*r,0,Math.sin(j/96*Math.PI*2)*r)),0xb7b2a5,.45));const b=new THREE.Mesh(new THREE.SphereGeometry(object.id==='sirius'&&i?1.4:3.2,48,32),stellarMaterial(i?0xb6dfff:0xffd69a));b.position.x=i?-r:r;b.userData.planet={r,phase:i?Math.PI:0,speed:.08};g.add(b);}
 }else if(type==='planets'){
  for(let i=0;i<7;i++){const r=15+i*5;g.add(path(Array.from({length:97},(_,j)=>V(Math.cos(j/96*Math.PI*2)*r,0,Math.sin(j/96*Math.PI*2)*r)),0xb78368,.5));const b=new THREE.Mesh(new THREE.SphereGeometry(1.3,12,8),new THREE.MeshBasicMaterial({color:i%2?0x96b7d0:0xd3a684}));b.position.set(Math.cos(i*2.7)*r,0,Math.sin(i*2.7)*r);b.userData.planet={r,phase:i*2.7,speed:.08/(1+i*.3)};g.add(b);}
 }else if(type==='lens'){
  for(let j=0;j<5;j++)g.add(path(Array.from({length:60},(_,i)=>{const a=(.12+i/59*.65)*Math.PI+j*1.25;return V(Math.cos(a)*(34+j*4),Math.sin(a)*(34+j*4),j*2);}),0x92e4df,.8));g.add(galaxy(19,map,81,600));
 }else if(type==='cmb'){
  const material=new THREE.ShaderMaterial({vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;void main(){float n=.5+.25*sin(p.x*.22+p.z*.08)*cos(p.y*.19)+.2*sin(p.z*.3-p.y*.11);gl_FragColor=vec4(mix(vec3(.25,.48,.73),vec3(.91,.55,.32),n),.84);}',transparent:true});g.add(new THREE.Mesh(new THREE.SphereGeometry(55,48,32),material));
 }
 g.traverse(o=>{if(o.material&&!o.userData.matter)o.userData.matter=['nebula','remnant','shell'].includes(type)?'gas':['lens','cmb'].includes(type)?'structure':o.isLine?'guide':'stars';});
 if(['nebula','remnant','shell'].includes(type))g.children.at(-1).userData.matter='stars';
 if(type==='elliptical')g.children.slice(1).forEach(o=>o.userData.matter='gas');
 return g;
}
export function enableGalacticShear(galaxyGroup){
 const clock={value:0};for(const star of galaxyGroup.children.filter(o=>o.isPoints&&o.userData.matter==='stars')){const material=star.material;
 material.onBeforeCompile=shader=>{shader.uniforms.orbitMyr=clock;shader.vertexShader='uniform float orbitMyr;\n'+shader.vertexShader;shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 float radiusLy = max(500.,length(position.xz)/600.*50000.);
 float angle = orbitMyr * 1000000. * 31557600. * 220000. / (radiusLy * 9.4607304725808e15);
 transformed.x = position.x*cos(angle)-position.z*sin(angle);
 transformed.z = position.x*sin(angle)+position.z*cos(angle);`);};
 material.customProgramCacheKey=()=> 'muon-galactic-shear-v1';}return clock;
}
