import * as T from 'three';
import {planetMap} from './planetarium.js';
import {blend} from './ascent.js';
import {expedition} from './lunar-expedition.js';
import {makeOrbiter} from './orbiter.js';
const V=(...v)=>new T.Vector3(...v),tau=Math.PI*2;
const steel=0x707985,white=0xdeddd7,dark=0x252936,foil=0xc48c40;
function mesh(parent,geo,mat,x=0,y=0,z=0){
 const m=new T.Mesh(geo,mat);m.position.set(x,y,z);parent.add(m);return m;
}
function landscape(scene){
 let seed=6831;
 const rnd=()=>((seed=seed*16807%2147483647)-1)/2147483646;
 const hollows=[[-157,-106,93],[116,134,55],[335,-147,166],[-259,374,152]];
 for(let i=0;i<105;i++){
  const x=(rnd()-.5)*2300,z=(rnd()-.34)*2300,r=8+95*rnd();
  if(Math.hypot(x,z)>r*1.42+115)hollows.push([x,z,r]);
 }
 // Non-uniform tessellation keeps small relief features near the touchdown zone.
 function height(x,z,smooth=false){
  const d=Math.hypot(x,z),s=Math.sin,c=Math.cos;
  const u=x+42*s(z*.007)+15*c(x*.017+z*.014);
  const v=z+28*c(x*.009)+18*s(x*.006-z*.014);
  const hills=blend(d,300,2100)*(126+62*s(u*.004+v*.001)*c(v*.005)+40*s(v*.009+u*.008)+23*c(u*.017-v*.01));
  let y=hills+12*s(u*.009)*c(v*.012)+6*c(u*.034+v*.018)*s(v*.032)+2*s(u*.066+v*.093);
  for(const [a,b,r] of hollows){
   if(Math.abs(x-a)>1.46*r||Math.abs(z-b)>1.46*r)continue;
   const f=Math.hypot(x-a,z-b)/r;
   y+=r*(.105*Math.exp(-((f-1)**2)*40)-.246*(1-blend(f,.34,1)));
  }
  // Fine relief must fade before the progressively wider terrain cells undersample it.
  const ripples=.28*c(x*.4)*s(z*.55)+.41*s(x*.19+z*.15)+.12*c(x*.91+z*.68);
  return y*blend(d,118,326)+(smooth?0:ripples*blend(d,21,105)*(1-blend(d,108,240)));
 }
 const n=320,geo=new T.PlaneGeometry(1,1,n,n),pos=geo.attributes.position;
 const curve=k=>k*176+Math.sign(k)*Math.pow(Math.abs(k),3.7)*4050;
 for(let i=0;i<pos.count;i++){
  const x=curve(pos.getX(i)*2),z=curve(-pos.getY(i)*2);
  pos.setXYZ(i,x,height(x,z),z);
 }
 geo.computeVertexNormals();
 const grain=new Uint8Array(512*512);for(let i=0;i<grain.length;i++)grain[i]=rnd()*255;
 const tex=new T.DataTexture(grain,512,512,T.RedFormat);
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.generateMipmaps=true;tex.minFilter=T.LinearMipMapLinearFilter;tex.magFilter=T.LinearFilter;tex.needsUpdate=true;
 const regolith=new T.ShaderMaterial({uniforms:{depthField:{value:null},sunMatrix:{value:new T.Matrix4()},shadowsOn:{value:0},rover:{value:new T.Vector4()},walker:{value:V()},grain:{value:tex},luna:{value:planetMap('moon')},craft:{value:V()},burn:{value:0},clock:{value:0}},
 vertexShader:`varying vec3 p,n;
 void main(){p=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform sampler2D depthField;uniform mat4 sunMatrix;uniform float shadowsOn;
 uniform vec4 rover; uniform vec3 walker; uniform sampler2D grain,luna;uniform vec3 craft;uniform float burn,clock;
 varying vec3 p,n;
 float noise(vec2 u){return texture2D(grain,u/512.).r-.5;}
 float segment(vec2 pt,vec2 a,vec2 b){
  vec2 ab=b-a;
  return length(pt-a-ab*clamp(dot(pt-a,ab)/dot(ab,ab),0.,1.));
 }
 void main(){
  vec2 uv=p.xz;float d=length(uv);
  float g=noise(uv*.19)*.17+noise(uv*.81)*.12+noise(uv*3.)*.14+noise(uv*32.)*.31+noise(uv*11.)*.25;
  float albedo=texture2D(luna,vec2(.45,.58)+uv*.00024).r;
  vec2 ridge=vec2(noise(uv*.054),noise(uv*.055+84.));
  ridge+=vec2(noise(uv*.45+2.),noise(uv*.43-8.))*.48;
  vec3 normal=normalize(n+vec3(ridge.x,0.,ridge.y)*(.16+.27*smoothstep(90.,420.,d)));
  // Fine grains and gravel catch grazing sunlight at walking distance.
  float detail=1.-smoothstep(8.,32.,distance(cameraPosition,p));
  if(detail>0.){
   vec2 grit=vec2(noise(uv*7.),noise(uv*8.+13.));
   grit+=vec2(noise(uv*49.),noise(uv*51.+53.))*.54;
   normal=normalize(normal+vec3(grit.x,0.,grit.y)*detail*.21*smoothstep(14.,17.,d));
   g+=detail*(noise(uv*106.)*.27+noise(uv*83.)*.17);
  }
  float sun=dot(normal,normalize(vec3(-.87,.37,-.52)));
  float light=.022+.96*max(sun,0.);
  // Small weathered impact pits, shaded from the same side as the ridges.
  if(d<380.){
   vec2 cell=floor(uv/7.);
   vec2 offset=vec2(noise(cell+7.5),noise(cell+31.5));
   vec2 v=fract(uv/7.)-.5-offset*.45;
   float radius=.06+.2*abs(offset.y);
   float crater=length(v)/radius;
   float wall=smoothstep(.23,.86,crater)*(1.-smoothstep(.86,1.17,crater));
   float ridgeLight=dot(v,vec2(.86,.51))/radius;
   float relief=wall*ridgeLight+.23*exp(-28.*(crater-1.18)*(crater-1.18));
   light+=relief*.33*smoothstep(15.,24.,d)*smoothstep(.05,.52,offset.x)*(1.-smoothstep(180.,380.,d));
   // Paired rover tracks wind from the habitat around the marker lamps.
   float track=abs(abs(uv.x-10.+9.*sin(.046*uv.y+1.4))-1.18);
   float width=clamp(fwidth(uv.x),.015,.2);
   float tread=1.-smoothstep(.13,.19+width,track);
   tread*=smoothstep(18.,27.,d)*smoothstep(-79.,-68.,uv.y)*(1.-smoothstep(-14.,-11.,uv.y));
   light*=1.-tread*(.34+.19*sin(uv.y*20.+track*7.));
  }
  vec2 sunOffset=vec2(2.35,1.4);
  vec2 local=uv-craft.xz-sunOffset*craft.y;
  float penumbra=.075+craft.y*.008;
  float body=segment(local,sunOffset*1.3,sunOffset*11.9);
  float contact=1.-smoothstep(1.45,1.6+penumbra,body);
  contact=max(contact,1.-smoothstep(.5,.7+penumbra,segment(local,sunOffset*12.,sunOffset*14.5)));
  if(length(local)<23.){
   for(int i=0;i<4;i++){
    vec2 foot=vec2(i<2?2.475:-2.475,i%2==0?2.475:-2.475);
    float leg=segment(local,foot,.41*foot+sunOffset*5.55);
    contact=max(contact,1.-smoothstep(.08,.12+penumbra,leg));
    contact=max(contact,1.-smoothstep(.39,.55+penumbra,length(local-foot)));
   }
  }
  light*=1.-.86*contact*(1.-smoothstep(12.,110.,craft.y));
  vec3 rock=vec3(.971,.992,1.04)*light*(.52+g+albedo*.87);
  // Sintered landing surface with inset tile joints, worn paint and nozzle scorch.
  float r=length(uv);
  if(r<16.){
   float aa=clamp(fwidth(r),.018,.55);
   vec2 cell=abs(fract(uv/1.7+.5)-.5);
   float joints=1.-smoothstep(.002,.01+aa*.3,min(cell.x,cell.y));
   float bolt=1.-smoothstep(.009,.022+aa*.15,length(cell-.054));
   float sector=abs(fract(atan(uv.y,uv.x)*1.90986+.5)-.5);
   float outer=1.-smoothstep(.12,.12+aa,abs(r-13.7));
   float inner=1.-smoothstep(.08,.08+aa,abs(r-6.8));
   float ticks=(1.-smoothstep(.02,.02+aa*.18,sector))*smoothstep(9.,9.3,r)*(1.-smoothstep(12.8,13.,r));
   float bars=(1.-smoothstep(.22,.22+aa,min(abs(uv.x),abs(uv.y))))*smoothstep(2.,2.4,r)*(1.-smoothstep(5.,5.2,r));
   vec3 tile=vec3(.31,.36,.407)*(.82+g*.7+.15*noise(floor(uv/1.7)));
   float nozzle=atan(uv.y,uv.x);
   float scour=noise(vec2(nozzle*39.,r*.67))+.4*noise(vec2(nozzle*139.,r*4.));
   tile*=1.+scour*.5*(1.-smoothstep(1.,9.,r));
   float dashed=1.-smoothstep(.009,.016+aa*.18,abs(r-5.94));
   float markers=step(.47,fract(nozzle*15.27887));
   tile=mix(tile,vec3(.94,.99,1.),dashed*markers);
   tile=mix(tile,vec3(1.38,1.48,1.5),max(inner,bars));
   tile=mix(tile,vec3(1.95,.94,.18),max(outer,ticks));
   tile*=light*(1.-joints*.43-.5*bolt*(1.-smoothstep(.04,.15,aa)))*(.47+.53*smoothstep(0.,5.,r+g));
   rock=mix(tile,rock,smoothstep(14.7,15.1,r));
  }
  // Ground contact and shadows track the actual wheels and astronaut.
  vec2 ray=vec2(2.35,1.4);
  vec2 q=uv-rover.xy-ray*.87;
  vec2 car=abs(vec2(dot(q,rover.zw),dot(q,vec2(-rover.w,rover.z))));
  float shade=1.-smoothstep(-.12,.18,max(car.x-1.65,car.y-2.25));
  shade=max(shade,.66*(1.-smoothstep(.8,1.65,length(q+ray*.77))));
  vec2 suit=uv-walker.xy-ray*walker.z;
  float footprint=segment(suit,ray*.12,ray*1.89);
  shade=max(shade,1.-smoothstep(.21,.43,footprint));
  if(shadowsOn>.5){
   vec3 proj=(sunMatrix*vec4(p,1.)).xyz*.5+.5;
   float weight=1.-smoothstep(.38,.495,max(abs(proj.x-.5),abs(proj.y-.5)));
   if(weight>0.){
    float occluded=0.;
    for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
     vec2 at=proj.xy+vec2(float(i)/768.,float(j)/512.);
     occluded+=step(texture2D(depthField,at).r+.00036,proj.z);
    }
    shade=mix(shade,occluded/9.,weight);
   }
  }
  rock*=1.-shade*.85;
  vec2 delta=uv-craft.xz;
  float dust=burn*(1.-smoothstep(0.,19.,craft.y))*(1.-smoothstep(0.,30.,length(delta)));
  // Twin landing lights widen with height. Their cores overlap on approach
  // and separate into two pools of light immediately before contact.
  float height=craft.y+4.;
  vec2 cone=(vec2(abs(delta.x),delta.y)-vec2(1.42+.19*height,-.36*height))/height;
  float beam=exp(-dot(cone,cone)*4.8)*min(.6,22./(height*height));
  rock+=vec3(.69,.84,1.)*beam*(.6+g*.62+rock.g);
  vec2 radial=delta/max(.01,length(delta));
  float stream=noise(radial*61.+length(delta)*.14-clock*1.2);
  rock+=dust*(.19+.23*stream+.14*noise(radial*20.+clock*.6));
  gl_FragColor=vec4(rock,1.);
  #include <colorspace_fragment>
 }`});
 mesh(scene,geo,regolith);
 const stone=new T.IcosahedronGeometry(1,1),amount=3100;
 const vertices=stone.attributes.position;
 for(let i=0;i<vertices.count;i++){
  const x=vertices.getX(i),y=vertices.getY(i),z=vertices.getZ(i);
  const rough=1+.18*Math.sin(x*7+z*4)*Math.cos(y*5-z*2);
  vertices.setXYZ(i,x*rough,y*rough,z*rough);
 }
 stone.computeVertexNormals();
 const rocks=new T.InstancedMesh(stone,new T.MeshStandardMaterial({roughness:1,flatShading:true}),amount);
 const shadows=new T.InstancedMesh(new T.CircleGeometry(1,8),new T.MeshBasicMaterial({color:0x16181d}),amount);
 const m=new T.Object3D(),obstacles=[];
 for(let i=0;i<amount;i++){
  const a=rnd()*tau,r=18+Math.pow(rnd(),2)*450,size=(.12+Math.pow(rnd(),6)*1.35)*Math.min(3.5,r/42);
  const x=Math.sin(a)*r,z=Math.cos(a)*r,y=height(x,z);
  const trackClearance=Math.abs(x-10+9*Math.sin(.046*z+1.4));
  if((z< -52&&z> -88&&Math.abs(x)<43)||(z< -11&&z> -72&&trackClearance<2.35+size)){
   m.scale.setScalar(0);m.updateMatrix();
   rocks.setMatrixAt(i,m.matrix);shadows.setMatrixAt(i,m.matrix);
   continue;
  }
  if(size>.52)obstacles.push({x,z,r:size*.84});
  m.position.set(x,y,z);m.scale.set(size,size*(.4+rnd()*.52),size*.87);
  m.rotation.set(.4*rnd(),a,.48*rnd());m.updateMatrix();rocks.setMatrixAt(i,m.matrix);
  rocks.setColorAt(i,new T.Color().setScalar(.17+.49*rnd()));
  m.position.set(x+size*.83,y+.03,z+.49*size);m.rotation.set(-Math.PI/2,-.54,0,'YXZ');m.scale.set(size*1.86,size*.85,1);
  m.updateMatrix();shadows.setMatrixAt(i,m.matrix);
 }
 scene.add(rocks,shadows);
 // Close-scale debris is drawn in two batches, separate from the large
 // boulders that block movement. Leave the concrete landing pad clear.
 const chips=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshStandardMaterial({roughness:1,flatShading:true}),6800);
 const shade=new T.InstancedMesh(new T.CircleGeometry(1,6),new T.MeshBasicMaterial({color:0x1f2027}),chips.count);
 const palette=new T.Color();
 for(let i=0;i<chips.count;i++){
  const a=rnd()*tau,r=16+74*rnd(),x=Math.sin(a)*r,z=Math.cos(a)*r;
  const y=height(x,z),size=.013+.083*rnd()**3,h=size*(.3+.6*rnd());
  m.position.set(x,y,z);m.rotation.set(.21*rnd(),rnd()*tau,.25*rnd());
  m.scale.set(size,h,.82*size);m.updateMatrix();chips.setMatrixAt(i,m.matrix);
  chips.setColorAt(i,palette.setScalar(.11+.37*rnd()));
  m.position.set(x+h*.8,y+.008,z+h*.49);m.rotation.set(-Math.PI/2,-.54,0,'YXZ');
  m.scale.set(size+h*.8,size*.7,1);m.updateMatrix();shade.setMatrixAt(i,m.matrix);
 }
 scene.add(chips,shade);
 return {...regolith.uniforms,geo,obstacles,datum:(x,z)=>height(x,z,true)};
}
const alloy=c=>new T.MeshStandardMaterial({color:c,metalness:.21,roughness:.59});
function details(scene){
 const parts=[],obj=new T.Object3D(),up=V(0,1,0);
 function beam(a,b,w,col,d=w){
  obj.position.lerpVectors(a,b,.5);obj.quaternion.setFromUnitVectors(up,b.clone().sub(a).normalize());
  obj.scale.set(w,a.distanceTo(b),d);obj.updateMatrix();parts.push([obj.matrix.clone(),new T.Color(col)]);
 }
 const box=(x,y,z,w,h,d,c)=>beam(V(x,y-h/2,z),V(x,y+h/2,z),w,c,d);
 const lamp=new T.MeshBasicMaterial({color:0xbdffff,toneMapped:false});
 const bulb=new T.SphereGeometry(.24,10,6);
 const glow=new T.ShaderMaterial({
  transparent:true,blending:T.AdditiveBlending,depthWrite:false,
  vertexShader:`varying vec2 coord;
   void main(){coord=uv-.5;vec4 centre=modelViewMatrix*vec4(0.,0.,0.,1.);
    centre.xy+=position.xy*clamp(-centre.z*.04,1.4,9.);
    gl_Position=projectionMatrix*centre;}`,
  fragmentShader:`varying vec2 coord;
   void main(){float s=max(0.,1.-length(coord)*2.);
    gl_FragColor=vec4(.28,.92,1.,pow(s,3.));}`
 });
 const halo=new T.PlaneGeometry();
 for(let i=0;i<12;i++){
  const a=tau*i/12,x=15*Math.sin(a),z=15*Math.cos(a);
  box(x,.12,z,.8,.24,.8,dark);box(x,.58,z,.18,1.1,.18,foil);
  mesh(scene,bulb,lamp,x,1.22,z);
  mesh(scene,halo,glow,x,1.22,z);
  beam(V(x,.04,z),V(x+2.8,.04,z+1.6),.13,0x171821,.044);
 }
 // Survey station and photovoltaic collectors beyond the clear zone.
 for(const x of [-37,-26,26,37]){
  box(x,1.35,-60,.33,2.7,.33,steel);
  for(let i=0;i<6;i++){
   const u=x-4.5+i*1.8;
   beam(V(u,1.3,-58),V(u,4.6,-62),1.74,0x284981,.16);
   beam(V(u-.88,1.3,-58),V(u-.88,4.6,-62),.057,0x8096b1,.21);
  }
  for(let i=0;i<=8;i++)box(x,1.36+i*.4125,-57.93-i*.5,10.8,.036,.064,i%4?0x6684ab:white);
  box(x+4,.056,-57,10,.08,6,0x1a1a20);
 }
 const cylinder=new T.CylinderGeometry(2.75,2.75,11,28);
 const windowLight=new T.MeshBasicMaterial({color:0xffdfa5});
 const pane=new T.BoxGeometry(.74,.32,.12);
 for(let i=0;i<3;i++){
  const x=-12+i*12;
  mesh(scene,cylinder,alloy(white),x,3,-79).rotation.z=Math.PI/2;
  box(x,1,-79,12,1.4,5,dark);box(x,3.1,-76.27,9,.82,.19,dark);
  box(x,3.1,-76.16,7,.43,.1,0x356591);
  for(let j=-3;j<=3;j++)if((j+i)%3)mesh(scene,pane,windowLight,x+j,3.1,-76.04);
  for(const sign of [-1,1]){
   box(x+sign*4.36,3,-79,.24,5.62,5.64,foil);
   box(x+sign*3.7,1.4,-76,.36,2.8,.4,steel);
   box(x+sign*3.7,.17,-76,1,.34,1,white);
  }
  for(let k=0;k<6;k++)box(x-3.5+k*1.4,5.73,-79,1.24,.19,1.89,steel);
  box(x,6,-79,4.8,.46,1.3,white);
  for(const j of [-1,1])box(x+j*5,3,-79,.45,5.68,5.66,steel);
  box(x+5,.065,-74,12,.1,6,dark);
 }
 box(18,7,-72,.25,14,.25,white);
 for(const s of [-1,1])beam(V(18+s*3,0,-72),V(18,7,-72),.16,steel);
 for(const x of [-20,21]){
  box(x,3,-36,.16,6,.16,steel);
  for(let j=0;j<3;j++)box(x,2*j+.6,-36,.19,1,.19,foil);
  box(x,6,-36,.8,.45,.55,white);
  mesh(scene,pane,windowLight,x,6,-35.7);
  mesh(scene,halo,glow,x,6,-35.6);
 }
 mesh(scene,new T.SphereGeometry(2.8,30,12,0,tau,0,.97),alloy(white),18,14,-72).rotation.z=2.4;
 for(let i=0;i<4;i++)box(18,6+i*2,-72,.29,.87,.29,0xe14e21);
 const batch=new T.InstancedMesh(new T.BoxGeometry(),alloy(white),parts.length);
 parts.forEach(([m,c],i)=>{batch.setMatrixAt(i,m);batch.setColorAt(i,c);});scene.add(batch);
}

// Thin, ballistic sheets skim outwards under thrust and fall back when
// the engine cuts out. The grains never rise into a cloud above the pilot.
function ejecta(scene){
 const count=4800,data=new Float32Array(count*3);
 for(let i=0;i<count;i++){
  data[3*i]=i*.61803399%1;
  data[3*i+1]=i*.75487767%1;
  data[3*i+2]=i*.56984029%1;
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.BufferAttribute(data,3));
 const uniforms={source:{value:V()},power:{value:0},clock:{value:0},size:{value:0}};
 const mat=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,
  vertexShader:`
   uniform vec3 source;uniform float power,clock,size;
   varying float opacity;
   void main(){
    float a=6.283185*position.x;
    float speed=position.z;
    float age=fract(clock*(.7+.46*speed)+position.y);
    float radius=1.+age*(17.+25.*speed);
    float h=.05+age*(1.-age)*(.47+1.25*speed);
    vec3 pt=source+vec3(cos(a)*radius,h,sin(a)*radius);
    vec4 view=modelViewMatrix*vec4(pt,1.);
    gl_Position=projectionMatrix*view;
    gl_PointSize=clamp(size*(.09+.48*age)/max(.2,-view.z),1.,42.);
    opacity=power*(1.-age)*(.28+.42*speed);
   }`,
  fragmentShader:`varying float opacity;
   void main(){
    float r=length(gl_PointCoord-.5)*2.;
    gl_FragColor=vec4(.85,.84,.82,opacity*max(0.,1.-r*r));
   }`
 });
 const dust=new T.Points(geo,mat);
 dust.frustumCulled=false;scene.add(dust);
 return (m,t,height)=>{
  const tail=m.done&&m.h===0?1-blend(m.time,0,.85):0;
  uniforms.power.value=(1-blend(m.h,1,16))*Math.max(tail*.5,m.thrust*.013);
  dust.visible=uniforms.power.value>.001;
  uniforms.clock.value=t;
  uniforms.source.value.set(m.x,0,m.z);
  uniforms.size.value=height;
 };
}

// Underbody optics, with the four struts and footpads in the camera frame.
function gearRig(scene){
 const rig=new T.Group(),pistons=[];
 const joint=alloy(steel),pad=alloy(foil),seal=alloy(dark),collar=alloy(white);
 const axis=V(0,1,0);
 for(const a of [-1,1])for(const b of [-1,1]){
  const foot=V(a*2.475,.135,b*2.475);
  mesh(rig,new T.CylinderGeometry(.37,.54,.24,32),pad).position.copy(foot);
  mesh(rig,new T.CylinderGeometry(.53,.54,.05,32),seal).position.set(foot.x,.035,foot.z);
  mesh(rig,new T.CylinderGeometry(.3,.34,.05,24),seal).position.set(foot.x,.27,foot.z);
  mesh(rig,new T.SphereGeometry(.176,16,12),joint).position.set(foot.x,.29,foot.z);
  for(let j=0;j<8;j++){
   const angle=j*tau/8;
   mesh(rig,new T.CylinderGeometry(.024,.024,.036,6),collar).position.set(foot.x+.26*Math.sin(angle),.302,foot.z+.26*Math.cos(angle));
  }
  for(const side of [-1,1]){
   const head=V(1.3*a+side*.53,3.5,b*1.3-side*.53*a*b);
   const delta=head.clone().sub(foot);
   const leg=mesh(rig,new T.CylinderGeometry(.09,.1,delta.length(),10),side>0?joint:pad);
   const cuffs=[];
   pistons.push({leg,head,foot,length:delta.length(),cuffs});
   leg.position.lerpVectors(foot,head,.5);
   leg.quaternion.setFromUnitVectors(axis,delta.normalize());
   for(const [pos,len,radius,material] of [[.18,.085,.118,seal],[.22,.055,.124,pad],[.43,.76,.113,collar],[.36,.096,.119,seal],[.51,.12,.12,pad]]){
    const cuff=mesh(rig,new T.CylinderGeometry(radius,radius,len,16),material);
    cuff.position.lerpVectors(foot,head,pos);
    cuff.quaternion.copy(leg.quaternion);
    cuffs.push({cuff,pos});
   }
  }
 }
 const top=V(),direction=V();
 let previous=0;
 rig.userData.compress=stroke=>{
  if(previous===stroke)return;
  previous=stroke;
  for(const {leg,head,foot,length,cuffs} of pistons){
   top.copy(head);top.y-=stroke;
   direction.subVectors(top,foot);
   leg.position.lerpVectors(foot,top,.5);
   leg.scale.y=direction.length()/length;
   leg.quaternion.setFromUnitVectors(axis,direction.normalize());
   for(const {cuff,pos} of cuffs){
    cuff.position.lerpVectors(foot,top,pos);
    cuff.quaternion.copy(leg.quaternion);
   }
  }
 };
 scene.add(rig);return rig;
}

export function lunarView(){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(64,1,.1,24000);
 const target={visible:false,x:0,y:0},point=V();
 const pad=V(),drift=V();
 target.pad=pad;target.drift=drift;
 const lit=new T.DirectionalLight(0xfff6ed,3.9);lit.position.set(-.87,.37,-.52);
 scene.add(lit,new T.HemisphereLight(0x94abd5,0xc2bcc1,.79));
 const ground=landscape(scene);details(scene);
 const explore=expedition(scene,ground);
 const spray=ejecta(scene),gear=gearRig(scene);
 const down=new T.PerspectiveCamera(93,1,.1,2000);
 down.rotation.x=-Math.PI/2;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const viewport=new T.Vector4(),clip=new T.Vector4();
 function downward(renderer,s,ratio){
  const m=s.lunar;
  down.aspect=ratio;
  down.fov=2*Math.atan((m.downView?1.61:1.03)/Math.min(1,ratio))*180/Math.PI;
  // Move the optical centre up with the crosshair to clear the dashboard.
  if(m.downView)down.setViewOffset(ratio,1,0,.08,ratio,1);
  else down.clearViewOffset();
  down.updateProjectionMatrix();
  down.position.set(m.x,m.h+3.65-m.compression,m.z);
  gear.position.set(m.x,m.h,m.z);
  gear.userData.compress(m.compression);
  gear.visible=true;
  renderer.render(scene,down);
  gear.visible=false;
 }
 function monitor(renderer,s){
  const box=s.landingScreen?.getBoundingClientRect();
  if(!box?.width||!box.height)return;
  const test=renderer.getScissorTest();
  renderer.getViewport(viewport);renderer.getScissor(clip);
  // Only shade the pixels behind the recessed video display.
  const canvas=renderer.domElement;
  const x=box.left,y=canvas.clientHeight-box.bottom;
  renderer.setViewport(x,y,box.width,box.height);
  renderer.setScissor(x,y,box.width,box.height);
  renderer.setScissorTest(true);
  if(s.lunar.downView){
   cam.aspect=box.width/box.height;cam.updateProjectionMatrix();
   renderer.render(scene,cam);
  }else downward(renderer,s,box.width/box.height);
  renderer.setViewport(viewport);renderer.setScissor(clip);renderer.setScissorTest(test);
 }
 const sky=mesh(scene,new T.SphereGeometry(15000,64,32),new T.MeshBasicMaterial({side:T.BackSide,map:planetMap('stars_milky_way'),color:0x6a7184,depthWrite:false}));
 sky.renderOrder=-1;sky.rotation.set(.57,1.9,.61);
 const earth=mesh(scene,new T.SphereGeometry(494,96,64),new T.MeshStandardMaterial({map:planetMap('earth'),roughness:1,emissive:0x051123}));
 mesh(earth,new T.SphereGeometry(497,96,64),new T.MeshStandardMaterial({map:planetMap('earth_clouds'),transparent:true,opacity:.75,blending:T.AdditiveBlending}));
 const atmosphere=mesh(earth,new T.SphereGeometry(503,72,48),new T.ShaderMaterial({
  blending:T.AdditiveBlending,transparent:true,depthWrite:false,
  vertexShader:`varying vec3 n,v;
   void main(){
    vec4 eye=modelViewMatrix*vec4(position,1.);
    n=normalMatrix*normal;v=-eye.xyz;
    gl_Position=projectionMatrix*eye;
   }`,
  fragmentShader:`varying vec3 n,v;
   void main(){
    float edge=1.-max(0.,dot(normalize(n),normalize(v)));
    float day=.35+.65*smoothstep(-.45,.85,dot(normalize(n),normalize(mat3(viewMatrix)*vec3(-.87,.37,-.52))));
    gl_FragColor=vec4(.19,.57,1.,pow(edge,4.)*day);
   }`
 }));
 atmosphere.renderOrder=1;
 const ship=makeOrbiter(),root=ship.attitude;
 const supports=[],axis=V(0,1,0),direction=V();
 scene.add(root);
 for(let i=0;i<4;i++){
  const a=(i+.5)*tau/4;
  const at=(r,y)=>V(r*Math.sin(a),y,r*Math.cos(a));
  const foot=at(10,-22.585),legs=[];
  for(const y of [-16,-7]){
   const start=at(4.1,y),end=foot.clone().sub(start);
   const length=end.length();
   const leg=mesh(root,new T.CylinderGeometry(.29,.34,length,12),alloy(y===-7?white:foil));
   legs.push({leg,start,length});
  }
  const shoe=mesh(root,new T.CylinderGeometry(1.1,1.52,.54,16),alloy(foil));
  shoe.position.copy(foot);
  supports.push({shoe,legs});
 }
 function render(renderer,s,aspect){
  const m=s.lunar,p=s.photo,t=s.time;
  const f=blend(m.h,0,32),high=blend(m.h,98,610);
  const walking=m.surface?.active,steady=s.steady||reduce.matches;
  m.rocks=ground.obstacles;
  root.visible=Boolean(s.exterior||walking);
  cam.aspect=aspect;cam.fov=(aspect<.8?78:65)/(p?.zoom||1);cam.updateProjectionMatrix();
  if(s.exterior||walking){
   const trackPad=p?0:f*(1-high);
   const yaw=(p?.yaw||0)+.55,el=T.MathUtils.clamp(.36+f*.31+trackPad*.3+(p?.pitch||0),Math.max(-.65,Math.asin(-Math.min(.65,(m.h+6)/55))),1.4);
   const radius=Math.max(34,24/aspect)+trackPad*25;
   cam.position.set(Math.sin(yaw)*Math.cos(el),Math.sin(el),Math.cos(yaw)*Math.cos(el)).multiplyScalar(radius);
   cam.position.y=Math.max(cam.position.y,-m.h-6);
   cam.position.add(V(m.x,m.h+8,m.z));
   cam.lookAt(m.x,m.h+8+f*1.6-trackPad*9,m.z);
   ship.lander(m,cam,t);
   for(const {shoe,legs} of supports){
    shoe.position.y=-22.585+m.compression/.35;
    for(const {leg,start,length} of legs){
     direction.subVectors(shoe.position,start);
     leg.position.lerpVectors(start,shoe.position,.5);
     leg.scale.y=direction.length()/length;
     leg.quaternion.setFromUnitVectors(axis,direction.normalize());
    }
   }
  }else{
   const contact=m.done&&m.h===0;
   const settling=contact?Math.exp(-m.time*5):0;
   const impact=steady?0:settling*2.5*m.contactForce*Math.sin(m.time*18);
   const tremor=steady?0:m.thrust*.000024;
   const lean=steady?0:m.done?settling:m.phase==='final'?1:0;
   // Fixed forward seat, independent of the pad. Preserve the horizon as
   // the landing zone moves below the sill and onto the belly camera.
   const tilt=steady?.29:.256+.066*blend(m.h,0,48)+.048*high;
   cam.fov=aspect<.85?84:76;cam.updateProjectionMatrix();
   cam.position.set(m.x,m.h+11.9-m.compression-.08*impact,m.z-1.3);
   cam.rotation.set(-tilt+m.lookY+lean*m.nod+.016*impact+tremor*Math.sin(58*t),
    m.lookX,lean*m.bank+.008*impact+tremor*Math.sin(32*t),'YXZ');
  }
  const overhead=explore(s,cam,aspect,root,renderer);
  sky.position.copy(cam.position);
  earth.position.copy(cam.position).add(V(Math.min(3740,aspect*2240),1330,-8600));earth.rotation.set(.3,t*.001+1.2,.36);
  ground.clock.value=t;ground.craft.value.set(m.x,m.h,m.z);ground.burn.value=m.thrust*.01;
  spray(m,t,renderer.domElement.height);
  gear.visible=false;
  if(!walking&&!s.exterior&&m.downView){
   downward(renderer,s,aspect);
   pad.set(0,0,0).project(down);
   drift.set(m.x+2*m.vx,0,m.z+2*m.vz).project(down);
  }else renderer.render(scene,overhead||cam);
  point.set(0,.4,0).project(cam);
  target.visible=m.h>110&&(s.exterior||!m.downView)&&point.z>0&&point.z<1&&Math.abs(point.x)<.67&&point.y<.34&&point.y>-.44;
  target.x=50+point.x*50;
  target.y=50-point.y*50;
  return target;
 }
 return {render,cam,monitor};
}
