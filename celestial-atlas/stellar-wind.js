import * as THREE from 'three';
import {randomSequence, glowMap} from './cosmic-scene.js';

// An illustrative expanding envelope. Sample parcels once in local coordinates.
// Both radius and density depend on the timeline, so rewinding is deterministic.
export function makeWind(){
  const field=new THREE.Group();
  const random=randomSequence(52622),TAU=Math.PI*2;
  const positions=[],colours=[],sizes=[],speeds=[];
  const normal=()=>random()+random()+random()-1.5;
  const count=innerWidth<720?38000:76000;
  for(let i=0;i<count;i++){
    const layer=random(),side=random()<.5?-1:1;
    let phi=TAU*random(),d=random(),r,y,speed=1;
    let tone,alpha=1;
    const grain=normal(),waves=Math.sin(phi*5+2*d)+.55*Math.sin(phi*19+7*d)+.28*Math.cos(41*phi+d);
    if(layer<.50){
      // Low-density polar lobes and corrugated, rapidly expanding rims.
      const a=Math.PI*d;
      y=side*(8+65*d+grain*3);
      r=12+18*Math.sin(a*.9)+6*Math.sin(a*1.4)+waves*(1+2*d);
      r*=1-.80*d**9;
      r+=grain*(2+5*d);
      speed=.94+.12*random();
      alpha=.30+.50*d+.30*Math.sin(phi*27+3*d)**4;
      tone=new THREE.Color(0x5486ff).lerp(new THREE.Color(0xf38088),d**1.55);
    }else if(layer<.80){
      // An equatorial torus and its dense inner wall, seen through the lobes.
      const a=TAU*d;
      const band=random()<.58;
      r=(band?36:28)+Math.cos(a)*5+grain*3+waves*1.6;
      y=Math.sin(a)*14+3*Math.cos(phi*4)+grain*5;
      tone=band?new THREE.Color(0xff8142):new THREE.Color(0x27edff);
      speed=band?1.03:.93;
      alpha=.5+.38*Math.sin(5*phi+Math.sin(a))**2;
    }else{
      // Long, thin streaks of ejecta point away from the central star.
      const stream=i%320;
      phi=stream*2.399963+grain*.018;
      const angle=Math.sin(stream*13.27)*1.42;
      const length=22+Math.pow(random(),2)*(24+15*Math.cos(stream));
      r=Math.cos(angle)*length;
      y=Math.sin(angle)*length;
      speed=.94+random()*.07;
      alpha=.26;
      tone=new THREE.Color(0x6dcbff);
    }
    const x=r*Math.cos(phi),z=r*Math.sin(phi);
    positions.push(x,y,z);
    colours.push(tone.r,tone.g,tone.b,alpha);
    speeds.push(speed);
    sizes.push(random()<.12?1.2+random()*1.2:4+random()*7);
  }
  const geo=new THREE.BufferGeometry();
  for(const [name,data,n] of [['position',positions,3],['tint',colours,4],['diameter',sizes,1],['speed',speeds,1]]){
    geo.setAttribute(name,new THREE.Float32BufferAttribute(data,n));
  }
  const mat=new THREE.ShaderMaterial({
    blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,
    uniforms:{age:{value:0},power:{value:0},pixels:{value:1}},
    vertexShader:`
    attribute float diameter,speed;
    attribute vec4 tint;
    varying vec4 paint;
    uniform float age,power,pixels;
    void main(){
      float radius=.41+age*.74*speed;
      vec3 p=position*radius;
      vec4 v=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*v;
      gl_PointSize=clamp(diameter*pixels*projectionMatrix[1][1]*74./max(.01,-v.z),1.,42.);
      paint=vec4(tint.rgb,tint.a*power*(diameter<3.?1.8:.34));
    }`,
    fragmentShader:`
    varying vec4 paint;
    void main(){
      vec2 offset=gl_PointCoord*2.-1.;
      float d=dot(offset,offset);
      float a=exp(-4.7*d)*(1.-smoothstep(.6,1.,d));
      gl_FragColor=vec4(paint.rgb,paint.a*a);
    }`
  });
  const cloud=new THREE.Points(geo,mat);
  cloud.rotation.set(.71,.35,-.62);
  field.add(cloud);
  const haze=new THREE.Sprite(new THREE.SpriteMaterial({map:glowMap(),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,color:0x51b9ff}));
  field.add(haze);
  const smooth=THREE.MathUtils.smoothstep;
  function update(phase,canvas){
    field.visible=phase>0&&phase<1;
    if(!field.visible)return;
    const strength=smooth(phase,0,.15)*(1-smooth(phase,.48,1));
    mat.uniforms.age.value=phase;
    mat.uniforms.power.value=strength*(innerWidth<720?.47:.28)*(.63/(.25+phase));
    mat.uniforms.pixels.value=canvas.height/820;
    haze.scale.setScalar(50+phase*74);
    haze.material.opacity=.46*strength;
  }
  return {field,update};
}
