import * as THREE from 'three';
import {noiseGLSL} from './visual-detail.js';

// Rotation periods in hours (NASA Planetary Fact Sheet). The direction follows
// the tilted north axis. Venus and Uranus already have tilts greater than 90°.
export const dayHours = { sun:609.12, mercury:1407.6, venus:5832.5, earth:23.934,
  mars:24.623, jupiter:9.925, saturn:10.7, uranus:17.24, neptune:16.11 };
const idList=Object.keys(dayHours);
const highMaps={earth:'8k_earth_daymap.jpg',saturn:'8k_saturn.jpg',jupiter:'8k_jupiter.jpg',
  mars:'8k_mars.jpg',mercury:'8k_mercury.jpg',venus:'4k_venus_atmosphere.jpg'};

// Only the current close-up gets a high-resolution texture. Keep the small
// map live until decoding finishes. Never retain a superseded GPU allocation.
let request;
let hd=null;
export function releaseCloseup() {
  request?.abort();
  request=null;
  if(hd){ hd.texture.dispose();hd.bitmap.close();hd=null; }
}
async function enhance(id,uniform){
  releaseCloseup();
  if (!highMaps[id] || navigator.connection?.saveData || !window.createImageBitmap) return;
  const compact=innerWidth<760 && !(navigator.deviceMemory>=6);
  if (compact && (id==='mars'||id==='mercury'))return;
  const pending=new AbortController();
  request=pending;
  try{
    const res=await fetch('./assets/worlds/'+highMaps[id],{signal:pending.signal});
    if(!res.ok)return;
    const width=compact?2048:innerWidth<760?4096:(navigator.deviceMemory>=8&&id!=='venus'?8192:4096);
    const bitmap=await createImageBitmap(await res.blob(),{imageOrientation:'flipY',resizeWidth:width,resizeQuality:'high'});
    if(request!==pending){bitmap.close();return;}
    const texture=new THREE.Texture(bitmap);
    texture.colorSpace=THREE.SRGBColorSpace;
    texture.wrapS=THREE.RepeatWrapping;
    texture.anisotropy=4;
    texture.needsUpdate=true;
    hd={texture,bitmap};
    uniform.value=texture;
  }catch(err){if(err.name!=='AbortError')console.warn('Standard surface map in use',id);}
}
const vertex=`
 uniform float worldScale;
 varying vec3 point;
 varying vec3 eye;
 varying vec3 N;
 varying vec2 uv0;
 void main(){
   vec4 p=modelMatrix*vec4(position,1.);
   point=(p.xyz-modelMatrix[3].xyz)/worldScale;
   eye=cameraPosition-p.xyz;
   N=normalize(vec3(vec4(normalMatrix*normal,0.)*viewMatrix));
   uv0=uv;
   gl_Position=projectionMatrix*viewMatrix*p;
 }`;
const shared=`
 varying vec3 point,eye,N;
 varying vec2 uv0;
 uniform vec3 lightDir,axis,hue;
 uniform int kind;
 uniform float tick,turn,gasPhase,veil,shape,age,radial;
 uniform sampler2D rings;
 const float R=42.;
 vec4 ice(float radius){
   float t=(radius-1.21)/1.12;
   vec4 band=texture2D(rings,vec2(clamp(t,.001,.999),.5));
   band.a*=smoothstep(0.,.02,t)*(1.-smoothstep(.99,1.,t));
   return band;
 }
 float gaussian(float x,float w){return exp(-x*x/(w*w));}
`;
const surface=shared+noiseGLSL+`
 uniform sampler2D world,clouds,night,basalt;
 uniform vec4 satellite[4];
 void main(){
  vec3 n=normalize(N),v=normalize(eye),l=lightDir;
  vec2 uv=uv0-vec2(turn,0.);
  if(kind==1)uv.x=fract(uv.x+.5); // Mercury albedo begins at the prime meridian.
  float lat=uv0.y-.5;
  float mu=max(0.,dot(n,v));
  float direct=dot(n,l);
  vec3 c;
  if(kind==0){
    float cell=noise3(n*146.+tick*.1);
    float plasma=fbm3(n*23.+vec3(tick*.038,0.,0.));
    vec3 photosphere=texture2D(world,uv+vec2(.003*plasma,.001*cell)).rgb;
    c=(photosphere*vec3(1.65,1.04,.54)+vec3(.55,.12,.008)*plasma)*(.64+.56*cell)*(.45+.68*pow(mu,.5));
    float giant=smoothstep(5.,7.45,age);
    float rolling=fbm3(n*7.3+vec3(tick*.04,0.,tick*.05));
    c*=mix(vec3(1.),vec3(1.2,.27,.105)*(.47+1.04*rolling),giant);
    if(age>7.64){
      float cooling=clamp(log(1.+max(0.,age-8.))*.202,0.,1.);
      vec3 dwarf=mix(vec3(1.24,1.8,2.2),vec3(.022,.068,.14),cooling)*(.35+.63*mu)*(.92+.11*plasma);
      c=mix(c,dwarf,smoothstep(7.68,7.95,age));
    }
  }else{
    float turbulence=0.;
    if(kind>=5 || kind==2){
      float freq=kind==5?99.:kind==6?158.:43.;
      float belt=sin(freq*lat+sin(lat*41.));
      float shear=sin(gasPhase*1.35+lat*22.)*.0036;
      uv.x+=shear*belt;
      turbulence=fbm3(vec3(dot(n,vec3(cos(turn*6.283),0.,-sin(turn*6.283)))*36.+gasPhase*.18, dot(n,axis)*172.,n.z*36.));
      uv.y+=(turbulence-.5)*.0024;
      if(kind==2)uv.x-=.018*sin(gasPhase+lat*4.);
    }
    vec3 a=texture2D(world,uv).rgb;
    if(kind==1 || kind==4){
      // Use fine albedo gradients as a relief cue, without treating these
      // maps as measured elevations.
      float h=dot(a,vec3(.28,.55,.17));
      vec3 sx=dFdx(point),sy=dFdy(point);
      vec3 tx=cross(sy,n),ty=cross(n,sx);
      float d=dot(sx,tx);
      vec3 bump=(tx*dFdx(h)+ty*dFdy(h))*sign(d)/max(.00001,abs(d));
      n=normalize(n-clamp(bump,-1.5,1.5)*(kind==1?.071:.064)*smoothstep(.006,.24,direct));
      if(kind==4) a*=vec3(1.08,1.18,1.29);
    }
    if(kind==2) a=mix(texture2D(basalt,uv0-vec2(turn,0.)).rgb,a,veil);
    if(kind==5 || kind==6){
      a=max(vec3(.001),(a-.29)*(kind==5?1.16:1.38)+.29);
      a*=.89+.20*turbulence;
    }
    if(kind==7 || kind==8){
      float strip=.5+.5*sin(59.*lat+2.9*turbulence);
      a*=.87+.19*turbulence+.11*strip;
      float cloud=pow(smoothstep(.55,.87,turbulence),3.)*gaussian(abs(lat)-.16,.043);
      a+=vec3(.27,.47,.55)*cloud*(kind==7?.22:.65);
    }
    float light=pow(max(0.,dot(n,l)),.79)*smoothstep(-.06,.09,direct);
    if(kind==6 && veil>.5){
      float inter=-dot(point,axis)/max(.0001,abs(dot(l,axis)))*sign(dot(l,axis));
      if(inter>0.)light*=1.-.88*ice(length(point+inter*l)/R).a;
    }
    // Soft projected shadows in the displayed geometry, not an eclipse calendar.
    for(int m=0;m<4;m++){
      vec3 delta=satellite[m].xyz-point;
      float size=satellite[m].w;
      if(size>0.&&dot(delta,l)>0.)light*=.055+.945*smoothstep(size*.68,size*1.14,length(cross(delta,l)));
    }
    vec3 indirect=vec3(.0022,.004,.009);
    float shine=0.;
    if(kind==3){
      vec2 cuv=uv-vec2(.005*sin(gasPhase*.3)+.012,0.);
      float occlusion=texture2D(clouds,cuv+vec2(-.0014,.0009)).r;
      float cover=clamp(texture2D(clouds,cuv).r*1.4,0.,1.)*veil;
      float water=smoothstep(.013,.085,a.b-a.r)*smoothstep(.003,.06,a.b-a.g);
      a=mix(a,a*vec3(.58,.84,1.1)+vec3(.002,.013,.039),water);
      a*=1.-.66*occlusion*veil;
      
      shine=water*(1.-cover)*pow(max(0.,dot(n,normalize(l+v))),105.)*.36;
      c=texture2D(night,uv).rgb*(1.-smoothstep(-.35,.02,direct))*(1.-.73*cover)*vec3(3.85,2.78,1.65)*veil;
    }else c=vec3(0.);
    c+=a*(indirect+light*vec3(1.34,1.30,1.25))+shine*light;
    float rim=pow(1.-mu,3.);
    float twilight=gaussian(direct,.095);
    float haze=kind==3?.64:kind==4?.23:kind==1?.015:.32;
    c+=hue*haze*rim*(.08+1.15*smoothstep(-.16,.55,direct));
    if(kind==3 || kind==4) c+=vec3(.38,.105,.023)*twilight*(.08+rim*.51);
    c+=vec3(.01,.016,.025)*rim;
  }
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`;
const cloudsLayer=shared+`
 uniform sampler2D clouds;
 void main(){
   vec3 n=normalize(N);
   vec2 uv=uv0-vec2(turn+.005*sin(gasPhase*.3)+.012,0.);
   float cloud=texture2D(clouds,uv).r;
   float lambert=dot(n,lightDir);
   float sunset=gaussian(lambert,.098);
   vec3 color=vec3(.018,.025,.051)+vec3(1.24,1.25,1.3)*pow(max(0.,lambert),.78)
     +vec3(.28,.10,.042)*sunset;
   gl_FragColor=vec4(color,min(1.,1.45*cloud)*veil);
   #include <colorspace_fragment>
 }`;
const ring=shared+`
 void main(){
   float r=length(point)/R;
   vec4 band=ice(r);
   float az=atan(uv0.x-.5,uv0.y-.5)+tick*.26/pow(r,1.5);
   float strand=.94+.035*sin(r*975.)+.03*cos(r*1362.);
   float width=fwidth(az)*25.;
   float chunks=.96+.04*cos(az*47.+sin(r*177.))*(1.-smoothstep(.15,1.,width));
   float radial=1.-.77*gaussian(r-2.035,.017);
   float opacity=pow(band.a,.81)*radial;
   vec3 tint=mix(vec3(.94,.88,.75),band.rgb,.73);
   if(kind==7){
     opacity=.50*gaussian(r-2.01,.008)+.28*gaussian(r-1.89,.005)+.18*gaussian(r-1.79,.012)+.11*gaussian(r-1.68,.019)+.12*gaussian(r-1.95,.004);
     tint=vec3(.63,.76,.79);
   }else if(kind==8){
     opacity=.23*gaussian(r-2.54,.009)+.12*gaussian(r-2.15,.018)+.095*gaussian(r-2.30,.024);
   }else if(kind==5)opacity=.10*gaussian(r-1.8,.072)+.045*gaussian(r-1.66,.16);
   float t=max(0.,-dot(point,lightDir));
   float lit=smoothstep(39.,43.,length(point+t*lightDir));
   vec3 col=tint*mix(vec3(.025,.037,.061),vec3(1.16,1.08,1.),lit)*strand*chunks;
   gl_FragColor=vec4(col,opacity);
   #include <colorspace_fragment>
 }`;
const glow=shared+noiseGLSL+`
 uniform float worldScale;
 void main(){
   vec3 v=normalize(eye),n=normalize(N);
   // Transform both vectors into the reference sphere before measuring
   // the distance to the limb, including the flatter polar radii.
   vec3 p=point+axis*dot(point,axis)*(1./shape-1.);
   vec3 ray=normalize(v+axis*dot(v,axis)*(1./shape-1.));
   float r=length(cross(p,ray))/(R*radial);
   float g=dot(n,lightDir);
   float b=max(0.,r-1.);
   // Suppress tangencies behind the eye when inside the atmosphere.
   vec3 observer=p+(eye+axis*dot(eye,axis)*(1./shape-1.))/worldScale;
   if(kind==0){
     float threads=fbm3(normalize(point+v*dot(-point,v))*15.+vec3(0.,tick*.045,0.));
     float ray=pow(threads,2.)*2.+.2;
     vec3 shade=mix(vec3(1.,.51,.14),vec3(1.,.21,.065),smoothstep(5.,7.45,age));
     shade=mix(shade,vec3(.34,.70,1.),smoothstep(7.68,7.95,age));
     gl_FragColor=vec4(shade,exp(-b*9./ray)*.86*(1.-smoothstep(1.28,1.54,r)));
   }else{
     float sun=smoothstep(-.42,.38,g);
     float dense=kind==3?1.:kind==4?.27:kind==2?.62:.47;
     float falloff=exp(-b*(kind==3?79.:110.))*(1.-smoothstep(.035,.075,b));
     gl_FragColor=vec4(hue,dense*falloff*(.018+sun*.8)*smoothstep(-.02,.07,dot(normalize(observer),ray)));
   }
 }`;

function prominences(){
 const group=new THREE.Group();
 for(let i=0;i<20;i++){
   const a=i*2.39996, lean=Math.sin(i*4.7);
   const radius=1.1+2.8*(.5+.5*lean);
   const arc=[];
   for(let j=0;j<=40;j++){
     const t=Math.PI*j/40;
     arc.push(new THREE.Vector3(radius*Math.cos(t),radius*1.64*Math.sin(t)-.25,.38*Math.sin(3*t)));
   }
   const loop=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(arc),40,.126,6,false),
     new THREE.MeshBasicMaterial({color:0xff7c29,transparent:true,opacity:.72,depthWrite:false,blending:THREE.AdditiveBlending}));
   const mount=new THREE.Group();
   mount.rotation.set(.45*lean,i%3===1?1.55:.19,a,'ZXY');
   loop.position.y=42;
   loop.rotation.y=lean*.74;
   mount.add(loop);group.add(mount);
 }
 return group;
}
export function createGlobe(map,hero=true,flightID=null){
 const model=new THREE.Group();
 const uniforms={worldScale:{value:1},satellite:{value:Array.from({length:4},()=>new THREE.Vector4(0,0,0,0))},age:{value:0},radial:{value:1},shape:{value:1},world:{value:null},clouds:{value:null},
   rings:{value:null},night:{value:null},
   basalt:{value:null},lightDir:{value:new THREE.Vector3()},
   axis:{value:new THREE.Vector3()},hue:{value:new THREE.Color()},kind:{value:0},
   tick:{value:0},turn:{value:0},veil:{value:1},gasPhase:{value:0}};
 function mesh(geometry,fragmentShader,opts={}){
   const obj=new THREE.Mesh(geometry,new THREE.ShaderMaterial({uniforms,vertexShader:vertex,fragmentShader,...opts}));
   model.add(obj);
   return obj;
 }
 const ball=mesh(new THREE.SphereGeometry(42,flightID?120:192,flightID?80:112),surface);
 const belt=mesh(new THREE.RingGeometry(42*1.2,42*2.63,512),ring,
   {transparent:true,side:THREE.DoubleSide,depthWrite:false,forceSinglePass:true});
 belt.rotation.x=-Math.PI/2;
 const aura=mesh(new THREE.SphereGeometry(42,144,96),glow,
   {transparent:true,blending:THREE.AdditiveBlending,side:THREE.BackSide,depthWrite:false});
 const clouds=mesh(new THREE.SphereGeometry(42.105,160,100),cloudsLayer,{transparent:true,depthWrite:false});
 clouds.scale.y=.997;
 const arcs=flightID&&flightID!=='sun'?new THREE.Group():prominences();model.add(arcs);
 let body,elapsed=0;
 function setSun(deg){
   const a=THREE.MathUtils.degToRad(deg);
   uniforms.lightDir.value.set(-Math.sin(a),.135,Math.cos(a)).normalize();
 }
 function select(next){
   body=next;
   const id=body.id,k=idList.indexOf(id);
   const flatten=[1,1,1,.997,.994,.935,.902,.977,.983][k];
   const elev=id==='saturn'?.235:id==='uranus'?.27:.07;
   model.rotation.set(elev,0,THREE.MathUtils.degToRad(body.tilt),'ZXY');
   uniforms.axis.value.set(0,1,0).applyQuaternion(model.quaternion);
   uniforms.world.value=map(id);
   // Extra maps load with the world that uses them.
   if(id==='earth'){uniforms.clouds.value=map('earth_clouds');uniforms.night.value=map('2k_earth_nightmap');}
   if(id==='venus')uniforms.basalt.value=map('2k_venus_surface');
   if(k>=5)uniforms.rings.value=map('8k_saturn_ring_alpha');
   if(id!=='sun'&&!flightID)enhance(id,uniforms.world);
   uniforms.kind.value=k;
   uniforms.turn.value=id==='earth'?-.417:id==='jupiter'?-.078:-.13;
   uniforms.gasPhase.value=0;uniforms.tick.value=0;
   uniforms.veil.value=1;
   uniforms.hue.value.set(({earth:0x448bff,mars:0xff9160,neptune:0x578fff,venus:0xffca80})[id]||body.color);
   setSun(hero?defaultLight(id):48);
   uniforms.shape.value=flatten;ball.scale.y=flatten;
   ball.userData.body=id;
   clouds.visible=k===3;belt.visible=k>=5;
   aura.visible=k!==1;
   aura.scale.setScalar(k===0?1.54:1.075);
   aura.scale.y*=flatten;
   arcs.visible=k===0;
   elapsed=0;
 }
 function spin(delta,mode='cinematic'){
   if(!body)return;
   const speed=mode==='physical'?1/dayHours[body.id]:1/({mercury:77,venus:99,earth:68,mars:69,jupiter:38,saturn:42,uranus:55,neptune:49,sun:98}[body.id]);
   elapsed+=delta;
   uniforms.tick.value=elapsed;
   uniforms.turn.value=(uniforms.turn.value+delta*speed)%1;
   uniforms.gasPhase.value+=delta*(mode==='physical'?.05:.33);
   if(arcs.visible){
     arcs.rotation.y=elapsed*.035;
     arcs.children.forEach((g,i)=>{
       const p=.5+.5*Math.sin(elapsed*.48+i);
       g.children[0].scale.y=.15+p;
       g.children[0].material.opacity=p*.74;
     });
   }
 }
 function reveal(enabled){
   if(body.id==='earth'||body.id==='venus')uniforms.veil.value=enabled?1:0;
   else if(body.id==='sun')arcs.visible=enabled;
   else if(uniforms.kind.value>=5){belt.visible=enabled;uniforms.veil.value=enabled?1:0;}
 }
 function evolve(years,phase=0){
   const a=years/1e9;
   const rgb=THREE.MathUtils.smoothstep(a,5,7.48);
   const shrink=THREE.MathUtils.smoothstep(a,7.60,7.89);
   const eject=THREE.MathUtils.smoothstep(phase,0,.16)*(1-THREE.MathUtils.smoothstep(phase,.74,1));
   const radius=(1+rgb*.24)*(1-shrink)+(.31-.245*eject)*shrink;
   model.scale.setScalar(radius);
   uniforms.radial.value=radius;
   uniforms.age.value=a;
   arcs.visible=a<7.68;
 }
 return {model,ball,belt,select,spin,setSun,reveal,evolve,masks:uniforms.satellite.value,sun:uniforms.lightDir};
}
export const defaultLight=id=>({earth:81,saturn:60,mercury:72,mars:61,venus:55,uranus:56,neptune:51,jupiter:53})[id]||55;

