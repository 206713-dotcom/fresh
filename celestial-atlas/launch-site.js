import * as T from 'three';
import {blend} from './ascent.js';
const V=(...a)=>new T.Vector3(...a);
const steel=0x4b5863,white=0xdddcd7,red=0xbd3823,dark=0x212b32,gold=0xffad24;

// Keep the low coastal scrub in a single draw call, clear of the apron and roads.
function coastalScrub(){
 let seed=391;
 const random=()=>((seed=seed*16807%2147483647)-1)/2147483646;
 const plant=new T.Object3D();
 const foliageMaterial=new T.MeshLambertMaterial();
 foliageMaterial.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 leaf;\n'+shader.vertexShader.replace('#include <project_vertex>',
   '#include <project_vertex>\nleaf=(instanceMatrix*vec4(position,1.)).xyz;');
  shader.fragmentShader='varying vec3 leaf;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float grain=fract(dot(floor(leaf*9.),vec3(.713,.552,.343)));
   float patchLight=sin(leaf.x*8.+leaf.y*6.)*sin(leaf.z*6.-leaf.y*12.);
   diffuseColor.rgb*=(.52+grain+.65*patchLight)*smoothstep(-.12,1.1,leaf.y);
  `);
 };
 const shrubs=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),foliageMaterial,6500);
 const foliage=new T.Color();
 let count=0;
 for(let cluster=0;cluster<510;cluster++){
  const cx=random()*610-406,cz=random()*890-640;
  const shade=random();
  for(let j=0;j<18;j++){
   const x=cx+52*(random()-.5),z=cz+25*(random()-.5);
   if(x>173||Math.hypot(x,z)<81||Math.abs(x)<14||Math.abs(z+240)<16||Math.abs(x+360)<16)continue;
   if(z< -46&&x<157&&(z> -392||x<0))continue;
   if(count>=shrubs.instanceMatrix.count)break;
   const size=.55+random()*1.7;
   plant.position.set(x,.1,z);
   plant.rotation.set(.18*random(),random()*Math.PI,.15);
   plant.scale.set(size*1.5,size*(.65+random()*.7),size);
   plant.updateMatrix();
   shrubs.setMatrixAt(count,plant.matrix);
   shrubs.setColorAt(count,foliage.setHSL(.18+.1*shade,.24+random()*.21,.065+random()*.06+shade*.04));
   count++;
  }
 }
 shrubs.count=count;
 shrubs.castShadow=shrubs.receiveShadow=true;
 return shrubs;
}

// A single point batch keeps distant runway and obstruction lights visible
// as their physical size falls below one pixel.
function padLights(scene){
 const positions=[],colors=[],sizes=[];
 function light(x,y,z,color,size){
  positions.push(x,y,z);
  colors.push(...color);
  sizes.push(size);
 }
 const amber=[1,.54,.13],blue=[.27,.73,1],warm=[1,.82,.54];
 for(const [x,z,y] of [[-15,-25,112],[53,-108,136],[-80,-132,131],[17,-236,122]]){
  light(x,y+.35,z,[1,.07,.02],-4);
 }
 for(let i=1;i<15;i++){
  for(const x of [-19,-11])light(x,6.6*i+.55,-20.5,warm,1.05);
 }
 for(const side of [-1,1]){
  for(let i=0;i<8;i++)light(side*38,9.7,-109.7-i*27,warm,4);
  for(let i=0;i<72;i++)light(side*7,.96,-76-i*16,i%5?blue:amber,1.4);
 }
 for(let i=0;i<48;i++){
  const a=i*Math.PI/24;
  light(37*Math.sin(a),.6,37*Math.cos(a),i%3?blue:amber,1.45);
 }
 for(let i=0;i<38;i++){
  const x=-800+(i%7)*121,z=-450-153*Math.floor(i/7),h=i===5?65:8+(i*13)%21;
  for(let j=-3;j<=3;j++)light(x+j*8,h*.84,z+47,i%3?warm:blue,4);
 }
 const geometry=new T.BufferGeometry();
 geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
 geometry.setAttribute('tint',new T.Float32BufferAttribute(colors,3));
 geometry.setAttribute('radius',new T.Float32BufferAttribute(sizes,1));
 const material=new T.ShaderMaterial({
  uniforms:{intensity:{value:0},clock:{value:0},scale:{value:1}},
  depthWrite:false,transparent:true,blending:T.AdditiveBlending,
  vertexShader:`
   attribute vec3 tint;
   attribute float radius;
   uniform float clock,intensity,scale;
   varying vec3 rgb;
   void main(){
    vec4 here=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*here;
    float distanceToEye=max(1.,-here.z);
    float blink=.19+.81*smoothstep(.58,.95,sin(clock*3.14+position.x*.03));
    float luminance=radius<0.?blink:intensity;
    rgb=tint*luminance*(1.-smoothstep(650.,2400.,distanceToEye));
    gl_PointSize=clamp(abs(radius)*scale/distanceToEye,5.,60.);
   }`,
  fragmentShader:`
   varying vec3 rgb;
   void main(){
    float r=length(gl_PointCoord-.5)*2.;
    float halo=pow(max(0.,1.-r),3.);
    float bulb=1.-smoothstep(.04,.21,r);
    gl_FragColor=vec4(rgb*(1.3*halo+1.85*bulb),1.);
   }`
 });
 scene.add(new T.Points(geometry,material));
 return material.uniforms;
}

export function launchSite(grain){
 const scene=new T.Scene(),eye=new T.PerspectiveCamera(60,1,.18,6200);
 scene.fog=new T.FogExp2(0xcaddef,.00099);
 const ambient=new T.HemisphereLight(0xb5d7ff,0x978a76,1.24);
 const lamps=padLights(scene);
 const flood=new T.PointLight(0xb6e1ff,0,120,1.65);
 flood.position.set(14,29,23);
 scene.add(ambient,flood);
 const key=new T.DirectionalLight(0xffdda9,4.7);
 key.target.position.set(0,0,-80);
 key.position.copy(key.target.position).add(V(300,220,-510));
 key.castShadow=true;
 Object.assign(key.shadow.camera,{left:-206,right:206,top:162,bottom:-162,near:140,far:1100});
 key.shadow.camera.updateProjectionMatrix();
 key.shadow.mapSize.set(2048,2048);
 key.shadow.bias=-.00008;
 key.shadow.normalBias=.09;
 key.shadow.autoUpdate=false;
 scene.add(key,key.target);
 // The vehicle is drawn in a separate camera pass. Cast its silhouette in pad coordinates.
 const silhouette=new T.Group();
 const mask=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false});
 for(const side of [-1,0,1]){
  const hull=new T.Mesh(new T.CylinderGeometry(side?1.6:3.5,side?2:4,side?31:64,16),mask);
  hull.position.set(side*6.68,side?19:35,0);
  hull.castShadow=true;
  silhouette.add(hull);
 }
 scene.add(silhouette);
 scene.add(coastalScrub());
 const groundShade=new T.Mesh(new T.PlaneGeometry(590,640),new T.ShadowMaterial({opacity:.5}));
 groundShade.rotation.x=-Math.PI/2;
 groundShade.position.z=-78;
 groundShade.receiveShadow=true;
 scene.add(groundShade);
 const fire=new T.PointLight(0xff731a,0,130,1.4);fire.position.set(0,18,-9);scene.add(fire);
 const boxes=[],tubes=[],balls=[],arm=new T.Group();scene.add(arm);
 const dummy=new T.Object3D(),up=V(0,1,0);
 function beam(a,b,width,color,list=boxes,depth=width){
  dummy.position.lerpVectors(a,b,.5);
  dummy.quaternion.setFromUnitVectors(up,b.clone().sub(a).normalize());
  dummy.scale.set(width,a.distanceTo(b),depth);dummy.updateMatrix();
  list.push([dummy.matrix.clone(),color]);
 }
 const box=(x,y,z,w,h,d,col,list)=>beam(V(x,y-h/2,z),V(x,y+h/2,z),w,col,list,d);
 const pipe=(x,y,z,r,h,col)=>box(x,y,z,r,h,r,col,tubes);
 function mast(x,z,h,w,slim){
  const levels=slim?9:15;
  const strip=h/levels;
  for(let i=0;i<levels;i++){
   const y=i*strip,color=(slim?i%3===2:i===5||i===11||i===14)?red:white;
   for(const j of [-1,1]){
    const l=x+j*w/2;
    for(const k of [-1,1]){
     const p=z+k*w/2;
     box(l,y+strip/2,p,w*.077,strip,w*.077,color);
     beam(V(l,y,p),V(2*x-l,y+strip,p),w*.031,color);
     beam(V(l,y,p),V(l,y+strip,2*z-p),w*.031,color);
    }
   }
   if(!slim){
    box(x,y,z,w+1,.34,w+1,i%2?steel:red);
    box(x,y+1.1,z+w*.52,w+1,.08,.08,gold);
    for(let j=-4;j<=4;j++)box(x+j*w/8,y+.66,z+w*.52,.067,1,.067,gold);
    pipe(x+1,y+strip/2,z,.6,strip,steel);pipe(x-1,y+strip/2,z,1,strip,white);
   }
  }
  pipe(x,h+6,z,w*.063,14,steel);
  box(x,h+13,z,.44,.48,.44,0xff4c13,balls);
 }
 mast(-15,-25,99,8,false);mast(53,-108,123,4,true);mast(-80,-132,118,4,true);mast(17,-236,109,3.4,true);
 // Hinged umbilical truss retracts before ignition.
 arm.position.set(-12,59,-22);
 const boom=[];
 for(const z of [-1.2,1.2]){
  for(const y of [0,2.3])box(0,y,9,.22,.26,18,steel,boom);
  for(let i=0;i<6;i++)beam(V(z,0,i*3),V(z,2.3,i*3+3),.18,white,boom);
  for(const y of [0,2.3])box(z,y,9,.22,.22,18,white,boom);
 }
 box(0,1,17,3,3.2,3,white,boom);
 box(0,1,18.55,2.6,1,.12,red,boom);
 for(const j of [-1,1]){
  box(1.53*j,1,17,.11,2.2,2.6,steel,boom);
  box(1.61*j,1,17,.08,1.65,2.4,dark,boom);
  for(let k=0;k<4;k++)box(1.68*j,.46+k*.37,17,.07,.18,1.9,k===3?gold:steel,boom);
 }
 box(0,1,15.43,2.92,.62,.16,red,boom);
 // Circular launch apron, flame trench, platform supports and safety rail.
 pipe(0,.12,0,145,.24,0x828387);
 pipe(0,.27,0,93,.12,0x515862);
 pipe(0,.36,0,69,.13,white);pipe(0,.44,0,68,.11,0x64686e);
 pipe(0,.54,0,36,.17,0x222731);
 box(0,.71,0,18,.38,35,0x0c1218);
 for(const side of [-1,1]){
  box(side*10,1.5,0,4,2.2,24,steel);box(side*10,2.64,0,4,.22,24,dark);
  for(let j=-5;j<=5;j++){
   box(side*10,2.76,j*2,3.8,.05,.48,gold);
   box(side*12,3.4,j*2,.12,1.5,.12,steel);
  }
  box(side*12,4.15,0,.11,.11,20,gold);
  box(side*4.5,2,0,1.4,3,15,dark);
  for(let j=0;j<10;j++){
   box(side*(14+j*.82),2.45-j*.21,6,.86,.24,3,steel);
  }
  for(let j=0;j<3;j++){
   box(side*(12+j*.74),1,-34,.5,.5,43,j===1?white:steel);
  }
  box(side*18,1.7,-12,6,3,5,white);
  box(side*18,2,-9.44,5,.68,.15,dark);
 }
 for(let j=0;j<48;j++){
  const a=j*Math.PI/24;
  box(37*Math.sin(a),.36,37*Math.cos(a),.6,.18,.6,j%3?white:gold);
 }
 // Service roads, pads, liquid storage and workshops.
 box(-115,.12,-219,534,.23,335,0x72797a);
 for(let x=-360;x<=130;x+=22)box(x,.236,-218,.12,.008,330,steel);
 for(let z=-380;z<-65;z+=22)box(-114,.237,z,525,.008,.12,steel);
 for(const dx of [-1,1]){
  for(let j=0;j<63;j++)box(dx*6,.76,-j*11,.24,.04,5,white);
  for(let i=0;i<8;i++){
   const x=dx*38, z=-110-i*27;
   pipe(x,5,z,.21,10,steel);box(x,10,z,2.4,.4,.42,white);
   box(x,9.72,z,2.15,.15,.38,gold);
  }
 }
 for(let i=0;i<5;i++){
  box(-80-i*35,.16,-226,32,.5,252,0x9e9d96);
  box(-69-i*35,.47,-226,.4,.05,228,white);
 }
 for(const [x,z,w,d] of [[0,-650,16,1300],[-430,-240,1250,19],[-360,-1100,21,2200],[-195,-845,758,18]]){
  box(x,.63,z,w,.08,d,dark);
  box(x,.69,z,w>d?w:.3,.02,d>w?d:.3,gold);
 }
 for(let i=0;i<7;i++){
  const x=62+18*(i%3),z=-154-22*Math.floor(i/3);
  pipe(x,10,z,13,20,white);pipe(x,17,z,13.2,.7,red);box(x,20,z,13,4,13,white,balls);
  pipe(x,21.8,z,3,1.4,steel);
  for(const dy of [2,6,10,14,19])pipe(x,dy,z,13.22,.15,steel);
  for(const dx of [-.52,.52])pipe(x+dx,10.3,z+6.55,.14,20.6,steel);
  for(let step=0;step<38;step++)box(x,.6+step*.52,z+6.56,1,.09,.09,steel);
  for(const side of [-1,1]){
   const line=x+side*4.45;
   pipe(line,5,z+5.6,.42,10,steel);
   box(line,1,z+9,.42,.42,6.8,steel);
  }
  box(x,1,z+12,18,.44,.44,steel);
 }
 for(const x of [-53,-75,-97]){
  box(x,14,-125,18,18,18,white,balls);
  for(const j of [-6,6])box(x+j,6,-125,.9,12,.9,steel);
  pipe(x,23,-125,3,3,steel);
 }
 for(let i=0;i<38;i++){
  const x=-800+(i%7)*121,z=-450-153*Math.floor(i/7),h=i===5?65:8+(i*13)%21;
  box(x,h/2,z,63,h,91,0xbdc7cb);box(x,h,z,66,1.7,94,i%2?steel:0xb1b0a4);
  box(x,h*.37,z+46,32,h*.72,1,dark);
  box(x,h*.84,z+46,60,1.4,1,0x436485);
  for(let j=-3;j<=3;j++){
   box(x+j*8,h+1,z,1.4,.55,87,0x647587);
   box(x+j*8,h*.84,z+46.6,6.6,1.25,.18,0x273949);
  }
  for(const side of [-1,1]){
   box(x+side*20,h+1.7,z+27,9,2,6,white);
   box(x+side*20,h+2.8,z+27,7,.4,5,dark);
   box(x+side*16,h*.38,z+46.6,.62,h*.75,.45,gold);
  }
 }
 for(let i=0;i<14;i++){
  const x=(i%2?1:-1)*(12+22*(i%2)),z=-98-i*22;
  box(x,1.55,z,4,2.2,6,i%2?white:steel);
  box(x,2,z+3,3.8,.9,.13,dark);
 }
 // World-space aggregate and expansion seams on the concrete slabs.
 const apron=new T.MeshStandardMaterial({roughness:.95});
 apron.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 slab;\n'+shader.vertexShader.replace('#include <project_vertex>',
   '#include <project_vertex>\nslab=(instanceMatrix*vec4(position,1.)).xyz;');
  shader.fragmentShader='varying vec3 slab;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 cell=slab.xz/6.;
   vec2 seam=abs(fract(cell+.5)-.5);
   vec2 aa=max(fwidth(cell),vec2(.002));
   vec2 grout=(1.-smoothstep(vec2(.0),aa+.006,seam))*min(vec2(1.),.013/aa);
   float grain=fract(52.982*fract(dot(floor(slab.xz*32.),vec2(.06711,.00583))));
   float stain=sin(slab.x*.33+sin(slab.z*.92))*cos(slab.z*.43+sin(slab.x*.31));
   float panel=fract(dot(floor(cell),vec2(.2987,.7192)));
   diffuseColor.rgb*=.78+.17*panel+.09*stain+.16*grain-.43*max(grout.x,grout.y);
  `);
 };
 const mat=new T.MeshStandardMaterial({roughness:.65,metalness:.17});
 function batch(parts,geometry,parent=scene,material=mat){
  const m=new T.InstancedMesh(geometry,material,parts.length);
  m.castShadow=material!==apron;
  m.receiveShadow=true;
  parts.forEach(([matrix,color],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,new T.Color(color));});parent.add(m);
 }
 const slabs=([matrix])=>matrix.elements[13]<.6;
 batch(boxes.filter(slabs),new T.BoxGeometry(),scene,apron);
 batch(tubes.filter(slabs),new T.CylinderGeometry(.5,.5,1,96),scene,apron);
 batch(boxes.filter(part=>!slabs(part)),new T.BoxGeometry());
 batch(tubes.filter(part=>!slabs(part)),new T.CylinderGeometry(.5,.5,1,24));
 batch(balls,new T.SphereGeometry(.5,24,16));
 batch(boom,new T.BoxGeometry(),arm);
 const mist=new T.Group();scene.add(mist);
 // Reuse the cloud noise at several scales for rolling, backlit steam.
 const steam=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{
  burn:{value:0},time:{value:0},grain:{value:grain},illumination:{value:new T.Color()}},
  vertexShader:`varying vec2 p;varying vec3 world;
   void main(){
    p=uv*2.-1.;
    world=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
  fragmentShader:`varying vec2 p;varying vec3 world;uniform float burn,time;
   uniform vec3 illumination;uniform sampler2D grain;
   void main(){
    float r=length(p);
    if(r>1.)discard;
    vec2 q=(p*3.1+world.xy*.052+vec2(world.z*.13,-time*.84))/256.;
    vec2 billow=texture2D(grain,q).rg;
    vec2 curl=texture2D(grain,2.6*q+billow*.008).rg;
    float density=dot(billow,vec2(.37,.25))+dot(curl,vec2(.15,.12))+.11*texture2D(grain,8.*q).r;
    float s=smoothstep(.08,.56,1.-r+(density-.5)*.97)*(1.-smoothstep(.77,1.,r));
    float heat=burn*exp(-length(world*vec3(1.,.74,1.))*.063);
    vec3 tint=illumination*vec3(.84,.89,.94)*(.27+density*.61+p.y*.16);
    tint+=vec3(1.,.42,.105)*heat*(1.68+curl.y);
    gl_FragColor=vec4(tint,s*(.16+burn*.32));
   }`});
 const plane=new T.PlaneGeometry(1,1);
 for(let i=0;i<96;i++)mist.add(new T.Mesh(plane,steam));
 let previousTime,previousLight;
 return (renderer,camera,ride,travel,external)=>{
  const t=ride.t,clock=ride.clock;
  const night=ride.light==='night',sunset=ride.light==='sunset';
  if(previousLight!==ride.light){
   key.position.copy(key.target.position).add(sunset?V(273,44,-510):V(300,220,-510));
   key.color.set(night?0x9bcbff:sunset?0xff9849:0xffdda9);
   key.intensity=night?.36:sunset?4.3:4.7;
   ambient.color.set(night?0x779ef9:sunset?0xbca6d9:0xb5d7ff);
   ambient.groundColor.set(night?0x273554:sunset?0xbb6e45:0x978a76);
   ambient.intensity=night?.36:sunset?.82:1.24;
   scene.fog.color.set(night?0x142447:sunset?0xd47863:0xcaddef);
   flood.intensity=night?650:sunset?160:0;
   lamps.intensity.value=night?1:sunset?.6:.035;
   steam.uniforms.illumination.value.set(night?0x8da8cd:sunset?0xffc7a6:0xffffff);
  }
  lamps.scale.value=renderer.domElement.height*1.2;
  lamps.clock.value=clock;
  eye.aspect=camera.aspect;eye.fov=camera.fov;eye.updateProjectionMatrix();
  eye.quaternion.copy(camera.quaternion);
  eye.position.set(0,(external?34:61)+ride.h*1000,-travel*1000);
  if(external)eye.position.add(external.position);
  arm.rotation.y=2.56-2.98*blend(t,-4.8,-1.8);
  silhouette.position.y=ride.h*1000;
  silhouette.visible=ride.h<.25;
  key.shadow.needsUpdate=previousLight!==ride.light||t!==previousTime&&(ride.h<.25||previousTime<5);
  previousLight=ride.light;
  previousTime=t;
  fire.intensity=ride.thrust*(1950+390*Math.sin(t*41))*(1-blend(ride.h,.015,.16));
  steam.uniforms.burn.value=ride.thrust;
  steam.uniforms.time.value=clock;
  mist.visible=ride.h<.4;
  mist.children.forEach((m,i)=>{
   const age=(i*.618+clock*.21)%1,blast=i>16;
   m.visible=!blast||ride.thrust>.01;
   const radius=(blast?(8+age*58)*ride.thrust:1.9+age*5)*(1-blend(age,.7,1));
   m.position.set(blast?Math.cos(i*85)*age*94:-12+age*6,blast?9+age*33:52+age*10,blast?-10-age*(23+38*Math.abs(Math.sin(i))):-20+2*Math.cos(i));
   if(external&&blast){
    // Steam rolls outwards from the trench, then disperses after launch.
    const growth=blend(t,-1.7,.6);
    m.position.set(Math.cos(i*85)*age*66*growth,2+age*14,Math.sin(i*85)*age*48*growth);
    m.scale.setScalar(radius*growth*(1-blend(t,2,5)));
   }else m.scale.setScalar(radius);m.quaternion.copy(eye.quaternion);
  });
  const shadows=renderer.shadowMap.enabled;
  renderer.shadowMap.enabled=true;
  renderer.clearDepth();renderer.render(scene,eye);
  renderer.shadowMap.enabled=shadows;
 };
}
