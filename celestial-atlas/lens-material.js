import {atmosphereGLSL,weatherColour} from './weather.js';
import {terrain} from './lens-math.js';
import * as T from 'three';
import {noiseGLSL} from './visual-detail.js';

const constants=`
uniform mat3 frame;
uniform sampler2D albedo,grid,clouds;
uniform float time,hasGrid,relief,sunAngle,veil,span,offset;
uniform int kind;
bool deck(){return kind>=5||(kind==2&&veil>.5);}
varying vec3 local,dir;
varying float lift;
vec2 sphereUV(vec3 d){
 return vec2(fract(atan(d.z,-d.x)*.159154943+.9999999),.5+asin(clamp(d.y,-1.,1.))*.318309886);
}
`;
// This grid is denser around the selected location. Elevations are exaggerated.
const vertex=constants+noiseGLSL+atmosphereGLSL+`
void main(){
 vec2 p=position.xy;
 vec3 d=normalize(vec3(p*(.195+5.5*dot(p,p)),1.));
 dir=frame*d;
 vec2 uv=sphereUV(dir);
 lift=0.;
 if(deck()){
  vec3 q=displacedCloud(dir,time);
  float h=noise3(q*vec3(40.,130.,40.));
  lift=.09*(h-.5)+.045*(noise3(q*180.+h*3.)-.5);
 }else if(hasGrid>.5){
  lift=texture2D(grid,vec2(uv.x,1.-uv.y)).r*span+offset;
 }
 lift*=relief;
 local=d*(42.+lift)-vec3(0.,0.,42.);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(local,1.);
}`;
const fragment=constants+noiseGLSL+atmosphereGLSL+weatherColour+`
uniform sampler2D dark,basalt;

void main(){
 vec3 d=normalize(dir);
 vec3 radial=normalize(local+vec3(0.,0.,42.));
 vec3 eye=normalize(cameraPosition-local);
 float edge=1.-max(0.,dot(eye,radial));
 vec3 n=normalize(cross(dFdx(local),dFdy(local)));
 if(dot(n,radial)<0.)n=-n;
 // Light smooth vapour on the sphere, independent of mesh tessellation.
 if(deck())n=radial;
 vec2 uv=sphereUV(d);
 vec3 light=vec3(-.980581*cos(sunAngle),.196116*cos(sunAngle),sin(sunAngle));
 float incidence=dot(radial,light),visibility=1.;
 // Central differences on the elevation raster avoid flat-shaded mesh triangles.
 if(hasGrid>.5&&!deck()){
  vec2 g=vec2(uv.x,1.-uv.y);
  vec2 dx=vec2(.00028,0.),dy=vec2(0.,.00056);
  float h=span*relief/.1478;
  float east=(texture2D(grid,g+dx).r-texture2D(grid,g-dx).r)*h/max(.08,length(d.xz));
  float north=(texture2D(grid,g-dy).r-texture2D(grid,g+dy).r)*h;
  vec3 e=normalize(vec3(d.z,0.,-d.x)),up=cross(d,e);
  n=normalize(radial-(east*e+north*up)*frame);
  // Trace toward the key light in the local tangent plane for soft ridge shadows.
  vec3 worldLight=frame*light;
  vec2 march=vec2(dot(worldLight,e)/max(.08,length(d.xz)),-dot(worldLight,up)*2.)/263.89;
  float origin=texture2D(grid,g).r;
  float stepSize=.062;
  for(int i=0;i<8;i++){
   float obstruction=(texture2D(grid,g+march*stepSize).r-origin)*h*.1478;
   float rayHeight=stepSize*(incidence+stepSize/84.);
   visibility=min(visibility,1.-.83*smoothstep(.002,.012+.12*stepSize,obstruction-rayHeight));
   stepSize*=1.55;
  }
 }
 vec3 col;
 float t=time*.065;
 if(kind==0){
  vec3 f=d*116.;
  float hot=fbm3(f+vec3(t,-t,t));
  float stream=fbm3(f*2.9+2.8*hot+vec3(t*.7,t,0.));
  float cell=noise3(f*6.+2.*stream+vec3(0.,t,t));
  float textureGain=.52+texture2D(albedo,uv).r*.76;
  float plasma=(hot*.61+stream*.31+cell*.28)*textureGain;
  col=mix(vec3(.09,.005,.002),vec3(1.17,.15,.008),smoothstep(.23,.86,plasma));
  col+=vec3(.85,.79,.37)*smoothstep(.7,1.22,plasma);
  col*=1.-.42*edge;
 }else{
  vec3 a;
  if(deck()){
   a=atmosphere(d,uv,frame*light);
  }else{
   if(kind==1)uv.x=fract(uv.x+.5);
   a=texture2D(albedo,uv).rgb;
   if(kind==1){
    float luma=dot(a,vec3(.25,.64,.11));
    a=mix(a,vec3(luma),.42)*vec3(1.27,1.18,1.11)+.023;
   }
   if(kind==2){
    // Radar heights control the surface palette, independently of the cloud map.
    float h=texture2D(grid,vec2(uv.x,1.-uv.y)).r;
    float rock=fbm3(d*113.);
    a=mix(vec3(.22,.071,.022),vec3(.89,.51,.21),smoothstep(.11,.75,h));
    a*=.61+.84*rock;
    if(hasGrid<.5)a=texture2D(basalt,uv).rgb;
   }
   if(kind==4)a*=vec3(1.16,1.22,1.38);
   float grit=fbm3(d*402.);
   a*=.79+.45*grit;
   if(kind==3){
    float water=smoothstep(.017,.085,a.b-a.r)*smoothstep(.003,.06,a.b-a.g);
    a=mix(a,a*vec3(.49,.74,.99)+vec3(.005,.021,.05),water);
    float glint=pow(max(0.,dot(radial,normalize(eye+light))),112.);
    a+=water*glint*(.1+.74*grit);
    vec2 cuv=uv-vec2(time*.00048+.012,0.);
    float shadow=texture2D(clouds,cuv+vec2(.0009,-.0006)).r;
    a*=1.-.52*shadow*veil;
   }
  }
  float alight=max(0.,dot(light,n));
  float localLight=smoothstep(-.18,.09,incidence);
  float day=smoothstep(-.32,.33,incidence);
  vec3 sunlight=mix(vec3(1.96,.72,.37),vec3(1.43,1.37,1.28),smoothstep(.01,.44,incidence));
  col=a*(mix(vec3(.008,.014,.035),vec3(.10,.13,.18),day)+sunlight*alight*localLight*visibility);
  if(kind==3)col+=texture2D(dark,uv).rgb*vec3(2.7,1.91,1.32)*(1.-localLight);
  float haze=kind==1?0.:kind==4?.35:kind==3?.8:kind==2?.89:.58;
  vec3 tint=kind==4?vec3(1.,.34,.15):kind==2||kind==6?vec3(1.,.7,.4):vec3(.24,.51,.95);
  if(kind==3||kind==4)tint=mix(vec3(1.,.31,.085),tint,smoothstep(.0,.31,abs(incidence)));
  col=mix(col,tint,haze*pow(edge,2.75)*(.06+.90*localLight));
 }
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
}`;
const datasets=new Map();
async function bytesFor(name,expected){
 const res=await fetch('./assets/'+name+'.bin');
 if(!res.ok)throw Error('Elevation unavailable');
 const raw=new Uint8Array(await res.arrayBuffer());
 const bytes=raw[0]===31&&raw[1]===139?new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()):raw;
 if(bytes.length!==expected)throw Error('Incomplete grid');
 return bytes;
}
async function gridFor(id){
 if(!datasets.has(id))datasets.set(id,(async()=>{
  const bytes=await bytesFor(id+'-relief',4096*2048);
  const gaps=id==='venus'?await bytesFor('venus-gaps',4096*2048/8):null;
  const tex=new T.DataTexture(bytes,4096,2048,T.RedFormat);
  tex.wrapS=T.RepeatWrapping;tex.magFilter=tex.minFilter=T.LinearFilter;tex.needsUpdate=true;
  return {tex,gaps};
 })());
 return datasets.get(id);
}
export function lensSurface(globe,id,state,onGrid){
 const src=globe.ball.material.uniforms;
 const data=terrain[id];
 const uniforms={...state,span:{value:data?.lift||0},offset:{value:data?data.base*data.lift/(255*data.step):0},albedo:src.world,dark:src.night,clouds:src.clouds,basalt:src.basalt,kind:src.kind,grid:{value:null},hasGrid:{value:0}};
 if(data)gridFor(id).then(({tex,gaps})=>{uniforms.grid.value=tex;uniforms.hasGrid.value=1;onGrid(tex.image.data,gaps);}).catch(()=>onGrid(false));
 const steps=innerWidth<760?256:416;
 const surface=new T.Mesh(new T.PlaneGeometry(2,2,steps,steps),new T.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,uniforms}));
 // A separate rotating layer gives clouds parallax above the landscape.
 if(id==='earth'){
  const sky=new T.Mesh(new T.SphereGeometry(42.47,216,128),new T.ShaderMaterial({
   uniforms,transparent:true,depthWrite:false,
   vertexShader:constants+`
   void main(){
    local=position-vec3(0.,0.,42.);
    dir=frame*normalize(position);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(local,1.);
   }`,
   fragmentShader:constants+noiseGLSL+`

   void main(){
    if(veil<.5)discard;
    vec3 d=normalize(dir);
    vec2 q=sphereUV(d)-vec2(time*.00048+.012,0.);
    float detail=noise3(d*640.+vec3(time*.031,0.,0.));
    float moisture=texture2D(clouds,q+.00061*(detail-.5)).r;
    vec3 normal=normalize(local+vec3(0.,0.,42.));
    float sun=dot(normal,vec3(-.980581*cos(sunAngle),.196116*cos(sunAngle),sin(sunAngle)));
    float phase=smoothstep(-.23,.32,sun);
    float alpha=clamp(moisture*(1.04+.57*detail),0.,.96);
    vec3 c=mix(vec3(.015,.027,.066),vec3(.94,.97,1.)*(.81+.4*detail),phase);
    c*=mix(vec3(1.12,.42,.18),vec3(1.),smoothstep(.0,.45,abs(sun)));
    gl_FragColor=vec4(c,alpha);
    #include <colorspace_fragment>
   }`
  }));
  sky.frustumCulled=false;sky.renderOrder=2;surface.add(sky);
 }
 if(['venus','jupiter','saturn','uranus','neptune'].includes(id)){
  const vapour=new T.Mesh(new T.SphereGeometry(42.22,224,128),new T.ShaderMaterial({
   uniforms,transparent:true,depthWrite:false,
   vertexShader:constants+`
   void main(){
    local=position-vec3(0.,0.,42.);
    dir=frame*normalize(position);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(local,1.);
   }`,
   fragmentShader:constants+noiseGLSL+atmosphereGLSL+`
   void main(){
    if(veil<.5)discard;
    vec3 p=normalize(dir);
    float fog=highCloud(p,time*1.23);
    if(fog<.015)discard;
    vec3 radial=normalize(local+vec3(0.,0.,42.));
    vec3 sun=vec3(-.980581*cos(sunAngle),.196116*cos(sunAngle),sin(sunAngle));
    float light=smoothstep(-.14,.6,dot(sun,radial));
    float fine=noise3(p*1560.+time*.023);
    vec3 color=kind==2||kind==6?vec3(1.,.89,.68):kind==5?vec3(1.,.93,.82):vec3(.82,.94,1.);
    float strength=kind==8?.88:kind==7?.29:kind==6?.36:.54;
    color*=mix(vec3(.028,.03,.05),vec3(.84+.28*fine),light);
    gl_FragColor=vec4(color,strength*fog);
    #include <colorspace_fragment>
   }`
  }));
  vapour.frustumCulled=false;vapour.renderOrder=2;surface.add(vapour);
 }
 surface.frustumCulled=false;
 return surface;
}
