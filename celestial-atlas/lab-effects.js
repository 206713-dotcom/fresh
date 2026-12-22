import * as THREE from 'three';
import {noiseGLSL} from './visual-detail.js';

const veil={side:THREE.DoubleSide,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending};
export function outflow(core){
 return new THREE.ShaderMaterial({...veil,uniforms:{time:{value:0},core:{value:core}},
 vertexShader:`varying vec2 st;varying vec3 N,D;
 void main(){
   st=uv;
   vec4 p=modelViewMatrix*vec4(position,1.);
   N=normalMatrix*normal;D=-p.xyz;
   gl_Position=projectionMatrix*p;
 }`,
 fragmentShader:`varying vec2 st;varying vec3 N,D;uniform float time,core;
 void main(){
   float h=1.-st.y;
   float a=st.x*6.283185;
   float bands=sin(32.*a+3.*sin(a*7.+h*4.-time*2.));
   float pulse=.5+.5*cos(23.*h-time*5.+sin(4.*a+6.*h));
   float column=pow(abs(dot(normalize(N),normalize(D))),.6);
   float power=pow(1.-h,1.15)*(.27+.36*pulse+.12*bands)*(.32+.7*column);
   vec3 c=mix(vec3(.27,.48,1.),vec3(.54,1.,1.),core);
   gl_FragColor=vec4(c,power*(.56+core*.51));
 }`});
}

export function polarEarth(day,night,cloud){
 return new THREE.ShaderMaterial({uniforms:{day:{value:day},night:{value:night},cloud:{value:cloud},phase:{value:0}},
 vertexShader:`varying vec2 st;varying vec3 n,d;
 void main(){
  st=uv;n=mat3(modelMatrix)*normal;vec4 p=modelMatrix*vec4(position,1.);
  d=cameraPosition-p.xyz;gl_Position=projectionMatrix*viewMatrix*p;
 }`,
 fragmentShader:`varying vec2 st;varying vec3 n,d;
 uniform sampler2D day,night,cloud;uniform float phase;
 void main(){
  vec3 N=normalize(n),D=normalize(d);
  float mu=dot(N,normalize(vec3(-.91,.18,-.31)));
  float sun=smoothstep(-.18,.24,mu),rim=pow(1.-max(0.,dot(N,D)),3.);
  vec3 surface=texture2D(day,st).rgb;
  float mist=texture2D(cloud,st+vec2(phase*.031,0.)).r;
  vec3 land=mix(surface,vec3(.95,.97,1.),mist*.83);
  vec3 cities=texture2D(night,st).rgb;
  vec3 c=land*(vec3(.017,.035,.074)+sun*(.13+max(mu,0.)*1.43));
  c+=cities*vec3(2.2,1.56,.97)*(1.-sun)*(1.-mist*.8);
  c+=vec3(.023,.18,.58)*rim*(.49+sun);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`});
}
export function auroralVeil(){
 return new THREE.ShaderMaterial({...veil,uniforms:{time:{value:0},light:{value:0}},
 vertexShader:`varying vec2 st;uniform float time;
 void main(){
   st=uv;vec3 p=position;
   float a=uv.x*6.283185;
   float fold=.06*sin(a*11.+time*2.)+.024*sin(a*39.-time*5.)+.008*sin(a*71.+time*6.);
   p.xz*=1.+fold+uv.y*.035*sin(a*7.+time);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,
 fragmentShader:`varying vec2 st;uniform float time,light;
 void main(){
  float a=st.x*6.283185,h=st.y;
  float curtain=sin(a*5.+time*2.+sin(a*3.-time));
  float ribbons=.5+.5*sin(a*37.+sin(a*8.+time*4.)*4.+time*4.);
  float rays=.5+.5*sin(a*183.+time*6.+sin(34.*a+time)*3.+h*.8);
  float intensity=(.6+.4*curtain)*(.61+.58*ribbons+.45*rays);
  float emission=smoothstep(0.,.115,h)*(1.-smoothstep(.15,1.,h))*(.42+.65*exp(-h*3.));
  vec3 c=mix(vec3(.39,.20,1.),vec3(.07,1.45,.5),smoothstep(0.,.16,h));
  c=mix(c,vec3(.91,.095,.38),smoothstep(.31,.76,h));
  gl_FragColor=vec4(c*(1.-light*.52),emission*intensity);
 }`});
}

export function cometIce(){
 const geo=new THREE.IcosahedronGeometry(4,30),p=geo.attributes.position;
 for(let i=0;i<p.count;i++){
  let x=p.getX(i),y=p.getY(i),z=p.getZ(i);
  const neck=1.-.34*Math.exp(-.73*(x+.35)**2);
  const rough=1+.075*Math.sin(x*3.+z)*Math.cos(y*2.-x)+.04*Math.sin(z*6.+y*7.)+.017*Math.sin(x*23.-y*34.);
  p.setXYZ(i,x*rough,y*neck*rough+.16*x,z*neck*rough);
 }
 geo.computeVertexNormals();
 return geo;
}
export function rockSurface(){
 return new THREE.ShaderMaterial({uniforms:{sun:{value:new THREE.Vector3()}},
 vertexShader:`varying vec3 n,p;void main(){p=position;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`${noiseGLSL}
 varying vec3 n,p;uniform vec3 sun;
 void main(){
  float v=fbm3(p*5.);
  float lit=max(dot(normalize(n),sun),0.);
  vec3 col=mix(vec3(.2,.15,.12),vec3(.94,.89,.8),v);
  gl_FragColor=vec4(col*(.11+lit*1.42)+vec3(.02,.035,.048),1.);
 }`});
}
