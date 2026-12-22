import * as T from 'three';
import {launchSite} from './launch-site.js';
import {blend} from './ascent.js';
import {planetMap} from './planetarium.js';

// The sky pass uses kilometre coordinates. Trace a shell above the curved
// Earth, with the local launch site rendered separately at metre precision.
const skyShader=`
uniform sampler2D grain,galaxy;
uniform float sunset,night;
uniform mat3 attitude;
uniform vec2 fov,eyeOffset;
uniform float height,time,travel,fader;
varying vec2 xy;
float n(vec3 p){
 vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 vec2 q=i.xy+f.xy+vec2(41.,79.)*i.z;
 vec2 s=texture2D(grain,(q+.5)/256.).rg;
 return mix(s.x,s.y,f.z);
}
float terrain(vec2 p){
 vec3 v=vec3(p,4.);
 return n(v)*.51+n(v*2.07)*.27+n(v*4.02)*.14+n(v*8.1)*.08;
}
float puff(vec3 p){
 vec3 v=p*vec3(.63,.97,.63);
 float shape=n(v)*.55+n(v*2.18+3.)*.26+n(v*4.52)*.13+n(v*9.4)*.06;
 float edge=smoothstep(1.12,1.85,p.y)*(1.-smoothstep(2.1,3.76,p.y));
 return smoothstep(.405,.81,shape-.44*(1.-edge));
}
float intersect(float r,float h,float dy){
 float b=(6371.+h)*dy;
 float c=(h-r)*(12742.+h+r);
 float det=b*b-c;
 if(det<0.)return -1.;
 return -b+(r>=h?1.:-1.)*sqrt(det);
}
void main(){
 vec3 d=normalize(attitude*vec3(xy*fov,-1.));
 vec3 sun=normalize(mix(vec3(.588,.431,-1.),vec3(.535,.083,-1.),sunset));
 float light=max(0.,dot(sun,d)),ray=pow(light,9.);
 float horizon=-sqrt(2.*height/6371.);
 float y=d.y-horizon;
 float air=exp(-height*.057);
 vec3 zenith=mix(vec3(.002,.009,.037),vec3(.075,.36,.69),air);
 vec3 pale=mix(vec3(.26,.61,.98),vec3(.69,.829,.919),air);
 pale=mix(pale,vec3(1.,.82,.629),.72*ray);
 vec3 sky=mix(zenith,pale,exp(-abs(y)*(.1*height+3.5)));
 sky+=vec3(.18,.089,.034)*pow(light,14.)*air;
 sky+=vec3(1.,.72,.43)*(.35*pow(light,185.)+1.26*pow(light,4400.))*(1.-smoothstep(30.,93.,height));
 float dusk=sunset*air;
 float glow=exp(-abs(y)*5.);
 vec3 warmHorizon=mix(vec3(.94,.39,.29),vec3(1.,.72,.34),ray);
 vec3 twilight=mix(vec3(.05,.08,.21),vec3(.45,.29,.49),exp(-abs(y)*2.8));
 twilight=mix(twilight,warmHorizon,glow);
 twilight+=vec3(.56,.23,.05)*pow(light,16.)+vec3(.5,.36,.12)*pow(light,260.);
 sky=mix(sky,twilight,dusk);
 pale=mix(pale,warmHorizon,dusk);
 if(night>.5){
  vec2 st=vec2(atan(d.x,-d.z)/6.283185+.47,asin(clamp(d.y,-1.,1.))/3.14159+.52);
  vec3 stars=pow(texture2D(galaxy,st).rgb,vec3(.51));
  sky=vec3(.006,.012,.046)+vec3(.055,.095,.205)*exp(-abs(y)*3.)*air;
  sky+=stars*vec3(.69,.8,1.)*smoothstep(.015,.33,y);
  pale=vec3(.095,.16,.31)*air;
 }
 vec3 col=sky;
 float ground=d.y<0.?intersect(0.,height,d.y):-1.;
 if(ground>0.){
  vec2 p=d.xz*ground+eyeOffset-vec2(0.,travel);
  float a=terrain(p*.414),b=terrain(p*4.9);
  float coast=p.x+.23*sin(.95*p.y)+1.8*(a-.5)+.24*(b-.5)-.42;
  float shore=smoothstep(-.04,.025,coast);
  vec3 land=mix(vec3(.048,.151,.139),vec3(.54,.51,.32),smoothstep(.23,.74,.56*a+.44*b));
  float grass=n(vec3(p*170.,1.1));
  land*=.73+.42*grass+.18*n(vec3(p*47.,5.));
  float wave=n(vec3(p.x*18.,p.y*330.,time*.23));
  land*=.9+.18*terrain(p*12.);
  if(height<2.5){
   float grove=terrain(p*22.);
   land=mix(land,vec3(.055,.126,.113)*(.5+grass),smoothstep(.43,.65,grove)*.86);
   float wetland=abs(terrain(p*2.5)+.12*grove-.53);
   land=mix(land,vec3(.16,.32,.35)+.18*ray,(1.-smoothstep(.005,.026,wetland))*smoothstep(.33,.89,length(p)));
  }
  vec3 sea=mix(vec3(.107,.535,.619),vec3(.022,.142,.289),smoothstep(.0,3.4,coast));
  sea*=.79+.38*b+.09*wave;
  sea+=vec3(1.,.79,.56)*pow(max(0.,dot(reflect(d,vec3(0,1,0)),sun)),112.)*(.28+wave);
  vec3 glint=reflect(d,vec3(0,1,0));
  float alignment=max(0.,dot(normalize(glint.xz),normalize(sun.xz)));
  float glitter=pow(alignment,340.)*(.2+.93*wave*wave)*exp(-abs(glint.y-sun.y)*9.);
  vec3 amberSea=mix(vec3(.108,.105,.205),vec3(.85,.37,.219),exp(-glint.y*9.));
  amberSea+=vec3(1.4,.94,.47)*glitter;
  land=mix(land,land*vec3(.58,.36,.42)+vec3(.045,.022,.053),dusk);
  sea=mix(sea,amberSea,dusk);
  col=mix(land,sea,shore);
  col+=vec3(.48,.4,.27)*exp(-78.*abs(coast));
  col*=1.-.4*smoothstep(.53,.8,terrain(p*.6-vec2(.85,1.7)));
  if(night>.5){
   vec2 roads=abs(fract(p*vec2(3.,5.))-.5);
   float lanes=1.-smoothstep(.001,.025+min(.1,fwidth(p.x)),min(roads.x,roads.y));
   float towns=smoothstep(.44,.67,b)*smoothstep(.42,.69,a);
   float lights=towns*(.15+lanes)*(.3+1.4*grass);
   col=col*vec3(.07,.095,.165)+vec3(.008,.01,.025);
   col+=vec3(1.,.62,.22)*lights*(1.-shore)*smoothstep(.35,1.4,length(p));
  }
  float haze=1.-exp(-ground*.137/(1.+height*.42));
  col=mix(col,pale,haze*.9);
 }
 // A thin second layer above the main cloud field.
 if(height<10.&&d.y>.028){
  vec2 cirrus=d.xz*(10.-height)/d.y;
  float w=terrain(cirrus*vec2(.072,.31)+time*.002);
  vec3 streak=mix(vec3(.975,.952,.919),vec3(1.,.57,.38),dusk);
  col=mix(col,streak,.55*smoothstep(.51,.87,w)*smoothstep(.02,.23,d.y)*(1.-night));
 }
 float hi=intersect(3.8,height,d.y);
 float lo=intersect(1.1,height,d.y);
 if((height<3.8||d.y<0.)&&height<65.){
  float start=height>3.8?hi:height<1.1?lo:0.;
  float endAt=d.y>0.?hi:lo;
  if(height>3.8&&lo<0.)endAt=hi+8.;
  if(height>=1.1&&height<=3.8&&lo<0.)endAt=hi;
  if(start>=0.&&endAt>start){
   float stepLen=min(14.,endAt-start)/14.;
   float jitter=.47+.065*texture2D(grain,gl_FragCoord.xy/256.).x;
   float opacity=0.;vec3 clouds=vec3(0.);
   for(int i=0;i<14;i++){
    float dist=start+(float(i)+jitter)*stepLen;
    vec3 q=d*dist+vec3(time*.021,height,-travel);
    q.y+=dist*dist*(1.-d.y*d.y)/12742.;
    float dens=puff(q);
    if(dens>.008){
     float shade=clamp(.68+1.25*(dens-puff(q+sun*.27+vec3(0.,.24,0.)))+.21*(q.y-2.),0.,1.);
     vec3 tint=mix(vec3(.382,.518,.68),vec3(1.,.98,.93),shade);
     tint+=vec3(.36,.2,.06)*pow(light,19.);
     vec3 edge=mix(vec3(.23,.16,.32),vec3(1.,.6,.36),pow(shade,1.6));
     edge+=vec3(1.,.42,.11)*pow(light,18.)*(1.-dens);
     tint=mix(tint,edge,sunset);
     tint=mix(tint,mix(vec3(.023,.032,.072),vec3(.112,.174,.29),shade),night);
     float fog=exp(-max(0.,dist-height)*.048);
     tint=mix(pale,tint,fog);
     float alpha=1.-exp(-dens*stepLen*(3.72-night*2.8-sunset*.9));
     clouds+=tint*alpha*(1.-opacity);opacity+=alpha*(1.-opacity);
     if(opacity>.989)break;
    }
   }
   col=col*(1.-opacity)+clouds;
  }
 }
 col=mix(col,pale,.85*exp(-abs(y)*22.));
 col+=vec3(1.,.81,.53)*air*(1.-night)*(.21*pow(light,75.)+.55*pow(light,1800.));
 float solarDisc=1.-smoothstep(.018,.021,length(d-sun));
 col=mix(col,vec3(1.,.98,.82),solarDisc*dusk);
 float trans=mix(1.,1.-smoothstep(13.,57.,height),smoothstep(0.,.15,y));
 gl_FragColor=vec4(col,trans*fader);
}`;
export function launchView(){
 const scene=new T.Scene(),u={grain:{value:null},attitude:{value:new T.Matrix3()},fov:{value:new T.Vector2()},height:{value:0},time:{value:0},travel:{value:0},fader:{value:1}};
 u.eyeOffset={value:new T.Vector2()};
 u.galaxy={value:planetMap('stars_milky_way')};
 u.night={value:0};
 u.sunset={value:0};
 let seed=31;
 const random=new Uint8Array(65536);
 for(let i=0;i<65536;i++){seed=seed*16807%2147483647;random[i]=seed/2147483647*256;}
 const v=new Uint8Array(131072);
 for(let i=0;i<65536;i++){
  v[i*2]=random[i];v[i*2+1]=random[(((i>>8)+79)&255)*256+((i+41)&255)];
 }
 const tex=new T.DataTexture(v,256,256,T.RGFormat);
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.magFilter=tex.minFilter=T.LinearFilter;tex.needsUpdate=true;u.grain.value=tex;
 const sky=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,depthTest:false,
  vertexShader:'varying vec2 xy;void main(){xy=position.xy;gl_Position=vec4(xy,0.,1.);}',fragmentShader:skyShader}));
 sky.frustumCulled=false;scene.add(sky);
 const pad=launchSite(tex);
 // Scale the cloud pass separately. The instruments and nearby structures stay sharp.
 const rt=new T.WebGLRenderTarget(1,1,{depthBuffer:false}),screen=new T.Scene();
 sky.material.blending=T.NoBlending;
 const blit=new T.Mesh(sky.geometry,new T.ShaderMaterial({
  uniforms:{imageLayer:{value:rt.texture}},transparent:true,depthTest:false,depthWrite:false,
  vertexShader:sky.material.vertexShader,
  fragmentShader:'uniform sampler2D imageLayer;varying vec2 xy;void main(){gl_FragColor=texture2D(imageLayer,xy*.5+.5);}'
 }));
 blit.frustumCulled=false;screen.add(blit);
 let lag=0,budget=1350000,previous=0;
 return (renderer,camera,ride,external)=>{
  const h=ride.h+(external?(34+external.position.y)*.001:.061);
  if(external)u.eyeOffset.value.set(external.position.x*.001,external.position.z*.001);
  else u.eyeOffset.value.set(0,0);
  if(h>136)return;
  u.night.value=Number(ride.light==='night');
  u.sunset.value=Number(ride.light==='sunset');
  const tan=Math.tan(camera.fov*Math.PI/360);
  u.height.value=h;u.attitude.value.setFromMatrix4(camera.matrixWorld);u.fov.value.set(tan*camera.aspect,tan);
  u.time.value=ride.clock;u.travel.value=.38*ride.h*blend(ride.h,.24,11);
  u.fader.value=1-blend(h,24,136);
  const {width,height}=renderer.domElement;
  const now=performance.now();
  if(now-previous>50&&now-previous<1500)lag++;else lag=Math.max(0,lag-1);
  if(lag>=5){budget=Math.max(210000,budget*.55);lag=0;}
  previous=now;
  const ratio=Math.min(1,Math.sqrt(budget/(width*height)));
  rt.setSize(Math.round(width*ratio),Math.round(height*ratio));
  renderer.setRenderTarget(rt);renderer.render(scene,camera);
  renderer.setRenderTarget(null);renderer.render(screen,camera);
  if(h<3.5)pad(renderer,camera,ride,u.travel.value,external);
  return h<3.5;
 };
}
