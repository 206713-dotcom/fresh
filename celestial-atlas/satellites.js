import * as THREE from 'three';
import {SATELLITES} from './astronomy-data.js';
import {moonPhase} from './orbit-dynamics.js';
import {noiseGLSL} from './visual-detail.js';

// The phases and separations are staged for readability. Relative orbital
// periods and the orbital direction of Triton come from the atlas data.
export function satelliteRig(parent,globe,body,map,paths=false){
 const root=new THREE.Group();parent.add(root);
 const moons=SATELLITES(body.id).sort((a,b)=>a.orbitKm-b.orbitKm);
 const period=moons.length?moons[0].periodDays:1;
 const rate=period/32;
 const shadows=globe.masks;
 let days=0;
 const geometry=new THREE.SphereGeometry(1,56,36);
 const equator=new THREE.Quaternion().setFromEuler(new THREE.Euler(body.id==='earth'?.13:.075,0,body.id==='earth'?.24:body.tilt*Math.PI/180,'ZXY'));
 const entries=moons.map((moon,i)=>{
  const orbit=body.id==='earth'?76:body.id==='saturn'?112+i*23:65+i*19;
  const size=body.id==='earth'?10.7:Math.min(8,Math.max(2.25,moon.radius/body.radius*105));
  const uniforms={tex:{value:map('moon')},tint:{value:new THREE.Color(moon.color)},kind:{value:moon.id==='moon'?0:moon.id==='io'?1:moon.id==='europa'?2:moon.id==='titan'?3:4},sun:globe.sun,origin:{value:new THREE.Vector3()}};
  const material=new THREE.ShaderMaterial({uniforms,
    vertexShader:`varying vec2 st;varying vec3 n,v,p;
      void main(){st=uv;n=normalize(mat3(modelMatrix)*normal);p=position;vec4 w=modelMatrix*vec4(position,1.);v=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader:`${noiseGLSL}
      varying vec2 st;varying vec3 n,v,p;uniform sampler2D tex;uniform vec3 tint,sun,origin;uniform int kind;
      void main(){
       vec3 N=normalize(n);float mu=dot(N,sun);
       vec3 col=texture2D(tex,st).rgb*1.38;
       if(kind!=0){
        float f=fbm3(p*6.3),b=noise3(p*51.);
        col=tint*(.24+f*1.14+.18*b);
        if(kind==1)col=mix(col,vec3(.39,.07,.01),smoothstep(.55,.72,f));
        if(kind==2)col*=1.-.6*pow(1.-abs(sin(p.x*13.+4.*f+p.y*8.)),11.);
        if(kind==3)col=tint*(.69+.25*f);
       }
       float shade=dot(origin,sun)<0.?smoothstep(39.,44.,length(cross(origin,sun))):1.;
       float rim=pow(1.-max(0.,dot(N,normalize(v))),3.);
       vec3 c=col*(vec3(.032,.05,.077)+1.25*max(0.,mu)*shade)+rim*vec3(.025,.031,.046);
       gl_FragColor=vec4(c,1.);
       #include <colorspace_fragment>
      }`});
  const model=new THREE.Mesh(geometry,material);
  model.userData.body=moon.id;
  model.scale.setScalar(size);
  root.add(model);
  if(paths){
   const pts=Array.from({length:145},(_,k)=>{
    const a=k*Math.PI/72;
    return new THREE.Vector3(Math.cos(a)*orbit,0,-Math.sin(a)*orbit).applyQuaternion(equator);
   });
   root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x98bdef,transparent:true,opacity:.22,depthWrite:false})));
  }
  return {moon,model,orbit,size};
 });
 function update(dt,physical=false){
  days+=dt*(physical?1/24:rate);
  entries.forEach(({moon,model,orbit,size},i)=>{
   const initial=body.id==='earth'?.53:body.id==='jupiter'?[-2.06,.41,3.48,1.83][i]:i*2.57+.2;
   const a=moonPhase(moon,days,initial);
   model.position.set(orbit*Math.cos(a),0,-orbit*Math.sin(a)).applyQuaternion(equator);
   model.material.uniforms.origin.value.copy(model.position);
   model.quaternion.copy(equator).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),a));
   shadows[i].set(...model.position.toArray(),size);
  });
 }
 function clear(){shadows.forEach(v=>v.set(0,0,0,0));}
 function dispose(){clear();root.removeFromParent();geometry.dispose();root.children.forEach(o=>{o.material.dispose();if(o.isLine)o.geometry.dispose();});}
 update(0);
 return {entries,root,update,clear,dispose,rate,seek(t){days=t;update(0);},get elapsed(){return days;}};
}
