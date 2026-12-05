function instrumentMesh(kind){
 const faces=[];
 const gold='#b98a42',dark='#4d2e24',light='#d3a071',amber='#a6582e',wood='#733420',metal='#a6b5bf',black='#292737',bone='#e9dec4',green='#888653';
 const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i));
 const polygon=(points,color)=>faces.push({points,color});
 function prism(outline,front,back,color,edge=color){
  const layer=z=>outline.map(([x,y])=>[x,y,z]);
  polygon(layer(front),color);polygon(layer(back),edge);
  outline.forEach(([x,y],i)=>{
   const [a,b]=outline[(i+1)%outline.length];
   polygon([[x,y,front],[a,b,front],[a,b,back],[x,y,back]],edge);
  });
 }
 function box(x,y,z,w,h,d,color,edge){
  prism([[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2]],z+d/2,z-d/2,color,edge);
 }
 function smoothOutline(points){
  return points.flatMap((point,i)=>{
   const previous=points[(i+points.length-1)%points.length],next=points[(i+1)%points.length],after=points[(i+2)%points.length];
   return seq(5,j=>{
    const t=j/5;
    return point.map((value,k)=>.5*((2*value)+(-previous[k]+next[k])*t+
     (2*previous[k]-5*value+4*next[k]-after[k])*t*t+(-previous[k]+3*value-3*next[k]+after[k])*t*t*t));
   });
  });
 }
 function archedBody(outline,color){
  const points=smoothOutline(outline);
  const centreY=-.43;
  const makeRing=(scale,z)=>points.map(([x,y])=>[x*scale,centreY+(y-centreY)*scale,z]);
  const rings=[makeRing(.88,-.25),makeRing(.98,-.19),makeRing(1,-.12),makeRing(1,.10),makeRing(.98,.151),makeRing(.72,.168),makeRing(.36,.18)];
  rings.slice(1).forEach((ring,r)=>ring.forEach((point,i)=>{
   const j=(i+1)%ring.length;
   polygon([rings[r][i],rings[r][j],ring[j],point],r<3?wood:color);
  }));
  polygon(rings[0],wood);
  polygon(rings.at(-1),color);
  const purfling=makeRing(.951,.16);
  purfling.forEach((point,i)=>{
   const next=purfling[(i+1)%purfling.length];
   const inner=p=>[p[0]*.987,centreY+(p[1]-centreY)*.987,p[2]+.002];
   polygon([point,next,inner(next),inner(point)],dark);
  });
 }
 function tube(start,end,r,color,tip=r,sides=18,open=false){
  const delta=end.map((v,i)=>v-start[i]);
  const unit=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l);};
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const v=unit(cross(delta,Math.abs(delta[1])>Math.abs(delta[0])+Math.abs(delta[2])?[1,0,0]:[0,1,0]));
  const u=unit(cross(delta,v));
  const ring=(p,radius)=>seq(sides,i=>p.map((x,j)=>x+radius*(v[j]*Math.cos(i*2*Math.PI/sides)+u[j]*Math.sin(i*2*Math.PI/sides))));
  const a=ring(start,r),b=ring(end,tip);
  a.forEach((p,i)=>{const j=(i+1)%sides;polygon([p,a[j],b[j],b[i]],color);});
  polygon(a,color);
  if(!open){polygon(b,color);return;}
  const lip=ring(end,tip*.93);
  const inset=end.map((value,i)=>value-delta[i]*.22);
  const inside=ring(inset,tip*.66);
  b.forEach((p,i)=>{
   const next=(i+1)%sides;
   polygon([p,b[next],lip[next],lip[i]],'#cfab67');
   polygon([lip[i],lip[next],inside[next],inside[i]],'#6f4a24');
  });
  polygon(inside,'#241918');
 }
 function path(points,r,color){points.slice(1).forEach((p,i)=>tube(points[i],p,r,color));}
 function ellipse(x,y,rx,ry,n=24){return seq(n,i=>[x+rx*Math.cos(i*2*Math.PI/n),y+ry*Math.sin(i*2*Math.PI/n)]);}
 const oval=(x,y,z,rx,ry,depth,c,edge)=>prism(ellipse(x,y,rx,ry),z+depth/2,z-depth/2,c,edge);
 function strings(n,y1,y2,z,width){
  seq(n,i=>{const x=width*(i/(n-1)-.5);tube([x,y1,z],[x*.65,y2,z+.035],.009,bone,undefined,5);});
 }
 function lute(outline,bodyColor,frets,count,holes='circle'){
  if(holes==='f')archedBody(outline,bodyColor);
  else if(['oud','sitar','tanpura'].includes(kind)){
   const edge=smoothOutline(outline);
   const rings=[edge.map(([x,y])=>[x,y,.14]),...seq(9,i=>{
    const angle=(i+1)*Math.PI/20;
    return edge.map(([x,y])=>[x*Math.cos(angle),-.48+(y+.48)*Math.cos(angle),.14-.57*Math.sin(angle)]);
   })];
   polygon(rings[0],bodyColor);
   rings.slice(1).forEach((ring,r)=>ring.forEach((point,i)=>{
    const j=(i+1)%ring.length;
    polygon([rings[r][i],rings[r][j],ring[j],point],i%10<5?wood:amber);
   }));
   polygon(rings.at(-1),wood);
  }else archedBody(outline,bodyColor);
  tube([0,.19,.027],[0,1.40,.027],.113,dark,.067,24);
  prism([[-.123,.15],[.123,.15],[.064,1.45],[-.064,1.45]],.212,.128,black,dark);
  if(holes==='f'){oval(0,1.53,.018,.12,.13,.18,wood,dark);box(0,1.39,.018,.16,.25,.14,wood);}
  else box(0,1.49,.025,.29,.26,.19,wood);
  for(let i=0;i<count;i++){
   const y=1.32+i*.19/count,side=i%2?1:-1;
   tube([0,y,.05],[side*.19,y,.05],.017,dark);
   tube([side*.17,y,.05],[side*.22,y,.05],.043,black,.035);
  }
  if(kind==='sitar'){
   seq(19,i=>{
    const y=1.29-1.12*(1-2**(-i/19))*1.95;
    path([[-.122,y,.18],[-.091,y,.226],[0,y,.245],[.091,y,.226],[.122,y,.18]],.008,gold);
   });
   seq(11,i=>{
    const x=(i-5)*.013;
    tube([x,-.75,.209],[x,.26+i*.085,.219],.0028,metal,undefined,5);
    tube([.09,.26+i*.085,.026],[.16,.26+i*.085,.026],.014,wood);
   });
  }else if(frets)seq(frets,i=>box(0,.29+i*.92/frets,.215,.197,.012,.014,gold));
  if(holes==='circle')oval(0,-.14,.157,.21,.21,.01,black);
  if(holes==='f'){
   [-1,1].forEach(s=>{
    path([[s*.32,-.23,.183],[s*.32,-.28,.183],[s*.29,-.33,.183],[s*.28,-.39,.183],[s*.29,-.46,.183],[s*.32,-.50,.183]],.013,black);
    oval(s*.32,-.23,.184,.019,.024,.012,black);
    oval(s*.32,-.50,.184,.019,.024,.012,black);
   });
   prism([[-.13,-1.01],[.13,-1.01],[.09,-.74],[-.09,-.74]],.211,.177,black,dark);
   oval(0,-.94,.215,.074,.074,.010,black);
   const bridge=[[-.20,.17],[-.18,.27],[-.13,.287],[0,.312],[.13,.287],[.18,.27],[.20,.17],[.105,.17],[.08,.224],[-.08,.224],[-.105,.17]];
   const bridgePoint=([x,z],y)=>[x,y,z];
   const front=bridge.map(point=>bridgePoint(point,-.54)),back=bridge.map(point=>bridgePoint(point,-.58));
   polygon(front,light);polygon(back,light);
   front.forEach((point,i)=>{const j=(i+1)%front.length;polygon([point,front[j],back[j],back[i]],dark);});
  }
  if(holes==='f'&&kind==='bowed'){
   oval(-.36,-.92,.208,.21,.145,.105,black,dark);
   path([[-.51,-.93,.19],[-.53,-1.055,.09],[-.45,-1.07,-.09]],.013,metal);
  }
  if(holes==='f'){
   seq(count,i=>{
    const x=.18*(i/(count-1)-.5);
    path([[x*.78,-.87,.229],[x,-.56,.312-Math.abs(x)*.15],[x*.55,1.43,.218]],.0045,bone);
   });
  }else{
   box(0,-.58,.18,.35,.065,.065,light);
   strings(count,-.60,1.5,.224,.20);
  }
 }
 const violinOutline=[[-.10,.27],[-.40,.23],[-.53,.04],[-.48,-.16],[-.30,-.23],[-.31,-.42],[-.56,-.48],[-.67,-.72],[-.52,-1.00],[-.23,-1.11],[0,-1.15],[.23,-1.11],[.52,-1],[.67,-.72],[.56,-.48],[.31,-.42],[.30,-.23],[.48,-.16],[.53,.04],[.40,.23],[.10,.27]];
 const guitarOutline=violinOutline.map(([x,y])=>[x*(y<-.53?1.24:1.07),y]);
 const pear=[[-.08,.31],[-.31,.14],[-.52,-.21],[-.66,-.58],[-.63,-.80],[-.44,-1.03],[0,-1.14],[.44,-1.03],[.63,-.80],[.66,-.58],[.52,-.21],[.31,.14],[.08,.31]];
 if(['bowed','viola','cello','double-bass','guitar','pipa','sitar','sarod','tanpura','oud'].includes(kind)){
  const bowed=['bowed','viola','cello','double-bass'].includes(kind);
  const bowedOutline=kind==='double-bass'?violinOutline.map(([x,y])=>[x*(y>.05?.83:1.25),y*(y<0?1.08:.72)]):
    kind==='cello'?violinOutline.map(([x,y])=>[x*1.16,y*1.04]):
    kind==='viola'?violinOutline.map(([x,y])=>[x*1.08,y*1.035]):violinOutline;
  lute(bowed?bowedOutline:kind==='guitar'?guitarOutline:pear,kind==='sarod'?bone:amber,({guitar:11,pipa:12,sitar:9})[kind]||0,({guitar:6,oud:6,sitar:7,tanpura:4,sarod:6})[kind]||4,bowed?'f':['guitar','oud'].includes(kind)?'circle':'none');
  if(['cello','double-bass'].includes(kind))tube([0,-1.2,-.03],[0,-1.53,-.03],.029,metal);
  if(bowed){
   path([[.95,-1.08,.18],[1.00,-.45,.18],[1.01,.45,.18],[.94,1.38,.18]],.021,wood);
   tube([.91,-.93,.18],[.94,1.38,.18],.009,bone);
   box(.95,-.94,.18,.11,.15,.09,black);
  }
 }
 if(kind==='erhu'){
  tube([0,-.86,0],[0,1.47,0],.065,wood);
  tube([0,-.73,-.28],[0,-.73,.34],.25,dark,.28,6);
  oval(0,-.73,.35,.24,.24,.02,light);
  box(.15,1.1,0,.43,.085,.12,wood);box(-.13,.88,0,.43,.085,.12,wood);
  strings(2,-.90,1.34,.375,.10);
  path([[-1.0,-.35,.37],[.25,-.37,.39],[1.08,-.34,.37]],.027,amber);
 }
 if(kind==='triangle'){
  path([[-.73,-.75,0],[0,1.00,0],[.85,-.75,0],[-.51,-.75,0]],.067,metal);
  tube([.20,-.49,.24],[1.13,.10,.24],.027,metal);
  path([[-.058,1.01,0],[-.035,1.20,0],[.035,1.20,0],[.058,1.01,0]],.011,dark);
 }
 if(kind==='keyboard'||kind==='piano'){
  const lid=[[-.94,-.55],[.94,-.55],[.92,-.18],[.84,.11],[.72,.34],[.53,.57],[.27,.76],[.01,.97],[-.22,1.22],[-.34,1.44],[-.94,1.44]];
  prism(lid,.23,-.02,kind==='piano'?'#5f4c63':wood,dark);
  prism(lid.map(([x,y])=>[x*.88,y*.91+.01]),.249,.234,light,gold);
  box(0,-.60,.11,1.91,.29,.24,wood,dark);
  seq(20,i=>box(-.85+i*.09,-.72,.24,.082,.32,.045,bone));
  seq(19,i=>{if(![2,6].includes(i%7))box(-.805+i*.09,-.64,.276,.053,.19,.04,black);});
  seq(24,i=>{
   const x=-.78+i*.064;
   tube([x,-.37,.268],[x,1.30-i*.058,.268],.0034,i<8?gold:metal,undefined,5);
  });
  path([[-.80,1.27,.267],[-.58,1.20,.267],[-.29,.90,.267],[.13,.59,.267],[.76,.05,.267]],.027,wood);
  oval(-.34,.26,.252,.105,.105,.012,dark,gold);
  seq(6,i=>oval(-.34+.061*Math.cos(i*Math.PI/3),.26+.061*Math.sin(i*Math.PI/3),.26,.018,.018,.01,gold));
  box(0,-.82,.19,1.95,.046,.24,gold,wood);
  [[-.74,-.58],[.74,-.58],[-.71,1]].forEach(([x,y])=>{
   tube([x,y,-.02],[x,y,-.50],.078,wood,.066);
   tube([x,y,-.50],[x,y,-.94],.066,wood,.045);
   tube([x,y,-.93],[x,y,-.98],.059,dark);
  });
  if(kind==='keyboard'){
   const lidPoint=([x,y],offset)=>[-.94+(x+.94)*.58,y,.244+(x+.94)*.71+offset];
   const top=lid.map(point=>lidPoint(point,.035)),under=lid.map(point=>lidPoint(point,0));
   polygon(top,wood);polygon(under,wood);
   top.forEach((point,i)=>{
    const next=(i+1)%top.length;
    polygon([point,top[next],under[next],under[i]],dark);
   });
   tube([.74,-.23,.25],[.12,-.23,1.4],.018,dark);
  }
  faces.forEach(face=>face.points=face.points.map(([x,y,z])=>[x,z+.25,-y]));
 }
 if(kind==='organ'){
  box(0,-.65,0,1.65,.83,.57,wood,dark);
  seq(11,i=>{const x=-.73+i*.146;const top=1.4-Math.abs(i-5)*.14;tube([x,-.43,-.04],[x,top,-.04],.061,metal);});
  seq(13,i=>box(-.60+i*.10,-.61,.39,.09,.11,.30,bone));
 }
 if(kind==='bellows'){
  box(-.85,0,0,.41,1.23,.75,wood,dark);box(.85,0,0,.41,1.23,.75,wood,dark);
  const folds=seq(25,i=>{
   const x=-.66+i*.055;
   const y=i%2?.41:.53,z=i%2?.25:.34;
   return [[x,-y,-z],[x,y,-z],[x,y,z],[x,-y,z]];
  });
  folds.slice(1).forEach((fold,i)=>fold.forEach((point,j)=>{
   const k=(j+1)%4;
   polygon([folds[i][j],folds[i][k],fold[k],point],i%2?'#342a32':'#6d5054');
  }));
  [-1,1].forEach(side=>{
   box(side*.879,0,.384,.35,1.10,.035,black);
   path([[side*.92,-.41,-.40],[side*.92,-.13,-.52],[side*.92,.24,-.50],[side*.92,.42,-.40]],.036,dark);
  });
  [-1,1].forEach(side=>seq(15,i=>oval(side*(.76+(i%3)*.077),-.43+Math.floor(i/3)*.21,.402,.032,.032,.03,bone)));
 }
 if(['flute','bamboo','nay','oboe','clarinet','bassoon','bansuri','xiao','shehnai'].includes(kind)){
  const c=({flute:metal,bamboo:light,nay:green,oboe:black,clarinet:black,bassoon:wood,bansuri:light,xiao:light,shehnai:wood})[kind];
  const horizontal=['flute','bamboo','bansuri'].includes(kind);
  const point=(t,z=0)=>horizontal?[t,.17*t,z]:[0,t,z];
  tube(point(-1.28),point(1.32),.094,c);
  seq(8,i=>{const [x,y]=point(-.89+i*.219,.10);oval(x,y,.101,.055,.055,.018,['flute','oboe','clarinet','bassoon'].includes(kind)?gold:dark);});
  if(kind==='bamboo')oval(-1.05,-.18,.105,.064,.049,.023,bone);
  if(kind==='clarinet'){
   tube(point(-1.44),point(-1.06),.23,black,.094);
   tube(point(1.27),point(1.43),.075,black,.044);
  }
  if(kind==='oboe'){
   tube(point(-1.38),point(-1.08),.16,black,.095);
   tube(point(1.22),point(1.40),.029,metal,.018);
   box(0,1.46,.003,.045,.15,.033,bone);
  }
  if(kind==='bassoon')path([[0,1.21,.03],[.24,1.35,.04],[.44,1.22,.08],[.54,1.11,.14]],.035,metal);
 }
 if(kind==='shehnai')tube([0,-1.12,0],[0,-1.46,0],.09,gold,.25,24,true);
 if(kind==='sheng'){
  tube([0,-.96,0],[0,-.60,0],.32,wood,.30,24);
  path([[.17,-.76,0],[.58,-.69,0],[.83,-.49,0]],.07,metal);
  seq(17,i=>{
   const angle=i*Math.PI*2/17;
   const x=.25*Math.cos(angle),z=.23*Math.sin(angle);
   tube([x,-.63,z],[x,.55+.55*Math.cos(angle),z],.048,i%3?light:gold);
  });
 }
 if(['trumpet','trombone','horn','tuba','sax'].includes(kind)){
  const vertical=['tuba','sax'].includes(kind);
  const flare=kind==='tuba'?.4:kind==='horn'?.33:.245;
  if(kind==='horn'){
   path(seq(28,i=>[.54*Math.cos(i*.25),.56*Math.sin(i*.25),-.13+i*.011]),.06,gold);
   path(seq(22,i=>[.40*Math.cos(i*.32),.38*Math.sin(i*.32),.16]),.047,gold);
   tube([.44,-.38,.03],[1.02,-.58,.07],.075,gold,flare,30,true);
  }else if(vertical){
   path([[-.51,1.17,.01],[-.23,1.01,0],[-.19,.72,0],[-.24,-.64,0],[-.12,-.91,0],[.17,-.98,0],[.43,-.80,0],[.48,-.23,0]],.095,gold);
   tube([.48,-.24,0],[.50,.43,.01],.12,gold,flare,30,true);
  }else{
   path([[-1.40,.30,0],[.42,.30,0],[.61,.14,0],[.58,-.14,0],[.39,-.23,0],[-.94,-.23,0],[-1.10,-.10,0],[-1.05,.10,0],[.78,.10,0]],.07,gold);
   tube([.65,.10,0],[1.39,.10,0],.09,gold,flare,30,true);
   if(kind==='trombone')path([[-1.30,.30,.15],[-1.47,.11,.15],[-1.26,-.31,.15],[.35,-.31,.15]],.054,gold);
  }
  if(kind==='trumpet'||kind==='trombone'){
   tube([-1.43,.30,0],[-1.55,.30,0],.038,metal,.066,20,true);
   tube([-.67,.15,.07],[-.67,-.21,.07],.023,gold);
  }
  if(kind==='sax'){
   box(-.47,1.14,.012,.23,.09,.098,black);
   tube([-.37,-.05,-.012],[.47,-.05,-.012],.025,gold);
  }
  if(kind!=='trombone')seq(kind==='sax'?7:3,i=>{const x=kind==='sax'?-.22:-.30+i*.19;const y=kind==='sax'?-.60+i*.20:-.17;tube([x,y,.07],[x,y+(kind==='sax'?.046:.52),.17],.04,metal);});
 }
 if(['tabla','drums','cymbals','riqq'].includes(kind)){
  function drum(x,y,r,deep,tuning){
   tube([x,y-deep,0],[x,y,0],r*.61,amber,r,24);
   tube([x,y,0],[x,y+.057,0],r,bone,r,24);
   if(tuning)tube([x,y+.059,0],[x,y+.067,0],r*.43,black,r*.43,20);
  }
  if(kind==='tabla'){drum(-.51,.15,.48,.80,true);drum(.55,.05,.36,.59,true);}
  if(kind==='drums'){drum(0,.34,.79,.66,false);[-.50,.50].forEach(x=>tube([x,-.70,0],[x,-.25,0],.047,metal));}
  if(kind==='cymbals'){tube([0,0,0],[0,.075,0],.90,gold,.86,28);tube([0,.075,0],[0,.20,0],.37,gold,.15,26);}
  if(kind==='riqq'){
   oval(0,0,0,.79,.79,.23,amber,wood);oval(0,0,.123,.66,.66,.02,bone);
   seq(10,i=>{const t=i*Math.PI/5;oval(.76*Math.cos(t),.76*Math.sin(t),.134,.092,.092,.04,metal);});
  }
 }
 if(kind==='zither'||kind==='qanun'){
  prism([[-1.25,-.52],[1.24,-.52],[.74,.52],[-.78,.52]],.12,-.15,light,wood);
  seq(17,i=>{const y=-.47+i*.056;const l=1.16-i*.021;tube([-l,y,.15],[l,y,.15],.008,bone,undefined,4);});
  box(-.64,0,.14,.043,.97,.10,wood);box(.65,0,.14,.043,.97,.10,wood);
 }
 return faces;
}
function makeWoodGrain(ctx){
 const texture=document.createElement('canvas');
 texture.width=texture.height=256;
 const paint=texture.getContext('2d');
 for(let x=0;x<256;x++){
  const alpha=.034+.049*Math.sin(x*.57)+.046*Math.sin(x*1.63);
  paint.strokeStyle=alpha>0?'rgba(49,17,5,'+alpha+')':'rgba(255,210,143,'+(-alpha)+')';
  paint.beginPath();
  for(let y=0;y<=256;y+=8){
   const bend=x+1.6*Math.sin(y*.034+x*.065)+.64*Math.sin(y*.10+x*.11);
   if(y)paint.lineTo(bend,y);else paint.moveTo(bend,y);
  }
  paint.stroke();
 }
 return ctx.createPattern(texture,'repeat');
}
function mountModel(canvas,kind){
 const ctx=canvas.getContext('2d');
 if(!ctx)return;
 const mesh=instrumentMesh(kind);
 const grain=makeWoodGrain(ctx);
 const wooden=new Set(['#4d2e24','#d3a071','#a6582e','#733420']);
 const resolution=Math.min(2.5,window.devicePixelRatio||1);
 const nominalWidth=canvas.width,nominalHeight=canvas.height;
 canvas.width=Math.round(nominalWidth*resolution);canvas.height=Math.round(nominalHeight*resolution);
 ctx.scale(resolution,resolution);
 const initialYaw=kind==='bowed'?-.54:.39;
 const roll=kind==='bowed'?.66:0;
 const rollSin=Math.sin(roll),rollCos=Math.cos(roll);
 const initialPitch=['keyboard','piano','drums','tabla','cymbals'].includes(kind)?.48:.24;
 let yaw=initialYaw,pitch=initialPitch,zoom=1,pointer;
 const rads=Math.PI/180;
 function draw(){
  const w=nominalWidth,h=nominalHeight;
  ctx.clearRect(0,0,w,h);
  ctx.save();
  ctx.translate(w/2,h*.84);ctx.scale(1,.22);
  const shadow=ctx.createRadialGradient(0,0,0,0,0,w*.27);
  shadow.addColorStop(0,'#12101ccc');shadow.addColorStop(1,'#12101c00');
  ctx.fillStyle=shadow;ctx.fillRect(-w*.27,-w*.27,w*.54,w*.54);ctx.restore();
  const size=h*(kind==='bowed'?.36:.33)*zoom;
  const transform=([x,y,z])=>{
   const a=x*Math.cos(yaw)+z*Math.sin(yaw),b=-x*Math.sin(yaw)+z*Math.cos(yaw);
   const v=y*Math.cos(pitch)-b*Math.sin(pitch),d=y*Math.sin(pitch)+b*Math.cos(pitch);
   const scale=4/(4.8-d*.48);
   return [w/2+(a*rollCos-v*rollSin)*size*scale,h*.48-(a*rollSin+v*rollCos)*size*scale,d];
  };
  const polygons=mesh.map(({points,color})=>{
   const p=points.map(transform);
   const [a,b,c]=p;
   const u=b.map((v,i)=>v-a[i]),v=c.map((n,i)=>n-a[i]);
   u[2]*=size;v[2]*=size;
   const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
   const norm=Math.hypot(...n)||1;
   const side=n[2]<0?-1:1;
   const light=side*(-.44*n[0]-.53*n[1]+.71*n[2])/norm;
   return {p,points,color,light,depth:p.reduce((total,v)=>total+v[2],0)/p.length};
  }).sort((a,b)=>a.depth-b.depth);
  polygons.forEach(({p,points:world,color,light})=>{
   ctx.beginPath();p.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();
   const highlight=Math.max(0,light);
   const metalSurface=['#b98a42','#a6b5bf','#cfab67'].includes(color);
   const rgb=color.match(/[\da-f]{2}/gi).map(channel=>parseInt(channel,16));
   const factor=.58+highlight*.51;
   const points=p.map(([x,y])=>x+y*.64);
   const delta=Math.max(...points)-Math.min(...points);
   const shaded=amount=>'rgb('+rgb.map((value,i)=>Math.round(Math.min(255,value*factor+amount*[1,.83,.62][i]))).join(',')+')';
   if(delta>5){
    const first=p[points.indexOf(Math.min(...points))],last=p[points.indexOf(Math.max(...points))];
    const gleam=ctx.createLinearGradient(first[0],first[1],last[0],last[1]);
    gleam.addColorStop(0,shaded(metalSurface?highlight*39:highlight*20));
    gleam.addColorStop(.62,shaded(metalSurface?highlight*18:highlight*7));
    gleam.addColorStop(1,shaded(0));
    ctx.fillStyle=gleam;
   }else ctx.fillStyle=shaded(0);
   ctx.fill();
   if(!grain||!wooden.has(color)||delta<5)return;
   const [origin,u,v]=world;
   const [a,b,c]=p;
   const axes=[[0,1],[2,1],[0,2]];
   const determinant=([i,j])=>(u[i]-origin[i])*(v[j]-origin[j])-(v[i]-origin[i])*(u[j]-origin[j]);
   const [i,j]=axes.reduce((best,pair)=>Math.abs(determinant(pair))>Math.abs(determinant(best))?pair:best);
   const scale=170;
   const det=determinant([i,j])*scale;
   if(Math.abs(det)<.001)return;
   const m=(k)=>[((b[k]-a[k])*(v[j]-origin[j])-(c[k]-a[k])*(u[j]-origin[j]))/det,
    ((c[k]-a[k])*(u[i]-origin[i])-(b[k]-a[k])*(v[i]-origin[i]))/det];
   const [xx,xy]=m(0),[yx,yy]=m(1);
   ctx.save();
   ctx.clip();
   ctx.transform(xx,yx,xy,yy,a[0]-scale*(xx*origin[i]+xy*origin[j]),a[1]-scale*(yx*origin[i]+yy*origin[j]));
   ctx.fillStyle=grain;ctx.fillRect(-800,-800,1600,1600);
   ctx.restore();
  });
 }
 function orbit(dx,dy){yaw+=dx;pitch=Math.max(-1.35,Math.min(1.35,pitch+dy));draw();}
 canvas.addEventListener('pointerdown',e=>{pointer=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);});
 canvas.addEventListener('pointermove',e=>{if(!pointer)return;orbit((e.clientX-pointer[0])*.013,(e.clientY-pointer[1])*.013);pointer=[e.clientX,e.clientY];});
 ['pointerup','pointercancel','lostpointercapture'].forEach(type=>canvas.addEventListener(type,()=>{pointer=null;}));
 canvas.addEventListener('keydown',e=>{
  const directions={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]};
  if(!directions[e.key])return;
  e.preventDefault();orbit(...directions[e.key].map(n=>n*rads));
 });
 canvas.parentElement.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>{
  switch(button.dataset.view){
   case 'turn':orbit(Math.PI/7,0);break;
   case 'tilt':pitch=pitch>.8?-.6:pitch+.34;draw();break;
   case 'zoom':zoom=zoom>1?1:1.35;draw();break;
   default:yaw=initialYaw;pitch=initialPitch;zoom=1;draw();
  }
 }));
 draw();
}
