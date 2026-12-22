import * as THREE from 'three';
import {noiseGLSL} from './visual-detail.js';

// Particle populations share the same handedness and pitch as the gas lanes.
// Keep the moving stellar population first for the orbital clock.
export function spiral(radius,map,seed,count,randomSequence,points){
 const group=new THREE.Group(),rng=randomSequence(seed);
 const bell=()=>rng()+rng()+rng()-1.5;
 const main=radius>=500, N=main?(innerWidth<720?57000:98000):Math.ceil(count*1.5);
 const pitch=r=>Math.log1p(r*9)*2.52;
 const lane=(r,k)=>k*Math.PI*.5+pitch(r)+.085*Math.sin(15*r+k*7);
 const pop=(n,make,size,opacity)=>{
  const p=[],c=[];
  for(let i=0;i<n;i++)make(i,p,c);
  const cloud=points(p,c,size,map,opacity);
  cloud.userData.matter='stars';group.add(cloud);return cloud;
 };
 const ice=[.32,.55,1],pearl=[.9,.85,.72],old=[1,.56,.23];
 pop(N,(i,p,c)=>{
  const bar=i<N*.225,thin=i>N*.38;
  const r=bar?.275*rng()**1.3:.033+.957*rng()**.89;
  const theta=thin?lane(r,i%4)+bell()*(.13+.09/r):rng()*Math.PI*2;
  const x=Math.cos(theta)*r,z=Math.sin(theta)*r*(bar?.48:1);
  const h=bell()*(bar?.135:thin?.026:.089)*(1-.55*r);
  p.push(radius*x,radius*h,radius*z);
  const s=(.08+.87*rng()**3)*(bar?1.:1-r*.53);
  const col=bar?old:rng()<.63?ice:pearl;
  c.push(...col.map(v=>v*s));
 },main?2.45:radius*.033,main?.59:.55);
 // Young associations are clustered around distinct arm ridges.
 const knots=main?300:38;
 const seeds=Array.from({length:knots},(_,i)=>{
  const r=.18+rng()*.73,a=lane(r,i%4)+bell()*.18;
  return [r*Math.cos(a),bell()*.026,r*Math.sin(a),rng()**2*.04+.004,rng()>.72];
 });
 const stars=pop(knots*22,(i,p,c)=>{
  const [x,y,z,w,pink]=seeds[i%knots];
  p.push(radius*(x+bell()*w),radius*(y+bell()*w*.45),radius*(z+bell()*w));
  c.push(...(pink?[1,.17,.25]:[.45,.77,1]));
 },main?3.1:radius*.042,.54);
 stars.userData.matter='gas';
 const haze=pop(knots,(i,p,c)=>{
  const [x,y,z,w,pink]=seeds[i];p.push(radius*x,radius*y,radius*z);
  c.push(...(pink?[1,.13,.25]:[.22,.54,1]));
 },radius*.075,.34);
 haze.userData.matter='gas';
 pop(main?1150:160,(i,p,c)=>{
  const r=.1+rng()*.86,a=lane(r,i%4)+bell()*.36;
  p.push(radius*r*Math.cos(a),radius*bell()*.067,radius*r*Math.sin(a));
  c.push(...(rng()>.33?[.64,.8,1]:[1,.72,.42]));
 },main?6.2:radius*.047,.89);
 // Procedural dust extinction, diffuse emission and a central bar.
 const disk=new THREE.Mesh(new THREE.CircleGeometry(radius,192),new THREE.ShaderMaterial({
  vertexShader:'varying vec2 p;void main(){p=vec2(uv.x,-uv.y)*2.+vec2(-1.,1.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`${noiseGLSL}
   varying vec2 p;
   void main(){
    float r=length(p),a=atan(p.y,p.x),theta=a-log(1.+9.*r)*2.52;
    float wave=fbm3(vec3(p*7.,3.6))-.5;
    float swirl=theta+.21*wave+.057*sin(r*15.+sin(theta)*2.);
    vec2 q=vec2(cos(swirl),sin(swirl))*r;
    float n=fbm3(vec3(q*27.,wave*7.));
    float fine=noise3(vec3(p*250.,n*4.));
    float arm=pow(.5+.5*cos(4.*swirl),4.);
    float spur=pow(.5+.5*cos(8.*swirl+.6+n*4.),9.);
    float dust=pow(.5+.5*cos(4.*swirl+.78+wave*2.+.75*n),13.);
    float bar=exp(-dot(p*vec2(3.9,10.),p*vec2(3.9,10.)));
    float bulge=exp(-r*r*19.);
    vec3 c=mix(vec3(.21,.44,.81),vec3(.82,.88,1.),n);
    c=mix(c,vec3(1.,.68,.38),min(1.,bulge+.5*bar));
    c*=.48+.73*n+.36*fine;
    c=mix(c,vec3(.073,.041,.067),dust*smoothstep(.05,.35,r)*(.43+n*.65));
    float f=(.09+.77*arm+.27*spur+.37*dust)*(.32+n*n*1.6+.4*fine);
    float alpha=(f+bulge*.27+bar*.42)*(1.-smoothstep(.44,1.,r));
    gl_FragColor=vec4(c,min(.92,alpha));
   }`,transparent:true,side:THREE.DoubleSide,depthWrite:false
 }));
 disk.rotation.x=-Math.PI/2;disk.userData.matter='gas';disk.renderOrder=-1;group.add(disk);
 for(const [s,col,opacity] of [[.61,0xff9045,.38],[.27,0xffcd8b,.74],[.098,0xfff6df,.97]]){
  const core=new THREE.Sprite(new THREE.SpriteMaterial({map,color:col,transparent:true,opacity,depthWrite:false,blending:THREE.AdditiveBlending}));
  core.scale.setScalar(radius*s);core.userData.matter='stars';group.add(core);
 }
 return group;
}
