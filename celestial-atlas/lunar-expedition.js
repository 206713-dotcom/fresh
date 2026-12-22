import * as T from 'three';
import {parked} from './lunar-walk.js';

const {sin,cos,PI}=Math;
const white=0xe3e5df,seal=0x202633,trim=0x9cabb6,orange=0xf56c22,brass=0xd09a46;
const group=(parent,x=0,y=0,z=0)=>{
 const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g;
};
const materials=new Map();
const cube=new T.BoxGeometry(),ball=new T.SphereGeometry(1,24,16),tube=new T.CylinderGeometry(1,1,1,24);
function part(g,geo,c,x,y,z,w,h,d){
 if(!materials.has(c))materials.set(c,new T.MeshStandardMaterial({color:c,roughness:.63,metalness:.12}));
 const m=new T.Mesh(geo,materials.get(c));m.position.set(x,y,z);m.scale.set(w,h,d);g.add(m);return m;
}
const box=(g,...a)=>part(g,cube,...a),oval=(g,...a)=>part(g,ball,...a);
const ring=(g,c,y,r,h)=>part(g,tube,c,0,y,0,r,h,r);
function bar(g,c,a,b,w){
 const start=new T.Vector3(...a),end=new T.Vector3(...b);
 const rod=box(g,c,...start.clone().lerp(end,.5).toArray(),w,end.distanceTo(start),w);
 rod.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),end.sub(start).normalize());
}
// Batch fixed parts per moving joint to keep draw calls independent of tread count.
function batch(g){
 for(const geo of [cube,ball,tube]){
  const parts=g.children.filter(m=>m.geometry===geo&&!m.isInstancedMesh);
  if(parts.length<3)continue;
  const b=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:.65,metalness:.14}),parts.length);
  parts.forEach((m,i)=>{m.updateMatrix();b.setMatrixAt(i,m.matrix);b.setColorAt(i,m.material.color);g.remove(m);});
  g.add(b);
 }
}
// Paint the small instrument faces at their native resolution. One texture
// per face keeps type readable even with the photo camera zoomed in.
function face(g,x,y,z,width,height,front,paint){
 const c=document.createElement('canvas');
 c.width=512;c.height=Math.round(c.width*height/width);
 const ctx=c.getContext('2d'),tex=new T.CanvasTexture(c);
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
 const panel=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map:tex,toneMapped:false}));
 panel.position.set(x,y,z);if(front)panel.rotation.y=PI;
 g.add(panel);
 const draw=data=>{paint(ctx,c.width,c.height,data);tex.needsUpdate=true;};
 draw();
 return {panel,draw};
}
function hose(parent,points,color,radius=.024){
 const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
 const mesh=part(parent,new T.TubeGeometry(path,24,radius,8,false),color,0,0,0,1,1,1);
 return mesh;
}
function suitHardware(body){
 face(body,0,.365,.44,.37,.155,false,(c,w,h)=>{
  c.fillStyle='#232c37';c.fillRect(0,0,w,h);c.fillStyle='#e8e5de';
  c.font='bold 104px sans-serif';c.fillText('ATLAS',24,110);
  c.fillStyle='#8ddfea';c.font='bold 45px monospace';c.fillText('EVA     /   01',29,178);
 });
 box(body,seal,0,.665,.31,.4,.05,.15);
 for(let i=0;i<10;i++)box(body,trim,(i-4.5)*.036,.697,.31,.019,.02,.132);
 box(body,seal,-.185,.836,.317,.022,.36,.026);
 box(body,orange,-.185,1.03,.317,.028,.054,.028);
 for(const side of [-1,1]){
  const x=side*.254;
  box(body,trim,x,.29,.28,.041,.54,.24);
  box(body,seal,x,.256,.328,.046,.31,.097);
  for(let j=0;j<3;j++)box(body,white,side*.212,.25+j*.097,.438,.021,.056,.025);
  for(const h of [.131,.563]){
   box(body,seal,x,h,.318,.069,.048,.18);
   box(body,brass,x,h,.402,.063,.047,.029);
  }
  hose(body,[[x,.157,.3],[side*.325,-.002,.214],[side*.307,.04,-.123],[side*.17,.2,-.222]],side>0?0x837764:0x4f6272,.029);
  oval(body,brass,side*.17,.2,-.219,.041,.054,.042);
  box(body,white,side*.167,1.006,-.112,.134,.081,.087);
  box(body,seal,side*.167,1.006,-.163,.11,.061,.019);
  for(let j=-1;j<=1;j++)oval(body,0xfdd293,side*.167+j*.03,1.006,-.174,.011,.021,.009);
 }
}
function footPose(w,side,floor){
 // Stance moves back at ground speed. A smooth swing brings the sole
 // forward, then the two-link leg solver plants it on the sampled surface.
 const phase=w.stride+(side<0?PI:0);
 const p=phase-2*PI*Math.floor((phase+1.21)/(2*PI));
 const swing=Math.max(0,(p-1.21)/(2*PI-2.42));
 const f=(-p+2*PI*swing*swing*(3-2*swing))*1.05/PI*w.gait;
 const rise=Math.pow(sin(PI*swing),2)*w.gait;
 const x=w.x+side*.154*cos(w.heading)+f*sin(w.heading);
 const z=w.z+side*.154*sin(w.heading)-f*cos(w.heading);
 const ground=floor(x,z)-floor(w.x,w.z);
 const h=.117+ground+.27*rise;
 return {f,h,rise};
}
function suit(scene){
 const root=group(scene),body=group(root,0,.89),limbs=[];
 oval(body,white,0,.25,0,.32,.43,.237);
 ring(body,seal,.055,.28,.093);
 ring(body,trim,.113,.285,.04);
 ring(body,seal,.615,.225,.095);
 ring(body,brass,.646,.235,.034);
 oval(body,white,0,.854,0,.253,.269,.242);
 oval(body,seal,0,.846,-.099,.25,.231,.205);
 const visor=oval(body,brass,0,.848,-.12,.24,.216,.2);
 visor.material=new T.MeshStandardMaterial({color:0xef9b24,metalness:.52,roughness:.2});
 visor.geometry=ball.clone();
 box(body,0xb5c0c1,0,.327,.259,.48,.713,.295);
 box(body,white,0,.385,.373,.475,.54,.126);
 box(body,0xc44718,0,.504,.441,.472,.075,.012);
 box(body,seal,0,.197,.442,.31,.085,.015);
 for(let i=-3;i<=3;i++)box(body,trim,i*.037,.197,.454,.012,.064,.014);
 box(body,white,0,.41,-.229,.35,.22,.095);
 box(body,seal,0,.425,-.282,.284,.108,.018);
 box(body,0x5aa7c8,0,.42,-.294,.2,.055,.014);
 for(const s of [-1,1]){
  box(body,trim,s*.248,.86,.01,.067,.16,.21);
  oval(body,seal,s*.27,.9,-.04,.04,.046,.08);
  box(body,white,s*.21,.67,.291,.054,.09,.12);
  const leg=group(root,s*.154,.9),knee=group(leg,0,-.406);
  const arm=group(body,s*.34,.49);
  arm.rotation.z=s*.12;
  for(const [joint,start,length,r] of [[arm,0,.38,.12],[leg,0,.44,.148],[knee,0,.39,.131]]){
   oval(joint,white,0,start-length*.43,0,r,length*.69,r);
   for(let j=0;j<4;j++)ring(joint,j===2?0xbac2c3:0xd6d9d6,start-length*(.54+j*.063),r*(.99-j*.027),.019);
  }
  ring(arm,orange,-.095,.121,.055);
  ring(leg,orange,-.157,.147,.054);
  oval(arm,white,0,-.494,-.05,.11,.219,.105).rotation.x=.35;
  ring(arm,seal,-.63,.106,.068).position.z=-.095;
  oval(arm,trim,0,-.717,-.134,.092,.13,.094);
  oval(knee,trim,0,-.04,-.089,.104,.102,.053);
  const boot=group(knee,0,-.381);
  box(boot,trim,0,0,-.055,.236,.15,.34);
  oval(boot,trim,0,.01,-.18,.119,.075,.087);
  box(boot,seal,0,-.083,-.052,.248,.05,.371);
  for(let j=0;j<9;j++)box(boot,0x3e444c,0,-.108,-.213+j*.04,.243,.018,.021);
  box(boot,0x6f757f,0,-.014,.115,.191,.07,.022);
  for(let j=0;j<4;j++)ring(knee,0xc3c7c5,-.25-j*.031,.122,.013);
  box(arm,seal,s*.101,-.224,0,.035,.132,.124);
  box(arm,brass,s*.123,-.224,0,.016,.079,.088);
  box(leg,0xbbc0bd,s*.135,-.29,.015,.052,.148,.165);
  box(leg,white,s*.161,-.24,.015,.029,.061,.175);
  limbs.push({s,leg,knee,arm,boot});
  [arm,leg,knee,boot].forEach(batch);
 }
 suitHardware(body);batch(body);
 return {root,pose(w,floor){
  const seated=w.driving,air=!!w.air,t=w.clock-w.landedAt;
  const flex=t<.42?.113*sin(t*PI/.42)**2:0;
  const hips=.845-.076*w.gait*cos(w.stride)**2-flex;
  const bob=w.gait*.093*sin(w.stride+1.21)**2;
  body.position.y=seated?.89:hips+bob*.55;
  body.rotation.x=seated?.04:-w.gait*.125-flex*.7;
  body.rotation.y=seated?-w.rover.steer*.24:w.gait*.08*sin(w.stride);
  for(const {s,leg,knee,arm,boot} of limbs){
   const swing=s*cos(w.stride)*w.gait;
   leg.position.y=seated?.9:hips;
   if(seated||air){
    leg.rotation.x=seated?1.39:.48+s*.23;
    knee.rotation.x=seated?-1.08:-.76;
    boot.rotation.x=seated?-.3:.12;
   }else{
    const {f,h,rise}=footPose(w,s,floor);
    const down=hips-h;
    const bend=Math.acos(T.MathUtils.clamp((down*down+f*f-.406**2-.381**2)/(2*.406*.381),-.98,1));
    leg.rotation.x=Math.atan2(f,down)+Math.atan2(.381*sin(bend),.406+.381*cos(bend));
    knee.rotation.x=-bend;
    boot.rotation.x=bend-leg.rotation.x-.35*rise;
   }
   arm.rotation.x=seated?1.06+s*w.rover.steer*.2:.14-swing*.45+w.lift*.35;
   arm.rotation.z=s*(seated?-.1:.15+w.lift*.68);
  }
 }};
}
function vehicleHardware(bed){
 const {panel,draw}=face(bed,0,1.607,-1.03,.81,.266,false,(c,w,h,m)=>{
  c.fillStyle='#07171d';c.fillRect(0,0,w,h);
  c.fillStyle='#80cbd6';c.font='bold 21px monospace';c.fillText('GROUND SPEED',19,32);c.fillText('GRADE',322,32);
  c.fillStyle='#effff9';c.font='bold 67px monospace';c.fillText(Math.abs(m?.speed||0).toFixed(1),18,103);
  c.font='bold 28px monospace';c.fillText('m/s',155,103);
  c.font='bold 41px monospace';c.fillText(((m?.grade||0)*180/PI).toFixed(1)+'°',320,100);
  for(let j=0;j<22;j++){c.fillStyle=j<Math.abs(m?.speed||0)*3.52?'#6be5de':'#294349';c.fillRect(20+j*12,126,9,17);}
  c.fillStyle='#ffc884';c.font='bold 22px monospace';c.fillText(m?.braking?'BRAKING':m?.speed<-.02?'REVERSE':m?.speed>.02?'DRIVE':'PARK',320,144);
 });
 panel.rotation.x=-.48;
 box(bed,seal,0,1.59,-1.085,.884,.328,.074).rotation.x=-.48;
 const lamps=[];
 for(const s of [-1,1]){
  for(let i=0;i<3;i++){
   box(bed,trim,s*(.514+.089*i),1.534,-1.07,.062,.086,.1);
   box(bed,i===0?orange:seal,s*(.514+.089*i),1.598,-1.06,.048,.063,.041);
  }
  const brake=box(bed,orange,s*.78,1.26,2.111,.304,.094,.031);
  brake.geometry=cube.clone();brake.material=new T.MeshBasicMaterial({color:0xc23b18});
  lamps.push(brake);
  for(let i=0;i<4;i++)box(bed,trim,s*.78+(i-1.5)*.11,1.48,2.079,.028,.051,.042);
  for(const z of [-1.55,0,1.55]){
   box(bed,trim,s*1.21,1.135,z,.555,.074,.95);
   for(const end of [-1,1])box(bed,brass,s*1.21,1.041,z+.632*end,.55,.063,.39).rotation.x=.49*end;
   for(let j=-2;j<=2;j++)box(bed,0x626972,s*1.21,1.177,z+j*.164,.433,.018,.025);
  }
  hose(bed,[[s*.74,1.46,.9],[s*.86,1.21,.753],[s*.849,1.16,-.77],[s*.69,1.38,-1.27]],orange,.033);
  bar(bed,trim,[s*.82,1.555,.82],[s*.83,.908,.12],.052);
  box(bed,seal,s*.8,1.556,-.25,.091,.094,.5);
 }
 hose(bed,[[-.755,1.76,1.735],[-.669,2.36,1.727],[-.755,3.33,1.72]],seal);
 box(bed,0x939ca5,-.79,3.493,1.905,.493,.219,.052);
 for(let i=0;i<7;i++)box(bed,seal,-.966+i*.057,3.494,1.934,.032,.153,.013);
 face(bed,0,1.485,2.082,.63,.134,false,(c,w,h)=>{
  c.fillStyle='#182232';c.fillRect(0,0,w,h);c.fillStyle='#f6f6f4';
  c.font='bold 76px monospace';c.fillText('ATLAS / 01',21,81);
 });
 let last;
 return (w,driver)=>{
  for(const l of lamps)l.material.color.setHex(w?.driving&&w.braking?0xff2904:0x962912);
  if(driver&&w.clock!==last){draw(w);last=w.clock;}
 };
}
function surveyRover(scene){
 const root=group(scene),bed=group(root),wheels=[];
 box(bed,seal,0,.76,0,1.98,.36,4.15);
 box(bed,white,0,.976,0,2.01,.11,4.23);
 box(bed,trim,0,1.065,.16,.88,.125,.78);
 box(bed,seal,0,1.385,.54,.84,.84,.16);
 box(bed,white,0,1.302,1.483,1.96,.56,1.16);
 box(bed,brass,0,1.62,1.483,2,.08,1.18);
 box(bed,0x183253,0,1.675,1.483,2.02,.04,1.19);
 for(let j=-5;j<=5;j++)box(bed,trim,j*.185,1.701,1.483,.012,.01,1.18);
 for(let j=-2;j<=2;j++)box(bed,trim,0,1.701,1.483+j*.227,2,.01,.013);
 box(bed,white,0,1.24,-1.58,1.86,.45,.95);
 box(bed,seal,0,1.48,-1.24,1.57,.17,.37);
 box(bed,0x6398ac,0,1.58,-1.2,1.17,.035,.19);
 box(bed,seal,0,1.22,2.076,1.16,.27,.044);
 for(let i=-6;i<=6;i++)box(bed,trim,i*.078,1.22,2.106,.025,.228,.04);
 for(const s of [-1,1]){
  box(bed,orange,s*.78,1.26,2.073,.32,.133,.055);
  box(bed,trim,s*1.02,.76,0,.092,.081,4.26);
  box(bed,brass,s*.8,1.56,-.16,.072,.072,2.43);
  for(const z of [-1.31,.95])box(bed,brass,s*.8,1.27,z,.071,.57,.067);
  box(bed,seal,s*.39,1.31,-.57,.08,.67,.07);
  bar(bed,trim,[s*.39,1.62,-.6],[s*.39,1.66,-.32],.09);
  const head=oval(bed,white,s*.69,1.26,-2.07,.17,.152,.065);
  head.material=new T.MeshBasicMaterial({color:0xffedc6});head.geometry=ball.clone();
  for(const z of [-1.55,0,1.55]){
   const pivot=group(root,s*1.26,.52,z),axle=group(pivot);
   for(const [radius,width,c] of [[.49,.43,0x20232c],[.338,.455,trim],[.248,.485,seal],[.163,.502,brass]]){
    ring(axle,c,0,radius,width).rotation.z=PI/2;
   }
   for(let i=0;i<24;i++){
    const a=i*PI/12;
    box(axle,0x424754,0,.485*cos(a),.485*sin(a),.445,.069,.067).rotation.x=a;
    if(i%3===0)box(axle,white,s*.249,.21*cos(a),.21*sin(a),.022,.038,.038).rotation.x=a;
   }
   const links=[-1,1].map(side=>({start:new T.Vector3(s*.85,.79,z+side*.47),rod:box(root,brass,0,0,0,.11,1,.11)}));
   wheels.push({pivot,axle,z,s,links});batch(axle);
  }
 }
 box(bed,trim,-.793,2.49,1.73,.083,1.87,.082);
 box(bed,orange,-.793,2.91,1.73,.092,.24,.092);
 box(bed,white,-.793,3.45,1.73,.65,.32,.32);
 box(bed,seal,-.793,3.45,1.56,.6,.24,.044);
 for(const s of [-1,1])oval(bed,0x547c93,-.793+s*.17,3.45,1.529,.086,.086,.043);
 box(bed,brass,.81,2.68,1.837,.034,2.15,.034);
 const instruments=vehicleHardware(bed);batch(bed);
 return {root,bed,wheels,instruments};
}

// Sample the actual terrain triangles, including the coarse cells away from the pad.
export function groundSampler(geo){
 const pos=geo.attributes.position,n=geo.parameters.widthSegments,stride=n+1;
 function cell(x){
  let lo=0,hi=n;
  while(hi-lo>1){const m=(hi+lo)>>1;if(pos.getX(m)>x)hi=m;else lo=m;}
  return lo;
 }
 return (x,z)=>{
  const i=cell(x),j=cell(z),k=j*stride+i;
  const u=(x-pos.getX(i))/(pos.getX(i+1)-pos.getX(i)),v=(z-pos.getZ(k))/(pos.getZ(k+stride)-pos.getZ(k));
  const h=pos.getY(k),b=pos.getY(k+1),c=pos.getY(k+stride),d=pos.getY(k+stride+1);
  return u+v<=1?h+(b-h)*u+(c-h)*v:d+(c-d)*(1-u)+(b-d)*(1-v);
 };
}

// Marks are stamped at contact, fixed in world space, and recycled oldest first.
function tracks(scene,floor){
 const canvas=document.createElement('canvas');canvas.width=128;canvas.height=128;
 const c=canvas.getContext('2d');
 c.fillStyle='#1115238a';
 c.beginPath();c.roundRect(20,5,88,117,23);c.fill();
 c.clip();for(let j=0;j<10;j++){
  c.fillStyle='#0f1319d0';c.fillRect(15,8+12*j,100,5);
  c.fillStyle='#efecdd73';c.fillRect(15,13+12*j,100,2);
 }
 c.resetTransform();
 const wheel=document.createElement('canvas');wheel.width=128;wheel.height=128;
 const p=wheel.getContext('2d');
 p.fillStyle='#1818245c';p.fillRect(4,0,120,128);
 for(let j=-1;j<4;j++){
  for(const [color,offset,width] of [['#090d18b0',0,13],['#d2d6de96',9,4]]){
   p.strokeStyle=color;p.lineWidth=width;p.beginPath();
   p.moveTo(7,j*42+offset);p.lineTo(64,j*42+offset+16);p.lineTo(121,j*42+offset);p.stroke();
  }
 }
 function batchMark(image,capacity){
  const map=new T.CanvasTexture(image);
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  const m=new T.InstancedMesh(new T.PlaneGeometry(),new T.MeshBasicMaterial({map,opacity:.71,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-1}),capacity);
  m.frustumCulled=false;m.count=0;scene.add(m);return m;
 }
 const boots=batchMark(canvas,480),tyres=batchMark(wheel,960);
 let last=0,owner;
 const stamp=new T.Object3D(),normal=new T.Vector3(),right=new T.Vector3(),up=new T.Vector3();
 const matrix=new T.Matrix4();
 return w=>{
  if(w!==owner){last=0;owner=w;boots.count=tyres.count=0;boots.userData.cursor=tyres.userData.cursor=0;}
  if(!w||w.serial===last)return;
  for(let i=w.prints.length-1;i>=0&&w.prints[i].id>last;i--){
   const {id,x,z,heading:a,car,side:leg,turn,speed}=w.prints[i];
   const batch=car?tyres:boots;
   for(const side of car?[-1,1]:[leg]){
    const off=car?side*1.26:leg*.154;
    const f=car?(speed>0?-1.55:1.55):.38*Math.sign(speed);
    const u=x+cos(a)*off+sin(a)*f,v=z+sin(a)*off-cos(a)*f;
    const angle=a+(car?Math.atan2(f*turn,1-off*turn):0);
    const du=(floor(u+.1,v)-floor(u-.1,v))*5,dv=(floor(u,v+.1)-floor(u,v-.1))*5;
    normal.set(-du,1,-dv).normalize();
    right.set(cos(angle),du*cos(angle)+dv*sin(angle),sin(angle)).normalize();
    up.crossVectors(normal,right);
    stamp.quaternion.setFromRotationMatrix(matrix.makeBasis(right,up,normal));
    stamp.position.set(u,floor(u,v)+.009,v);
    const soil=Math.hypot(u,v)>15.1;
    stamp.scale.set(soil?(car?.45:.33):0,car?.278*Math.hypot(1-off*turn,f*turn):.386,1);
    stamp.updateMatrix();
    const cursor=batch.userData.cursor??0;
    batch.setMatrixAt(cursor,stamp.matrix);
    batch.userData.cursor=(cursor+1)%batch.instanceMatrix.count;
    batch.count=Math.min(batch.instanceMatrix.count,batch.count+1);
    batch.instanceMatrix.needsUpdate=true;
   }
  }
  last=w.serial;
 };
}

// A short ballistic arc for each grain. Only loose soil produces ejecta.
function spray(scene,floor){
 const positions=new T.BufferAttribute(new Float32Array(3*1400),3);
 const geo=new T.BufferGeometry();geo.setAttribute('position',positions);
 const points=new T.Points(geo,new T.PointsMaterial({color:0xbcb7af,size:.026,opacity:.68,transparent:true,depthWrite:false}));
 points.frustumCulled=false;scene.add(points);
 return w=>{
  points.visible=false;
  if(!w?.active||w.view==='still')return;
  let n=0;
  for(let i=w.prints.length-1;i>=0&&n<1320;i--){
   const {id,time,x,z,heading:a,car,side,speed}=w.prints[i];
   const t=w.clock-time;
   if(t>1.52)break;
   if(Math.hypot(x,z)<15.7)continue;
   const power=car?Math.min(1,Math.abs(speed)/4):.42;
   for(let j=0;j<36;j++){
    const k=id*41+j,s=car?(j%2?1:-1):side;
    const v=(.15+.98*((k*.819172)%1))*power;
    const h=t*(v-.81*t);if(h<0)continue;
    const cross=(k*.621419)%1-.5;
    const lateral=s*(car?1.26:.154)+cross*(car?.36:.18);
    const along=car?(speed>0?-1.55:1.55):.38*Math.sign(speed);
    const px=x+cos(a)*lateral+sin(a)*along,pz=z+sin(a)*lateral-cos(a)*along;
    const back=Math.sign(speed)*power*(.4+1.5*((k*.3412)%1))*t;
    const u=px-sin(a)*back+cos(a)*cross*t,vz=pz+cos(a)*back+sin(a)*cross*t;
    positions.setXYZ(n++,u,floor(px,pz)+h,vz);
   }
  }
  geo.setDrawRange(0,n);points.visible=n>0;positions.needsUpdate=true;
 };
}
// Render only the moving silhouettes from the direction of the sunlight.
// Depth testing against the terrain keeps shadows attached on uneven ground.
function contactShadows(scene,terrain,person,rover){
 const sun=new T.OrthographicCamera(-12,12,7,-7,.1,90);
 sun.layers.set(3);
 const map=new T.WebGLRenderTarget(768,512);
 map.depthTexture=new T.DepthTexture(768,512);
 const depth=new T.MeshDepthMaterial({side:T.DoubleSide});
 const focus=new T.Vector3(),light=new T.Vector3(-.87,.37,-.52).setLength(45);
 for(const subject of [person,rover])subject.traverse(o=>o.layers.enable(3));
 terrain.depthField.value=map.depthTexture;
 return (renderer,w,y)=>{
  terrain.shadowsOn.value=w?.active&&w.view!=='still'?1:0;
  if(!terrain.shadowsOn.value)return;
  focus.set(w.x,y,w.z);
  sun.position.copy(focus).add(light);sun.lookAt(focus);
  sun.updateMatrixWorld();
  terrain.sunMatrix.value.multiplyMatrices(sun.projectionMatrix,sun.matrixWorldInverse);
  const saved=renderer.getRenderTarget(),material=scene.overrideMaterial;
  const show=person.visible,showRover=rover.visible;
  try{
   person.visible=rover.visible=true;
   scene.overrideMaterial=depth;
   renderer.setRenderTarget(map);
   renderer.render(scene,sun);
  }finally{
   renderer.setRenderTarget(saved);
   scene.overrideMaterial=material;
   person.visible=show;rover.visible=showRover;
  }
 };
}
export function expedition(scene,terrain){
 const {root,bed,wheels,instruments}=surveyRover(scene),person=suit(scene);
 const floor=groundSampler(terrain.geo),mark=tracks(scene,floor),grains=spray(scene,floor);
 const shadows=contactShadows(scene,terrain,person.root,root);
 const guide=new T.Vector3(),joint=new T.Vector3(),axis=new T.Vector3(0,1,0);
 const map=new T.OrthographicCamera(-50,50,50,-50,1,900);
 map.rotation.x=-PI/2;
 const centre=new T.Vector2(0,-17);
 let session;
 const datum=terrain.datum;
 return function update(s,cam,aspect,ship,renderer){
  const w=s.lunar.surface,car=w?.rover||parked,riding=w?.driving;
  if(w)w.floor=floor;
  const a=car.heading,dx=cos(a),dz=sin(a);
  const point=(x,z)=>floor(car.x+x*dx-z*dz,car.z+x*dz+z*dx);
  const y=point(0,0);
  root.visible=true;root.position.set(car.x,y,car.z);root.rotation.y=-a;
  let sum=0,front=0,rear=0,tilt=0;
  for(const [index,wheel] of wheels.entries()){
   const {pivot,axle,z,s:side}=wheel;
   const dy=point(side*1.26,z)-y;
   pivot.position.y=.52+dy;
   pivot.rotation.y=car.wheels?.[index].yaw||0;
   axle.rotation.x=car.wheels?.[index].spin||0;
   sum+=dy;tilt+=dy*side;
   if(z<0)front+=dy;if(z>0)rear+=dy;
  }
  bed.position.y=sum/6;
  bed.rotation.set(Math.atan((front-rear)/6.2),0,Math.atan(tilt/7.56));
  bed.updateMatrix();
  for(const {pivot,links} of wheels)for(const {start,rod} of links){
   joint.copy(start).applyMatrix4(bed.matrix);
   rod.position.lerpVectors(joint,pivot.position,.5);
   joint.sub(pivot.position);
   rod.scale.y=joint.length();
   rod.quaternion.setFromUnitVectors(axis,joint.normalize());
  }
  instruments(w,riding&&w.view==='first');
  terrain.rover.value.set(car.x,car.z,dx,dz);
  terrain.walker.value.set(1e4,1e4,0);
  mark(w);grains(w);
  person.root.visible=!!w?.active;
  if(!w?.active){terrain.shadowsOn.value=0;return;}
  const photo=s.photo,stable=w.view==='stable'&&!photo,first=w.view==='first'&&!photo;
  const yaw=(stable?w.anchor:w.heading+w.look)-(photo?.yaw||0);
  const height=floor(w.x,w.z);
  person.root.visible=!first;
  person.pose(w,floor);
  const carrier=riding?bed:scene;
  if(person.root.parent!==carrier)carrier.add(person.root);
  if(riding){person.root.position.set(0,.23,0);person.root.rotation.set(0,0,0);}
  else{person.root.position.set(w.x,height+w.lift,w.z);person.root.rotation.set(0,-w.heading,0);}
  shadows(renderer,w,height);
  if(!riding)terrain.walker.value.set(w.x,w.z,w.lift);
  // In Stable the camera translates only. Steering, footprints, suspension
  // and jumps all animate independently of the horizon.
  const narrow=aspect<.85;
  cam.fov=(narrow?72:60)/(photo?.zoom||1);
  cam.aspect=aspect;cam.updateProjectionMatrix();
  if(w.view==='still'&&!photo){
   // Fixed north-up sectors. No pan, zoom or rotation while moving within a sector.
   if(session!==w){centre.set(0,-17);session=w;}
   const half=Math.max(52,27/aspect),wide=half*aspect;
   if(Math.abs(w.x-centre.x)>wide*.84||Math.abs(w.z-centre.y)>half*.79)centre.set(w.x,w.z);
   map.position.set(centre.x,550,centre.y);
   map.left=-wide;map.right=wide;map.top=half;map.bottom=-half;
   map.updateProjectionMatrix();map.updateMatrixWorld();
   guide.set(w.x,height,w.z).project(map);
   w.pointer={x:guide.x,y:guide.y};
   const destination=riding?w.lander:w.rover;
   guide.set(destination.x,0,destination.z).project(map);
   w.guide={x:guide.x,y:guide.y,visible:true};
   return map;
  }
  if(first){
   const base=w.steady?Math.max(height-.18,Math.min(height+.18,datum(w.x,w.z))):height;
   cam.position.set(w.x,(riding?base+2.1:base+1.7)+(w.steady?0:w.lift),w.z);
   cam.rotation.set(w.pitch-(riding?.23:.065),-yaw,0,'YXZ');
  }else{
   const range=(riding?10.4:5.55)*(narrow?1.2:1);
   const elevation=T.MathUtils.clamp((riding?.42:.35)-w.pitch+(photo?.pitch||0),-.12,1.27);
   const back=range*cos(elevation);
   const x=w.x-sin(yaw)*back,z=w.z+cos(yaw)*back;
   // The surveyed datum excludes fine relief. Only the chassis and suit
   // move vertically over small ridges, with no time-dependent camera lag.
   const smooth=stable?datum(w.x,w.z):height;
   const h=smooth+(riding?1.49:1.25);
   cam.position.set(x,Math.max(floor(x,z)+.6,h+range*sin(elevation)),z);
   cam.rotation.set(-(stable?elevation:Math.atan2(cam.position.y-h,back))+.106,-yaw,0,'YXZ');
   // Hide obstructions between a fixed camera and the player rather than
   // pushing the camera forward when the astronaut walks behind the lander.
   const covers=(p,r)=>{
    const u=p.x-w.x,v=p.z-w.z,k=v*cos(yaw)-u*sin(yaw);
    return k>0&&k<back+r&&Math.abs(u*cos(yaw)+v*sin(yaw))<r;
   };
   if(covers(w.lander,2.2))ship.visible=false;
   if(!riding&&covers(car,1.8))root.visible=false;
  }
  if(first||riding)root.visible=true;
  cam.updateMatrixWorld();
  const goal=w.driving?w.lander:w.rover;
  guide.set(goal.x,floor(goal.x,goal.z)+(riding?13.4:4.1),goal.z).project(cam);
  w.guide={x:guide.x,y:guide.y,visible:guide.z<1&&guide.z>0};
 };
}
