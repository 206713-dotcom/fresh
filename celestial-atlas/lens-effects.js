import * as T from 'three';
// Bright arches are schematic field-aligned plasma. Stream pulses use the same 3D curves.
export function plasma(group){
 const paths=[];
 for(let i=0;i<38;i++){
  const span=1.03+.27*Math.sin(i*1.3)+.1*Math.sin(i*.91),skew=Math.sin(i*4.91);
  const pts=Array.from({length:51},(_,j)=>{
   const a=Math.PI*j/50;
   return new T.Vector3(span*Math.cos(a)+.19*skew+.037*Math.sin(9*a+i*.71),.6+skew*.38+.22*Math.cos(a+.5),-.14+(1.28+span*.48+.21*skew)*Math.sin(a)+.032*Math.cos(a*14+i*.65));
  });
  const curve=new T.CatmullRomCurve3(pts);
  const arc=new T.Mesh(new T.TubeGeometry(curve,54,.004+.002*(i%3),5,false),new T.MeshBasicMaterial({color:i%3?0xff8417:0xffdc75,transparent:true,opacity:.45,blending:T.AdditiveBlending,depthWrite:false}));
  const knot=new T.Mesh(new T.SphereGeometry(.014,10,6),new T.MeshBasicMaterial({color:0xffeda6}));
  group.add(arc,knot);paths.push({arc,knot,curve});
 }
 return t=>paths.forEach(({arc,knot,curve},i)=>{
  arc.scale.z=.79+.25*Math.sin(.5*t+i*.84);arc.material.opacity=.31+.21*Math.sin(t+.68*i);
  knot.position.copy(curve.getPoint((i*.31+t*(.13+(i%4)*.021))%1)).multiply(arc.scale);
 });
}
export function debris(group,radius,globe){
 const count=4500,shape=new T.IcosahedronGeometry(1,1),p=shape.attributes.position;
 for(let i=0;i<p.count;i++){
  const v=new T.Vector3().fromBufferAttribute(p,i);
  v.multiplyScalar(.84+.2*Math.sin(v.x*12+v.z*7)*Math.cos(v.y*8));p.setXYZ(i,...v.toArray());
 }
 shape.computeVertexNormals();
 const stones=new T.InstancedMesh(shape,new T.MeshStandardMaterial({roughness:.93,flatShading:true}),count);
 const matrix=new T.Object3D(),seeds=[],col=new T.Color();
 let seed=721;
 const random=()=>((seed=seed*16807%2147483647)/2147483647);
 for(let i=0;i<count;i++){
  const y=random()*38-15,s=.026+random()**6*.24;
  seeds.push([random()*56,y,(random()-.5)*(.52+s),s,.1+random()*.55]);
  stones.setColorAt(i,col.setHSL(.075+random()*.05,.08+random()*.07,.24+random()*.64));
 }
 stones.frustumCulled=false;group.add(stones);
 // Look obliquely across the ring plane. The selected radius
 // sets its apparent angular diameter. Particles are enlarged for clarity.
 const uniforms=globe.ball.material.uniforms;
 const parent=new T.Mesh(new T.SphereGeometry(120,144,80),new T.MeshStandardMaterial({map:uniforms.world.value,roughness:.94}));
 parent.rotation.x=Math.PI/2;parent.rotation.y=Math.PI*.4;
 parent.scale.y=globe.ball.scale.y;
 const bearing=Math.asin(1/radius)-.09;
 parent.position.set(-120*radius*Math.sin(bearing),120*radius*Math.cos(bearing),0);
 const key=new T.DirectionalLight(0xfff0d5,3.2);
 key.position.set(1,-.42,.47);group.add(key);
 group.add(parent);
 const dust=new T.BufferGeometry(),coords=[];
 for(let i=0;i<39000;i++){
  const y=random()*83-21;
  if(Math.abs(y-14)<1.15||Math.abs(y-23)<.35)continue;
  coords.push(random()*110-55,y,(random()-.5)*.49);
 }
 dust.setAttribute('position',new T.Float32BufferAttribute(coords,3));
 const grains=new T.Points(dust,new T.PointsMaterial({color:0xffeddc,transparent:true,opacity:.43,size:.054,depthWrite:false}));
 group.add(grains);
 return t=>{grains.position.x=4*Math.sin(.13*t);parent.rotation.y=.4*Math.PI+.011*t;seeds.forEach(([u,y,h,s,r],i)=>{
  const flow=.6+5*(Math.pow(radius/(radius+y*.009),1.5)-1);
  matrix.position.set(((u+t*flow)%56)-28,y,h);
  matrix.rotation.set(i+t*r,i*.14+t*.19,i*.3);
  matrix.scale.set(s,s*.68,s*1.22);matrix.updateMatrix();stones.setMatrixAt(i,matrix.matrix);
 });stones.instanceMatrix.needsUpdate=true;};
}

// Approximate optical path length at the limb. Kept outside the displaced mesh.
export function limb(group,id){
 if(id==='mercury')return;
 const hue={earth:0x53adff,mars:0xff9664,sun:0xff6018,venus:0xffdc9e,jupiter:0xffce96,saturn:0xffebc0,uranus:0x8af8ff,neptune:0x639bff}[id];
 const sky=new T.Mesh(new T.SphereGeometry(46,176,96),new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.BackSide,blending:T.AdditiveBlending,
  uniforms:{color:{value:new T.Color(hue)},scale:{value:id==='sun'?1.1:id==='earth'?.56:.37}},
  vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
  fragmentShader:`varying vec3 p;uniform vec3 color;uniform float scale;
   void main(){
    vec3 eye=cameraPosition+vec3(0.,0.,42.);
    float height=length(cross(eye,normalize(p-eye)))-42.;
    if(height<-.52)discard;
    float scatter=exp(-max(0.,height)/scale)*smoothstep(-.52,.04,height);
    gl_FragColor=vec4(color+vec3(.12*scatter),.78*scatter);
    #include <colorspace_fragment>
   }`}));
 sky.position.z=-42;group.add(sky);
}
