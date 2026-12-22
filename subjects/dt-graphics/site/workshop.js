;/* Auto 3D Workshop: modelling core (signed distance fields, features, mesher). No DOM. */
(function(root){
var sqrt=Math.sqrt,abs=Math.abs,min=Math.min,max=Math.max,PI=Math.PI;
var UID=1;
/* ---------- expressions and parameters ---------- */
function makeEnv(params){
 var vals={},names=[];
 (params||[]).forEach(function(p){
  try{var f=new Function("P","with(Math){with(P){return ("+p.expr+")}}");var v=f(vals);if(typeof v==="number"&&isFinite(v)){vals[p.name]=v;names.push(p.name)}}catch(e){}
 });
 return vals;
}
function ev(v,env){
 if(typeof v==="number")return v;
 if(v==null||v==="")return 0;
 var s=String(v).trim();
 if(/^-?\d*\.?\d+(e-?\d+)?$/i.test(s))return parseFloat(s);
 var f=new Function("P","with(Math){with(P){return ("+s+")}}");
 var r=f(env||{});
 if(typeof r!=="number"||!isFinite(r))throw new Error("Bad value: "+s);
 return r;
}
/* ---------- planes ---------- */
var PL={XY:{U:[1,0,0],V:[0,1,0],N:[0,0,1],name:"Front"},XZ:{U:[1,0,0],V:[0,0,-1],N:[0,1,0],name:"Top"},YZ:{U:[0,0,-1],V:[0,1,0],N:[1,0,0],name:"Right"}};
function frame(plane,offset){var b=PL[plane]||PL.XY,o=offset||0;return{U:b.U,V:b.V,N:b.N,O:[b.N[0]*o,b.N[1]*o,b.N[2]*o],plane:plane,offset:o}}
function toLocal(f,x,y,z){var dx=x-f.O[0],dy=y-f.O[1],dz=z-f.O[2];return[dx*f.U[0]+dy*f.U[1]+dz*f.U[2],dx*f.V[0]+dy*f.V[1]+dz*f.V[2],dx*f.N[0]+dy*f.N[1]+dz*f.N[2]]}
function toWorld(f,u,v,n){return[f.O[0]+u*f.U[0]+v*f.V[0]+n*f.N[0],f.O[1]+u*f.U[1]+v*f.V[1]+n*f.N[1],f.O[2]+u*f.U[2]+v*f.V[2]+n*f.N[2]]}
/* ---------- 2D entities ---------- */
function entVals(e,env){
 if(e.t==="rect"){var x=ev(e.x,env),y=ev(e.y,env),w=ev(e.w,env),h=ev(e.h,env);return{t:"rect",x:x,y:y,w:w,h:h}}
 if(e.t==="circ"){return{t:"circ",cx:ev(e.cx,env),cy:ev(e.cy,env),d:ev(e.d,env)}}
 return{t:"poly",pts:e.pts,closed:e.closed}
}
function sdf2(e){
 if(e.t==="rect"){var cx=e.x+e.w/2,cy=e.y+e.h/2,hx=abs(e.w)/2,hy=abs(e.h)/2;return function(u,v){var qx=abs(u-cx)-hx,qy=abs(v-cy)-hy;var ox=qx>0?qx:0,oy=qy>0?qy:0;return sqrt(ox*ox+oy*oy)+min(max(qx,qy),0)}}
 if(e.t==="circ"){var r=abs(e.d)/2;return function(u,v){var dx=u-e.cx,dy=v-e.cy;return sqrt(dx*dx+dy*dy)-r}}
 var P=e.pts,n=P.length;
 return function(u,v){var d=(u-P[0][0])*(u-P[0][0])+(v-P[0][1])*(v-P[0][1]),s=1;
  for(var i=0,j=n-1;i<n;j=i,i++){var ex=P[j][0]-P[i][0],ey=P[j][1]-P[i][1],wx=u-P[i][0],wy=v-P[i][1];var t=(wx*ex+wy*ey)/(ex*ex+ey*ey||1);t=t<0?0:t>1?1:t;var bx=wx-ex*t,by=wy-ey*t;var dd=bx*bx+by*by;if(dd<d)d=dd;
   var c1=v>=P[i][1],c2=v<P[j][1],c3=ex*wy>ey*wx;if((c1&&c2&&c3)||(!c1&&!c2&&!c3))s=-s}
  return s*sqrt(d)}
}
function area2(e){if(e.t==="rect")return abs(e.w*e.h);if(e.t==="circ")return PI*e.d*e.d/4;var a=0,P=e.pts;for(var i=0,j=P.length-1;i<P.length;j=i,i++)a+=P[j][0]*P[i][1]-P[i][0]*P[j][1];return abs(a)/2}
function rep2(e){if(e.t==="rect")return[e.x+e.w/2,e.y+e.h/2];if(e.t==="circ")return[e.cx,e.cy];var sx=0,sy=0;e.pts.forEach(function(p){sx+=p[0];sy+=p[1]});return[sx/e.pts.length,sy/e.pts.length]}
function isProfile(e){return e.t==="rect"||e.t==="circ"||(e.t==="poly"&&e.closed&&e.pts.length>=3)}
/* evaluated entities of a sketch with ids */
function sketchEnts(sk,env){var out=[];(sk.ents||[]).forEach(function(e){try{var v=entVals(e,env);v.id=e.id;if(isProfile(v))v.prof=true;v.f=v.prof?sdf2(v):null;v.area=v.prof?area2(v):0;v.rep=v.prof?rep2(v):null;out.push(v)}catch(x){}});return out}
function regionOf(list,eid){
 var A=list.filter(function(e){return e.id===eid&&e.prof})[0];if(!A)return null;
 var inside=list.filter(function(b){return b!==A&&b.prof&&b.area<A.area&&A.f(b.rep[0],b.rep[1])<0});
 var holes=inside.filter(function(b){return !inside.some(function(c){return c!==b&&c.area>b.area&&c.f(b.rep[0],b.rep[1])<0})});
 return{outer:A,holes:holes,f:function(u,v){var d=A.f(u,v);for(var i=0;i<holes.length;i++){var h=-holes[i].f(u,v);if(h>d)d=h}return d}}
}
/* profile hit-test: innermost closed entity containing the point */
function pickRegion(list,u,v){var best=null;list.forEach(function(e){if(e.prof&&e.f(u,v)<0&&(!best||e.area<best.area))best=e});return best?best.id:null}
/* ---------- body helpers ---------- */
function mkBody(id,sdf,bb){return{id:id,sdf:sdf,bb:bb,uid:UID++}}
function bbUnion(a,b){return[[min(a[0][0],b[0][0]),min(a[0][1],b[0][1]),min(a[0][2],b[0][2])],[max(a[1][0],b[1][0]),max(a[1][1],b[1][1]),max(a[1][2],b[1][2])]]}
function bbInter(a,b){return[[max(a[0][0],b[0][0]),max(a[0][1],b[0][1]),max(a[0][2],b[0][2])],[min(a[1][0],b[1][0]),min(a[1][1],b[1][1]),min(a[1][2],b[1][2])]]}
function bbPad(a,p){return[[a[0][0]-p,a[0][1]-p,a[0][2]-p],[a[1][0]+p,a[1][1]+p,a[1][2]+p]]}
function bbCorners(b){var c=[];for(var i=0;i<8;i++)c.push([i&1?b[1][0]:b[0][0],i&2?b[1][1]:b[0][1],i&4?b[1][2]:b[0][2]]);return c}
function bbOf(pts){var lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];pts.forEach(function(p){for(var k=0;k<3;k++){if(p[k]<lo[k])lo[k]=p[k];if(p[k]>hi[k])hi[k]=p[k]}});return[lo,hi]}
/* extrusion of a 2D function along the sketch normal between n0 and n1 */
function extrudeSdf(f2,fr,n0,n1){
 var mid=(n0+n1)/2,half=abs(n1-n0)/2,O=fr.O,U=fr.U,V=fr.V,N=fr.N;
 return function(x,y,z){var dx=x-O[0],dy=y-O[1],dz=z-O[2];var u=dx*U[0]+dy*U[1]+dz*U[2],v=dx*V[0]+dy*V[1]+dz*V[2],n=dx*N[0]+dy*N[1]+dz*N[2];
  var w0=f2(u,v),w1=abs(n-mid)-half;var a=w0>0?w0:0,b=w1>0?w1:0;return min(max(w0,w1),0)+sqrt(a*a+b*b)}
}
function revolveSdf(f2,fr,axis){
 var O=fr.O,U=fr.U,V=fr.V,N=fr.N;
 return function(x,y,z){var dx=x-O[0],dy=y-O[1],dz=z-O[2];var u=dx*U[0]+dy*U[1]+dz*U[2],v=dx*V[0]+dy*V[1]+dz*V[2],n=dx*N[0]+dy*N[1]+dz*N[2];
  if(axis==="U"){var r=sqrt(v*v+n*n);return min(f2(u,r),f2(u,-r))}
  var r2=sqrt(u*u+n*n);return min(f2(r2,v),f2(-r2,v))}
}

function polyPtsOf(e){if(e.t==="rect")return[[e.x,e.y],[e.x+e.w,e.y],[e.x+e.w,e.y+e.h],[e.x,e.y+e.h]];return e.pts}
function revSdf(e,ax){var P=polyPtsOf(e),n=P.length,ci=ax==="V"?0:1,E=[];
 for(var i=0,j=n-1;i<n;j=i,i++){if(abs(P[i][ci])<1e-6&&abs(P[j][ci])<1e-6)continue;E.push([P[j][0],P[j][1],P[i][0],P[i][1]])}
 function d2(u,v){var m=1e30;for(var k=0;k<E.length;k++){var q=E[k],ex=q[2]-q[0],ey=q[3]-q[1],wx=u-q[0],wy=v-q[1],t=(wx*ex+wy*ey)/(ex*ex+ey*ey||1);t=t<0?0:t>1?1:t;var bx=wx-ex*t,by=wy-ey*t,dd=bx*bx+by*by;if(dd<m)m=dd}return m}
 function inside(u,v){var c=false;for(var i=0,j=n-1;i<n;j=i,i++){if(((P[i][1]>v)!==(P[j][1]>v))&&(u<(P[j][0]-P[i][0])*(v-P[i][1])/(P[j][1]-P[i][1])+P[i][0]))c=!c}return c}
 return function(u,v){var mu=ax==="V"?-u:u,mv=ax==="V"?v:-v;var d=sqrt(min(d2(u,v),d2(mu,mv)));return(inside(u,v)||inside(mu,mv))?-d:d}}
function revolveSdf2(g,fr,axis){var O=fr.O,U=fr.U,V=fr.V,N=fr.N;
 return function(x,y,z){var dx=x-O[0],dy=y-O[1],dz=z-O[2];var u=dx*U[0]+dy*U[1]+dz*U[2],v=dx*V[0]+dy*V[1]+dz*V[2],n=dx*N[0]+dy*N[1]+dz*N[2];
  if(axis==="U")return g(u,sqrt(v*v+n*n));return g(sqrt(u*u+n*n),v)}}
function bbExtrude(f2bb,fr,n0,n1){var c=[];[n0,n1].forEach(function(n){[[f2bb[0],f2bb[2]],[f2bb[1],f2bb[2]],[f2bb[0],f2bb[3]],[f2bb[1],f2bb[3]]].forEach(function(q){c.push(toWorld(fr,q[0],q[1],n))})});return bbOf(c)}
function bb2(list){var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;list.forEach(function(e){var b;if(e.t==="rect")b=[min(e.x,e.x+e.w),min(e.y,e.y+e.h),max(e.x,e.x+e.w),max(e.y,e.y+e.h)];else if(e.t==="circ"){var r=abs(e.d)/2;b=[e.cx-r,e.cy-r,e.cx+r,e.cy+r]}else{b=[1e9,1e9,-1e9,-1e9];e.pts.forEach(function(p){b[0]=min(b[0],p[0]);b[1]=min(b[1],p[1]);b[2]=max(b[2],p[0]);b[3]=max(b[3],p[1])})}x0=min(x0,b[0]);y0=min(y0,b[1]);x1=max(x1,b[2]);y1=max(y1,b[3])});return[x0,x1,y0,y1]}
/* ---------- grid baking, blur, sampling ---------- */
function bakeGrid(sdf,bb,h){
 var nx=Math.max(2,Math.ceil((bb[1][0]-bb[0][0])/h)+1),ny=Math.max(2,Math.ceil((bb[1][1]-bb[0][1])/h)+1),nz=Math.max(2,Math.ceil((bb[1][2]-bb[0][2])/h)+1);
 var data=new Float32Array(nx*ny*nz),o=bb[0],i=0;
 for(var k=0;k<nz;k++){var z=o[2]+k*h;for(var j=0;j<ny;j++){var y=o[1]+j*h;for(var ii=0;ii<nx;ii++){data[i++]=sdf(o[0]+ii*h,y,z)}}}
 return{o:o,nx:nx,ny:ny,nz:nz,h:h,data:data}
}
function gridSampler(g){
 var nx=g.nx,ny=g.ny,nz=g.nz,h=g.h,o=g.o,d=g.data,sx=nx,sxy=nx*ny;
 var hx=o[0]+(nx-1)*h,hy=o[1]+(ny-1)*h,hz=o[2]+(nz-1)*h;
 return function(x,y,z){
  var cx=x<o[0]?o[0]:x>hx?hx:x,cy=y<o[1]?o[1]:y>hy?hy:y,cz=z<o[2]?o[2]:z>hz?hz:z;
  var fx=(cx-o[0])/h,fy=(cy-o[1])/h,fz=(cz-o[2])/h;var i=Math.floor(fx),j=Math.floor(fy),k=Math.floor(fz);
  if(i>=nx-1)i=nx-2;if(j>=ny-1)j=ny-2;if(k>=nz-1)k=nz-2;
  var tx=fx-i,ty=fy-j,tz=fz-k,b=i+j*sx+k*sxy;
  var c00=d[b]*(1-tx)+d[b+1]*tx,c10=d[b+sx]*(1-tx)+d[b+sx+1]*tx,c01=d[b+sxy]*(1-tx)+d[b+sxy+1]*tx,c11=d[b+sx+sxy]*(1-tx)+d[b+sx+sxy+1]*tx;
  var v=(c00*(1-ty)+c10*ty)*(1-tz)+(c01*(1-ty)+c11*ty)*tz;
  var ex=x-cx,ey=y-cy,ez=z-cz;if(ex||ey||ez)v+=sqrt(ex*ex+ey*ey+ez*ez);
  return v}
}
function blurAxis(src,dst,nx,ny,nz,axis,ker,rad){
 var st=axis===0?1:axis===1?nx:nx*ny,len=axis===0?nx:axis===1?ny:nz;
 var o1=axis===0?ny:nx,o2=axis===2?ny:nz;
 var s1=axis===0?nx:1,s2=axis===2?nx:nx*ny;
 if(axis===0){s1=nx;s2=nx*ny}else if(axis===1){s1=1;s2=nx*ny}else{s1=1;s2=nx}
 var c1=axis===0?ny:axis===1?nx:nx,c2=axis===0?nz:axis===1?nz:ny;
 for(var a=0;a<c2;a++)for(var b=0;b<c1;b++){var base=a*s2+b*s1;
  for(var i=0;i<len;i++){var sum=0;for(var q=-rad;q<=rad;q++){var ii=i+q;if(ii<0)ii=0;else if(ii>=len)ii=len-1;sum+=src[base+ii*st]*ker[q+rad]}dst[base+i*st]=sum}}
}
function gaussBlur(g,sigma){
 var rad=Math.max(1,Math.ceil(sigma*3)),ker=new Float32Array(2*rad+1),s=0;
 for(var q=-rad;q<=rad;q++){var w=Math.exp(-q*q/(2*sigma*sigma));ker[q+rad]=w;s+=w}
 for(var i=0;i<ker.length;i++)ker[i]/=s;
 var a=g.data,b=new Float32Array(a.length);
 blurAxis(a,b,g.nx,g.ny,g.nz,0,ker,rad);blurAxis(b,a,g.nx,g.ny,g.nz,1,ker,rad);blurAxis(a,b,g.nx,g.ny,g.nz,2,ker,rad);
 return{o:g.o,nx:g.nx,ny:g.ny,nz:g.nz,h:g.h,data:b}
}
var FILLET_K=0.52;
function pickH(bb,want){var ext=max(bb[1][0]-bb[0][0],bb[1][1]-bb[0][1],bb[1][2]-bb[0][2]);var h=want;var cells=((bb[1][0]-bb[0][0])/h+1)*((bb[1][1]-bb[0][1])/h+1)*((bb[1][2]-bb[0][2])/h+1);while(cells>1800000){h*=1.15;cells=((bb[1][0]-bb[0][0])/h+1)*((bb[1][1]-bb[0][1])/h+1)*((bb[1][2]-bb[0][2])/h+1)}return h}
function filletBody(b,r,mode,hHint){
 var ext=max(b.bb[1][0]-b.bb[0][0],b.bb[1][1]-b.bb[0][1],b.bb[1][2]-b.bb[0][2]);
 var h=pickH(bbPad(b.bb,r*2),max(min(hHint||ext/110,r/3),0.15));
 var bb=bbPad(b.bb,r*2+2*h);var g0=bakeGrid(b.sdf,bb,h);
 var orig=new Float32Array(g0.data);var sig=Math.max(0.6,FILLET_K*r/h);
 var g1=gaussBlur({o:g0.o,nx:g0.nx,ny:g0.ny,nz:g0.nz,h:h,data:new Float32Array(g0.data)},sig);
 var d=g1.data;
 if(mode==="convex"){for(var i=0;i<d.length;i++)d[i]=max(orig[i],d[i])}
 else if(mode==="concave"){for(var i2=0;i2<d.length;i2++)d[i2]=min(orig[i2],d[i2])}
 return mkBody(b.id,gridSampler(g1),b.bb)
}
function shellBody(b,t,open,hHint){
 var ext=max(b.bb[1][0]-b.bb[0][0],b.bb[1][1]-b.bb[0][1],b.bb[1][2]-b.bb[0][2]);
 var h=pickH(bbPad(b.bb,2),max(min(hHint||ext/110,t/4),0.15));
 var bb=bbPad(b.bb,2*h);var g=bakeGrid(b.sdf,bb,h),nx=g.nx,ny=g.ny,nz=g.nz,d=g.data;
 var cav=new Float32Array(d.length);for(var i=0;i<d.length;i++)cav[i]=d[i]+t;
 if(open&&open!=="none"){
  var ax="XYZ".indexOf(open.charAt(1)),pos=open.charAt(0)==="+";
  var st=ax===0?1:ax===1?nx:nx*ny,len=ax===0?nx:ax===1?ny:nz;
  var c1=ax===0?ny:nx,c2=ax===0?nz:ax===1?nz:ny;
  var s1=ax===0?nx:1,s2=ax===0?nx*ny:ax===1?nx*ny:nx;
  for(var a=0;a<c2;a++)for(var q=0;q<c1;q++){var base=a*s2+q*s1;
   if(pos){var m=1e9;for(var k=0;k<len;k++){var v=cav[base+k*st];if(v<m)m=v;cav[base+k*st]=m}}
   else{var m2=1e9;for(var k2=len-1;k2>=0;k2--){var v2=cav[base+k2*st];if(v2<m2)m2=v2;cav[base+k2*st]=m2}}}
 }
 for(var j=0;j<d.length;j++)d[j]=max(d[j],-cav[j]);
 return mkBody(b.id,gridSampler(g),b.bb)
}
/* ---------- rigid transforms ---------- */
function rotMat(ax,deg){var a=deg*PI/180,c=Math.cos(a),s=Math.sin(a);
 if(ax==="X")return[1,0,0,0,c,-s,0,s,c];if(ax==="Y")return[c,0,s,0,1,0,-s,0,c];return[c,-s,0,s,c,0,0,0,1]}
function mulV(m,x,y,z){return[m[0]*x+m[1]*y+m[2]*z,m[3]*x+m[4]*y+m[5]*z,m[6]*x+m[7]*y+m[8]*z]}
function transformBody(b,R,t){ /* p' = R p + t ; sdf'(p)=sdf(R^T (p-t)) */
 var f=b.sdf;var sdf=function(x,y,z){var dx=x-t[0],dy=y-t[1],dz=z-t[2];return f(R[0]*dx+R[3]*dy+R[6]*dz,R[1]*dx+R[4]*dy+R[7]*dz,R[2]*dx+R[5]*dy+R[8]*dz)};
 var c=bbCorners(b.bb).map(function(p){var q=mulV(R,p[0],p[1],p[2]);return[q[0]+t[0],q[1]+t[1],q[2]+t[2]]});
 return mkBody(b.id,sdf,bbOf(c))
}
var I3=[1,0,0,0,1,0,0,0,1];
function axisVec(a){return a==="X"?[1,0,0]:a==="Y"?[0,1,0]:[0,0,1]}
/* ---------- feature evaluation ---------- */
function hashFeat(f){return JSON.stringify(f)}
function evaluate(doc,upto,hHint,cache){
 var env=makeEnv(doc.params);var penv=JSON.stringify(doc.params||[]);
 var bodies=[],sketches=[],errors={},nextBody=1,names={},key=penv+"|"+(hHint||0).toFixed(3);
 var st={bodies:bodies,sketches:sketches};
 var feats=doc.features;var last=upto==null?feats.length-1:upto;
 for(var i=0;i<=last&&i<feats.length;i++){
  var f=feats[i];key+="|"+hashFeat(f);
  var hit=cache&&cache[i]&&cache[i].key===key?cache[i]:null;
  if(hit){bodies=hit.bodies;sketches=hit.sketches;errors=Object.assign({},hit.errors);nextBody=hit.nextBody;continue}
  var bl=bodies.slice(),sl=sketches.slice(),er=Object.assign({},errors),nb=nextBody;
  try{
   var res=applyFeature(f,bl,sl,env,hHint,function(){return"B"+(nb++)});
   bl=res.bodies;sl=res.sketches
  }catch(e){er[f.id]=e&&e.message?e.message:String(e)}
  bodies=bl;sketches=sl;errors=er;nextBody=nb;
  if(cache)cache[i]={key:key,bodies:bodies,sketches:sketches,errors:Object.assign({},errors),nextBody:nextBody};
 }
 return{bodies:bodies,sketches:sketches,errors:errors,env:env}
}
function findBody(bl,id){for(var i=0;i<bl.length;i++)if(bl[i].id===id)return i;return -1}
function pickTarget(bl,t){if(t&&t!=="auto"&&t!=="all"){var i=findBody(bl,t);if(i>=0)return[i]}if(t==="all")return bl.map(function(_,i){return i});return bl.length?[bl.length-1]:[]}
function csg(a,b,op){
 var fa=a.sdf,fb=b.sdf;
 if(op==="join")return mkBody(a.id,function(x,y,z){return min(fa(x,y,z),fb(x,y,z))},bbUnion(a.bb,b.bb));
 if(op==="cut")return mkBody(a.id,function(x,y,z){return max(fa(x,y,z),-fb(x,y,z))},a.bb);
 var bb=bbInter(a.bb,b.bb);return mkBody(a.id,function(x,y,z){return max(fa(x,y,z),fb(x,y,z))},bb)
}
function combineTool(bl,tool,op,target,newId){
 if(op==="new"||(!bl.length&&op==="join")){tool.id=newId();bl.push(tool);return bl}
 var idx=op==="join"?pickTarget(bl,target).slice(0,1):pickTarget(bl,(target===undefined||target==="auto")?"all":target);
 if(!idx.length)throw new Error("No body to "+op);
 if(op==="join"){var k=idx[0];bl[k]=csg(bl[k],tool,"join");return bl}
 idx.forEach(function(k){bl[k]=csg(bl[k],tool,op)});return bl
}
function applyFeature(f,bl,sl,env,hHint,newId){
 var p=f.p||{};
 if(f.type==="sketch"){
  var fr=frame(p.plane,ev(p.offset||0,env));
  var sk={id:f.id,name:f.name,frame:fr,ents:f.ents||[],vis:f.vis!==false,evEnts:sketchEnts(f,env)};
  sl=sl.concat([sk]);return{bodies:bl,sketches:sl}
 }
 if(f.type==="extrude"||f.type==="revolve"){
  var regs=[];
  (p.profiles||[]).forEach(function(pr){var sk=sl.filter(function(s){return s.id===pr.sk})[0];if(!sk)throw new Error("Sketch missing");var r=regionOf(sk.evEnts,pr.eid);if(!r)throw new Error("Profile missing");regs.push({sk:sk,r:r})});
  if(!regs.length)throw new Error("Select a profile");
  var fr0=regs[0].sk.frame;
  var f2=regs.length===1?regs[0].r.f:function(u,v){var m=1e9;for(var i=0;i<regs.length;i++){var d=regs[i].r.f(u,v);if(d<m)m=d}return m};
  var all=[];regs.forEach(function(g){all.push(g.r.outer)});var b2=bb2(all);
  var tool;
  if(f.type==="extrude"){
   var dist=ev(p.dist,env);if(!dist)throw new Error("Distance is zero");
   var n0=0,n1=dist;if(p.dir==="sym"){n0=-dist/2;n1=dist/2}else if(p.dir==="rev"){n0=-dist;n1=0}
   tool=mkBody("t",extrudeSdf(f2,fr0,n0,n1),bbExtrude(b2,fr0,min(n0,n1),max(n0,n1)))
  }else{
   var ax=p.axis==="U"?"U":"V";var rr=ax==="V"?max(abs(b2[0]),abs(b2[1])):max(abs(b2[2]),abs(b2[3]));
   var lo=ax==="V"?[-rr,b2[2],-rr]:[b2[0],-rr,-rr],hi=ax==="V"?[rr,b2[3],rr]:[b2[1],rr,rr];var cs=[];for(var q=0;q<8;q++)cs.push(toWorld(fr0,q&1?hi[0]:lo[0],q&2?hi[1]:lo[1],q&4?hi[2]:lo[2]));
   var simple=regs.length===1&&!regs[0].r.holes.length&&regs[0].r.outer.t!=="circ";tool=mkBody("t",simple?revolveSdf2(revSdf(regs[0].r.outer,ax),fr0,ax):revolveSdf(f2,fr0,ax),bbOf(cs))
  }
  return{bodies:combineTool(bl,tool,p.op||"new",p.target,newId),sketches:sl}
 }
 if(f.type==="box"){
  var cx=ev(p.x,env),cy=ev(p.y,env),cz=ev(p.z,env),w=ev(p.w,env)/2,h=ev(p.h,env)/2,d=ev(p.d,env)/2;
  if(w<=0||h<=0||d<=0)throw new Error("Size must be positive");
  var sd=function(x,y,z){var qx=abs(x-cx)-w,qy=abs(y-cy)-h,qz=abs(z-cz)-d;var ox=qx>0?qx:0,oy=qy>0?qy:0,oz=qz>0?qz:0;return sqrt(ox*ox+oy*oy+oz*oz)+min(max(qx,max(qy,qz)),0)};
  return{bodies:combineTool(bl,mkBody("t",sd,[[cx-w,cy-h,cz-d],[cx+w,cy+h,cz+d]]),p.op||"new",p.target,newId),sketches:sl}
 }
 if(f.type==="cylinder"){
  var X=ev(p.x,env),Y=ev(p.y,env),Z=ev(p.z,env),r=ev(p.dia,env)/2,hh=ev(p.h,env)/2,ax=p.axis||"Y";
  if(r<=0||hh<=0)throw new Error("Size must be positive");
  var ia=ax==="X"?0:ax==="Y"?1:2;
  var cyl=function(x,y,z){var q=[x-X,y-Y,z-Z],a=q[ia],o1=q[(ia+1)%3],o2=q[(ia+2)%3];var w0=sqrt(o1*o1+o2*o2)-r,w1=abs(a)-hh;var a0=w0>0?w0:0,b0=w1>0?w1:0;return min(max(w0,w1),0)+sqrt(a0*a0+b0*b0)};
  var e=[r,r,r];e[ia]=hh;
  return{bodies:combineTool(bl,mkBody("t",cyl,[[X-e[0],Y-e[1],Z-e[2]],[X+e[0],Y+e[1],Z+e[2]]]),p.op||"new",p.target,newId),sketches:sl}
 }
 if(f.type==="sphere"){
  var X2=ev(p.x,env),Y2=ev(p.y,env),Z2=ev(p.z,env),r2=ev(p.dia,env)/2;if(r2<=0)throw new Error("Size must be positive");
  var sp=function(x,y,z){var dx=x-X2,dy=y-Y2,dz=z-Z2;return sqrt(dx*dx+dy*dy+dz*dz)-r2};
  return{bodies:combineTool(bl,mkBody("t",sp,[[X2-r2,Y2-r2,Z2-r2],[X2+r2,Y2+r2,Z2+r2]]),p.op||"new",p.target,newId),sketches:sl}
 }
 if(f.type==="hole"){
  var hx=ev(p.x,env),hy=ev(p.y,env),hz=ev(p.z,env),dia=ev(p.dia,env),dep=p.thru?1e5:ev(p.depth,env);var nrm=axisVec(p.ax.charAt(1));var sg=p.ax.charAt(0)==="+"?1:-1;
  if(dia<=0||dep<=0)throw new Error("Size must be positive");
  var idx=pickTarget(bl,p.target);if(!idx.length)throw new Error("No body");
  var ia2="XYZ".indexOf(p.ax.charAt(1));
  var tools=[{dia:dia,dep:dep,off:0}];
  if(p.kind==="cbore"){var cd=ev(p.cbDia,env),cdp=ev(p.cbDepth,env);if(cd>dia&&cdp>0)tools.push({dia:cd,dep:cdp,off:0})}
  idx.forEach(function(k){
   var fb=bl[k].sdf;
   var fh=function(x,y,z){var q=[x-hx,y-hy,z-hz],a=q[ia2]*sg,o1=q[(ia2+1)%3],o2=q[(ia2+2)%3];var m=1e9;
    for(var t=0;t<tools.length;t++){var T=tools[t];var w0=sqrt(o1*o1+o2*o2)-T.dia/2;var w1=max(-a-T.dep,a-20);var a0=w0>0?w0:0,b0=w1>0?w1:0;var v=min(max(w0,w1),0)+sqrt(a0*a0+b0*b0);if(v<m)m=v}return m};
   bl[k]=mkBody(bl[k].id,function(x,y,z){return max(fb(x,y,z),-fh(x,y,z))},bl[k].bb)
  });
  return{bodies:bl,sketches:sl}
 }
 if(f.type==="presspull"){
  var px=ev(p.x,env),py=ev(p.y,env),pz=ev(p.z,env),dd=ev(p.dist,env);var ia3="XYZ".indexOf(p.ax.charAt(1)),sg3=p.ax.charAt(0)==="+"?1:-1;
  if(!dd)throw new Error("Distance is zero");
  var ti=findBody(bl,p.target);if(ti<0)throw new Error("Select a face");
  var c=[px,py,pz][ia3],B=bl[ti],fb3=B.sdf,eps=0.6;
  var sl3=function(x,y,z){var q=[x,y,z];q[ia3]=c-sg3*eps;return fb3(q[0],q[1],q[2])};
  var toolf;
  if(dd>0)toolf=function(x,y,z){var a=([x,y,z][ia3]-c)*sg3;var w0=sl3(x,y,z),w1=max(-a-eps,a-dd);var a0=w0>0?w0:0,b0=w1>0?w1:0;return min(max(w0,w1),0)+sqrt(a0*a0+b0*b0)};
  else toolf=function(x,y,z){var a=([x,y,z][ia3]-c)*sg3;var w0=sl3(x,y,z),w1=max(-a+dd,a-eps);var a0=w0>0?w0:0,b0=w1>0?w1:0;return min(max(w0,w1),0)+sqrt(a0*a0+b0*b0)};
  var bbT=B.bb.map(function(a){return a.slice()});var lo=bbT[0],hi=bbT[1];
  var nbb=[lo.slice(),hi.slice()];if(dd>0){if(sg3>0)nbb[1][ia3]=max(hi[ia3],c+dd);else nbb[0][ia3]=min(lo[ia3],c-dd)}
  var tb=mkBody("t",toolf,bbPad(nbb,1));
  bl[ti]=csg(B,tb,dd>0?"join":"cut");bl[ti].bb=nbb;return{bodies:bl,sketches:sl}
 }
 if(f.type==="fillet"||f.type==="shell"){
  var idx2=pickTarget(bl,p.target);if(!idx2.length)throw new Error("No body");
  idx2.forEach(function(k){
   if(f.type==="fillet"){var r3=ev(p.r,env);if(r3<=0)throw new Error("Radius must be positive");bl[k]=filletBody(bl[k],r3,p.mode||"all",hHint)}
   else{var t2=ev(p.t,env);if(t2<=0)throw new Error("Thickness must be positive");bl[k]=shellBody(bl[k],t2,p.open,hHint)}
  });
  return{bodies:bl,sketches:sl}
 }
 if(f.type==="move"){
  var mi=findBody(bl,p.target);if(mi<0)throw new Error("Select a body");
  var R=rotMat(p.rax||"Y",ev(p.ang,env));var t=[ev(p.dx,env),ev(p.dy,env),ev(p.dz,env)];
  var nb2=transformBody(bl[mi],R,t);
  if(p.copy){nb2.id=newId();bl.push(nb2)}else bl[mi]=nb2;
  return{bodies:bl,sketches:sl}
 }
 if(f.type==="mirror"){
  var mi2=findBody(bl,p.target);if(mi2<0)throw new Error("Select a body");
  var S=p.plane==="YZ"?[-1,1,1]:p.plane==="XZ"?[1,-1,1]:[1,1,-1];var B2=bl[mi2],fb2=B2.sdf;
  var mir=mkBody("t",function(x,y,z){return fb2(x*S[0],y*S[1],z*S[2])},bbOf(bbCorners(B2.bb).map(function(q){return[q[0]*S[0],q[1]*S[1],q[2]*S[2]]})));
  if(p.newBody){mir.id=newId();bl.push(mir)}else bl[mi2]=csg(B2,mir,"join");return{bodies:bl,sketches:sl}
 }
 if(f.type==="pattern"){
  var pi=findBody(bl,p.target);if(pi<0)throw new Error("Select a body");
  var n=Math.round(ev(p.n,env));if(n<2||n>40)throw new Error("Count must be 2 to 40");
  var B3=bl[pi],copies=[B3];var ax3=p.axis||"X";
  for(var q=1;q<n;q++){
   var Rm=I3,tv=[0,0,0];
   if(p.kind==="circ"){var tot=ev(p.angle,env);var step=Math.abs(tot)>=360?tot/n:tot/(n-1);Rm=rotMat(ax3,step*q)}
   else{var sp2=ev(p.spacing,env);var av=axisVec(ax3);tv=[av[0]*sp2*q,av[1]*sp2*q,av[2]*sp2*q]}
   copies.push(transformBody(B3,Rm,tv))
  }
  var fs=copies.map(function(c){return c.sdf});var bbU=copies[0].bb;copies.forEach(function(c){bbU=bbUnion(bbU,c.bb)});
  bl[pi]=mkBody(B3.id,function(x,y,z){var m=fs[0](x,y,z);for(var i=1;i<fs.length;i++){var v=fs[i](x,y,z);if(v<m)m=v}return m},bbU);
  return{bodies:bl,sketches:sl}
 }
 if(f.type==="combine"){
  var a=findBody(bl,p.target),b=findBody(bl,p.tool);if(a<0||b<0||a===b)throw new Error("Select two different bodies");
  var nbody=csg(bl[a],bl[b],p.op||"join");var out=[];bl.forEach(function(x,i){if(i===a)out.push(nbody);else if(i!==b)out.push(x)});return{bodies:out,sketches:sl}
 }
 if(f.type==="remove"){var ri=findBody(bl,p.target);if(ri<0)throw new Error("Body not found");bl.splice(ri,1);return{bodies:bl,sketches:sl}}
 throw new Error("Unknown feature "+f.type)
}
/* ---------- mesher: marching tetrahedra ---------- */
function meshBody(sdf,bb,h,wantVol){
 var m=2;var lo=[bb[0][0]-m*h,bb[0][1]-m*h,bb[0][2]-m*h];
 var nx=Math.ceil((bb[1][0]-bb[0][0])/h)+2*m+1,ny=Math.ceil((bb[1][1]-bb[0][1])/h)+2*m+1,nz=Math.ceil((bb[1][2]-bb[0][2])/h)+2*m+1;
 var vals=new Float32Array(nx*ny*nz),i=0;
 for(var k=0;k<nz;k++){var z=lo[2]+k*h;for(var j=0;j<ny;j++){var y=lo[1]+j*h;for(var ii=0;ii<nx;ii++)vals[i++]=sdf(lo[0]+ii*h,y,z)}}
 var vol=0;if(wantVol){for(var q=0;q<vals.length;q++){var c=0.5-vals[q]/h;vol+=c<0?0:c>1?1:c}vol*=h*h*h}
 var pos=[],nrm=[];var sx=nx,sxy=nx*ny;
 function gr(a,b,c,o){var i0=a>0?a-1:0,i1=a<nx-1?a+1:a,j0=b>0?b-1:0,j1=b<ny-1?b+1:b,k0=c>0?c-1:0,k1=c<nz-1?c+1:c;
  o[0]=vals[i1+b*sx+c*sxy]-vals[i0+b*sx+c*sxy];o[1]=vals[a+j1*sx+c*sxy]-vals[a+j0*sx+c*sxy];o[2]=vals[a+b*sx+k1*sxy]-vals[a+b*sx+k0*sxy]}
 var CX=[0,1,1,0,0,1,1,0],CY=[0,0,1,1,0,0,1,1],CZ=[0,0,0,0,1,1,1,1];
 var TETS=[[0,5,1,6],[0,1,2,6],[0,2,3,6],[0,3,7,6],[0,7,4,6],[0,4,5,6]];
 var cv=new Float32Array(8),ci=new Int32Array(8),g1=[0,0,0],g2=[0,0,0];
 var tri=[0,0,0,0,0,0,0,0,0],tn=[0,0,0,0,0,0,0,0,0];
 function E(a,b,slot){ /* corner indices a,b of current cell */
  var va=cv[a],vb=cv[b],t=va/(va-vb);
  var ax=ci[a]%nx,ay=Math.floor(ci[a]/nx)%ny,az=Math.floor(ci[a]/sxy),bx=ci[b]%nx,by=Math.floor(ci[b]/nx)%ny,bz=Math.floor(ci[b]/sxy);
  tri[slot*3]=lo[0]+(ax+(bx-ax)*t)*h;tri[slot*3+1]=lo[1]+(ay+(by-ay)*t)*h;tri[slot*3+2]=lo[2]+(az+(bz-az)*t)*h;
  gr(ax,ay,az,g1);gr(bx,by,bz,g2);
  var nxv=g1[0]+(g2[0]-g1[0])*t,nyv=g1[1]+(g2[1]-g1[1])*t,nzv=g1[2]+(g2[2]-g1[2])*t,l=sqrt(nxv*nxv+nyv*nyv+nzv*nzv)||1;
  tn[slot*3]=nxv/l;tn[slot*3+1]=nyv/l;tn[slot*3+2]=nzv/l
 }
 function emit(){ /* tri holds one triangle; orient to match normals */
  var ux=tri[3]-tri[0],uy=tri[4]-tri[1],uz=tri[5]-tri[2],vx=tri[6]-tri[0],vy=tri[7]-tri[1],vz=tri[8]-tri[2];
  var cx=uy*vz-uz*vy,cy=uz*vx-ux*vz,cz=ux*vy-uy*vx;
  var ax=tn[0]+tn[3]+tn[6],ay=tn[1]+tn[4]+tn[7],az=tn[2]+tn[5]+tn[8];
  if(cx*cx+cy*cy+cz*cz<1e-14)return;
  if(cx*ax+cy*ay+cz*az<0){
   pos.push(tri[0],tri[1],tri[2],tri[6],tri[7],tri[8],tri[3],tri[4],tri[5]);nrm.push(tn[0],tn[1],tn[2],tn[6],tn[7],tn[8],tn[3],tn[4],tn[5])
  }else{pos.push(tri[0],tri[1],tri[2],tri[3],tri[4],tri[5],tri[6],tri[7],tri[8]);nrm.push(tn[0],tn[1],tn[2],tn[3],tn[4],tn[5],tn[6],tn[7],tn[8])}
 }
 for(var kk=0;kk<nz-1;kk++)for(var jj=0;jj<ny-1;jj++)for(var i2=0;i2<nx-1;i2++){
  var base=i2+jj*sx+kk*sxy,neg=0;
  for(var c2=0;c2<8;c2++){var idx=base+CX[c2]+CY[c2]*sx+CZ[c2]*sxy;ci[c2]=idx;var v=vals[idx];cv[c2]=v;if(v<0)neg++}
  if(neg===0||neg===8)continue;
  for(var t=0;t<6;t++){var T=TETS[t];var ins=[],outs=[];for(var w=0;w<4;w++){if(cv[T[w]]<0)ins.push(T[w]);else outs.push(T[w])}
   var n=ins.length;if(n===0||n===4)continue;
   if(n===1){E(ins[0],outs[0],0);E(ins[0],outs[1],1);E(ins[0],outs[2],2);emit()}
   else if(n===3){E(outs[0],ins[0],0);E(outs[0],ins[1],1);E(outs[0],ins[2],2);emit()}
   else{var a=ins[0],b=ins[1],c=outs[0],d=outs[1];
    E(a,c,0);E(a,d,1);E(b,d,2);emit();
    E(a,c,0);E(b,d,1);E(b,c,2);emit()}
  }
 }
 return{pos:new Float32Array(pos),nrm:new Float32Array(nrm),n:pos.length/3,vol:vol,h:h}
}
/* ---------- ray picking ---------- */
function rayTri(o,d,m,i){var p=m.pos,a=i*9;
 var e1x=p[a+3]-p[a],e1y=p[a+4]-p[a+1],e1z=p[a+5]-p[a+2],e2x=p[a+6]-p[a],e2y=p[a+7]-p[a+1],e2z=p[a+8]-p[a+2];
 var px=d[1]*e2z-d[2]*e2y,py=d[2]*e2x-d[0]*e2z,pz=d[0]*e2y-d[1]*e2x;var det=e1x*px+e1y*py+e1z*pz;if(det>-1e-12&&det<1e-12)return -1;
 var inv=1/det,tx=o[0]-p[a],ty=o[1]-p[a+1],tz=o[2]-p[a+2];var u=(tx*px+ty*py+tz*pz)*inv;if(u<0||u>1)return -1;
 var qx=ty*e1z-tz*e1y,qy=tz*e1x-tx*e1z,qz=tx*e1y-ty*e1x;var v=(d[0]*qx+d[1]*qy+d[2]*qz)*inv;if(v<0||u+v>1)return -1;
 var t=(e2x*qx+e2y*qy+e2z*qz)*inv;return t>1e-6?t:-1}
function rayMesh(o,d,m){var best=-1,bi=-1;for(var i=0;i<m.n/3;i++){var t=rayTri(o,d,m,i);if(t>0&&(best<0||t<best)){best=t;bi=i}}
 if(bi<0)return null;var n=m.nrm,a=bi*9;var nx=n[a]+n[a+3]+n[a+6],ny=n[a+1]+n[a+4]+n[a+7],nz=n[a+2]+n[a+5]+n[a+8];var l=sqrt(nx*nx+ny*ny+nz*nz)||1;
 return{t:best,p:[o[0]+d[0]*best,o[1]+d[1]*best,o[2]+d[2]*best],n:[nx/l,ny/l,nz/l]}}
function snapAxis(n){var ax=abs(n[0])>abs(n[1])&&abs(n[0])>abs(n[2])?0:abs(n[1])>abs(n[2])?1:2;return(n[ax]>=0?"+":"-")+"XYZ".charAt(ax)}
/* find the exact flat-face coordinate along an axis near a picked point */
function faceCoord(sdf,p,axStr,h){var ia="XYZ".indexOf(axStr.charAt(1)),sg=axStr.charAt(0)==="+"?1:-1;
 var lo=-3*h,hi=3*h;function f(s){var q=p.slice();q[ia]+=s*sg;return sdf(q[0],q[1],q[2])}
 var flo=f(lo),fhi=f(hi);if(!(flo<0&&fhi>0))return p[ia];
 for(var i=0;i<30;i++){var mid=(lo+hi)/2;if(f(mid)<0)lo=mid;else hi=mid}
 return p[ia]+sg*(lo+hi)/2}
var API={ev:ev,makeEnv:makeEnv,PL:PL,frame:frame,toLocal:toLocal,toWorld:toWorld,evaluate:evaluate,meshBody:meshBody,rayMesh:rayMesh,snapAxis:snapAxis,faceCoord:faceCoord,regionOf:regionOf,pickRegion:pickRegion,sketchEnts:sketchEnts,isProfile:isProfile,area2:area2,bbUnion:bbUnion,bbPad:bbPad,pickH:pickH,setFilletK:function(k){FILLET_K=k},axisVec:axisVec,filletBody:filletBody,mkBody:mkBody,rotMat:rotMat};
if(typeof module!=="undefined")module.exports=API;else root.WSC=API;
})(typeof window!=="undefined"?window:globalThis);

;/* Auto 3D Workshop: interface part 1 (state, camera, renderer, scene) */
(function(){
var C=window.WSC;
var root=null,glc=null,ov=null,gl=null,ctx=null,W=1,H=1,DPR=1;
var S={doc:null,undo:[],redo:[],cache:{},meshes:{},h:1,scene:null,sel:{body:null,feat:null,ent:null},tool:null,sk:null,D:null,hover:null,showPlanes:{XY:false,XZ:false,YZ:false},hidden:{},grid:true,snap:true,msg:"",numEntry:null,cursor:null,dirty:true,quality:"high",saveT:null};
var cam={tx:0,ty:20,tz:0,az:0.62,el:0.5,dist:240,fov:38*Math.PI/180};
var anim=null;
function newDoc(){return{name:"Untitled",params:[],features:[],act:0,nid:1,meta:{}}}
S.doc=newDoc();
var $=function(s,r){return(r||root).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||root).querySelectorAll(s))};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function fmt(n,d){if(!isFinite(n))return"-";var s=(+n).toFixed(d==null?2:d);return s.replace(/\.?0+$/,"")||"0"}
/* ---------- history / persistence ---------- */
function snap(){return JSON.stringify(S.doc)}
function pushUndo(){S.undo.push(snap());if(S.undo.length>80)S.undo.shift();S.redo=[]}
function setDoc(json){S.doc=JSON.parse(json);S.cache={};S.sel={body:null,feat:null,ent:null};if(S.sk&&!S.doc.features.some(function(f){return f.id===S.sk.id})){S.sk=null;S.skTool=null;S.draft=null}rebuild()}
function undo(){if(!S.undo.length)return;S.redo.push(snap());setDoc(S.undo.pop());status("Undo")}
function redo(){if(!S.redo.length)return;S.undo.push(snap());setDoc(S.redo.pop());status("Redo")}
function persist(){clearTimeout(S.saveT);S.saveT=setTimeout(function(){try{localStorage.setItem("auto-ws-doc",snap())}catch(e){}},400)}
function status(t){S.msg=t;var el=root&&$(".ws-status");if(el)el.textContent=t}
function nid(p){return p+(S.doc.nid++)}
/* ---------- camera ---------- */
function camBasis(){var ce=Math.cos(cam.el),se=Math.sin(cam.el),ca=Math.cos(cam.az),sa=Math.sin(cam.az);
 var eye=[cam.tx+cam.dist*ce*sa,cam.ty+cam.dist*se,cam.tz+cam.dist*ce*ca];
 var fw=[-ce*sa,-se,-ce*ca],up=[-se*sa,ce,-se*ca];
 var rt=[fw[1]*up[2]-fw[2]*up[1],fw[2]*up[0]-fw[0]*up[2],fw[0]*up[1]-fw[1]*up[0]];
 return{eye:eye,fw:fw,up:up,rt:rt}}
function mat4mul(a,b){var o=new Float32Array(16);for(var c=0;c<4;c++)for(var r=0;r<4;r++){var s=0;for(var k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s}return o}
function viewProj(){var b=camBasis(),e=b.eye,f=b.fw,u=b.up,s=b.rt;
 var V=new Float32Array([s[0],u[0],-f[0],0,s[1],u[1],-f[1],0,s[2],u[2],-f[2],0,-(s[0]*e[0]+s[1]*e[1]+s[2]*e[2]),-(u[0]*e[0]+u[1]*e[1]+u[2]*e[2]),(f[0]*e[0]+f[1]*e[1]+f[2]*e[2]),1]);
 var near=Math.max(0.5,cam.dist*0.02),far=cam.dist*20+2000,t=1/Math.tan(cam.fov/2),asp=W/H;
 var P=new Float32Array([t/asp,0,0,0,0,t,0,0,0,0,-(far+near)/(far-near),-1,0,0,-2*far*near/(far-near),0]);
 return mat4mul(P,V)}
function project(p){var m=S.vp,x=p[0],y=p[1],z=p[2];var cx=m[0]*x+m[4]*y+m[8]*z+m[12],cy=m[1]*x+m[5]*y+m[9]*z+m[13],cw=m[3]*x+m[7]*y+m[11]*z+m[15];
 if(cw<=0.001)return null;return[(cx/cw*0.5+0.5)*W,(1-(cy/cw*0.5+0.5))*H,cw]}
function rayAt(sx,sy){var b=camBasis(),t=Math.tan(cam.fov/2),asp=W/H;var nx=(sx/W*2-1)*t*asp,ny=(1-sy/H*2)*t;
 var d=[b.fw[0]+b.rt[0]*nx+b.up[0]*ny,b.fw[1]+b.rt[1]*nx+b.up[1]*ny,b.fw[2]+b.rt[2]*nx+b.up[2]*ny];var l=Math.sqrt(d[0]*d[0]+d[1]*d[1]+d[2]*d[2]);return{o:b.eye,d:[d[0]/l,d[1]/l,d[2]/l]}}
function rayPlane(r,fr){var N=fr.N,den=r.d[0]*N[0]+r.d[1]*N[1]+r.d[2]*N[2];if(Math.abs(den)<1e-9)return null;
 var t=((fr.O[0]-r.o[0])*N[0]+(fr.O[1]-r.o[1])*N[1]+(fr.O[2]-r.o[2])*N[2])/den;if(t<0)return null;
 var p=[r.o[0]+r.d[0]*t,r.o[1]+r.d[1]*t,r.o[2]+r.d[2]*t];var l=C.toLocal(fr,p[0],p[1],p[2]);return{t:t,u:l[0],v:l[1],p:p}}
function pxPerMm(at){var a=project(at||[cam.tx,cam.ty,cam.tz]);if(!a)return 4;var s=(H/2)/Math.tan(cam.fov/2);return s/a[2]}
function animateTo(t,ms){var from={tx:cam.tx,ty:cam.ty,tz:cam.tz,az:cam.az,el:cam.el,dist:cam.dist};
 var da=t.az-from.az;if(t.az!=null){while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI}
 anim={t0:performance.now(),ms:ms||380,from:from,to:t,da:da};S.dirty=true}
function stepAnim(now){if(!anim)return;var k=Math.min(1,(now-anim.t0)/anim.ms),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,f=anim.from,t=anim.to;
 ["tx","ty","tz","dist","el"].forEach(function(n){if(t[n]!=null)cam[n]=f[n]+(t[n]-f[n])*e});if(t.az!=null)cam.az=f.az+anim.da*e;
 if(k>=1)anim=null;S.dirty=true}
var VIEWS={front:[0,0],back:[Math.PI,0],right:[Math.PI/2,0],left:[-Math.PI/2,0],top:[0,Math.PI/2-0.0001],bottom:[0,-Math.PI/2+0.0001],home:[0.62,0.5]};
function setView(n){var v=VIEWS[n];if(!v)return;animateTo({az:v[0],el:v[1]})}
function sceneBB(){var bb=null;(S.scene?S.scene.bodies:[]).forEach(function(b){if(S.hidden["b:"+b.id])return;bb=bb?C.bbUnion(bb,b.bb):b.bb});return bb}
function fitView(){var bb=sceneBB();if(!bb){animateTo({tx:0,ty:20,tz:0,dist:240});return}
 var c=[(bb[0][0]+bb[1][0])/2,(bb[0][1]+bb[1][1])/2,(bb[0][2]+bb[1][2])/2],r=Math.sqrt(Math.pow(bb[1][0]-bb[0][0],2)+Math.pow(bb[1][1]-bb[0][1],2)+Math.pow(bb[1][2]-bb[0][2],2))/2;
 animateTo({tx:c[0],ty:c[1],tz:c[2],dist:Math.max(40,r/Math.sin(cam.fov/2)*1.1)})}
/* ---------- scene evaluation + meshes ---------- */
var BODY_COLORS=["#9aa7b8","#e11d48","#f59e0b","#22c55e","#06b6d4","#6366f1","#d946ef","#f1f5f9"];
var MATERIALS={"ABS plastic":1.05,"Acrylic":1.18,"Aluminium":2.7,"Steel":7.85,"Oak":0.75,"MDF":0.75,"Brass":8.5};
function sceneForDoc(doc,upto){
 var hint=S.h,sc=C.evaluate(doc,upto,hint,S.cache);
 var bb=null;sc.bodies.forEach(function(b){bb=bb?C.bbUnion(bb,b.bb):b.bb});
 if(bb){var ext=Math.max(bb[1][0]-bb[0][0],bb[1][1]-bb[0][1],bb[1][2]-bb[0][2]);var want=Math.max(ext/(S.quality==="low"?50:80),0.25);want=Math.round(want*20)/20;
  if(Math.abs(want-hint)/hint>0.3){S.h=want;sc=C.evaluate(doc,upto,want,S.cache)}}
 return sc}
function meshOf(b){var key=b.uid+"@"+S.h.toFixed(3);var m=S.meshes[key];if(!m){var ks=Object.keys(S.meshes);if(ks.length>40)ks.slice(0,20).forEach(function(k){delete S.meshes[k]});m=S.meshes[key]=C.meshBody(b.sdf,b.bb,S.h,true);m.bufs=null;m.uid=b.uid}return m}
function rebuild(){
 var D=S.D,doc=S.doc,upto=doc.act-1;
 if(S.sk){var i=doc.features.map(function(f){return f.id}).indexOf(S.sk.id);upto=i}
 var d=doc;
 if(D&&D.feat){d=JSON.parse(JSON.stringify(doc));var ix=d.features.map(function(f){return f.id}).indexOf(D.feat.id);
  if(ix>=0){d.features[ix]=D.feat;upto=ix}else{d.features.splice(D.at,0,D.feat);upto=D.at}}
 var t0=performance.now();
 try{S.scene=sceneForDoc(d,upto)}catch(e){S.scene={bodies:[],sketches:[],errors:{},env:{}};status("Error: "+e.message)}
 S.evalMs=performance.now()-t0;
 var ids={};S.scene.bodies.forEach(function(b){ids[b.id]=1});
 if(S.sel.body&&!ids[S.sel.body])S.sel.body=null;
 S.dirty=true;S.needPanels=true;S.needInfo=true;persist()}
function bodyMeta(id){var m=S.doc.meta[id];if(!m){var n=Object.keys(S.doc.meta).length;m=S.doc.meta[id]={color:BODY_COLORS[n%BODY_COLORS.length],mat:"ABS plastic"}}return m}
/* ---------- WebGL ---------- */
var P1=null,P2=null,gridBuf=null,gridN=0,gridKey="",axisBuf=null;
function sh(t,src){var s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s}
function prog(vs,fs){var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,vs));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));return p}
var P3=null,P4=null,P5=null,P6=null,quadBuf=null;
function initGL(){
 gl=glc.getContext("webgl",{antialias:true,alpha:false,preserveDrawingBuffer:false})||glc.getContext("experimental-webgl");
 if(!gl)return false;
 P1=prog("attribute vec3 p;attribute vec3 n;uniform mat4 m;varying vec3 vN;varying vec3 vP;void main(){vN=n;vP=p;gl_Position=m*vec4(p,1.);}",
 "precision mediump float;varying vec3 vN;varying vec3 vP;uniform vec3 eye;uniform vec3 col;uniform vec3 tint;uniform float metal;uniform float gy;void main(){vec3 N=normalize(vN);vec3 V=normalize(eye-vP);if(dot(N,V)<0.)N=-N;vec3 L1=normalize(vec3(.45,.85,.5));vec3 L2=normalize(vec3(-.7,.3,-.5));float d1=max(dot(N,L1),0.),d2=max(dot(N,L2),0.);vec3 sky=vec3(.66,.78,1.),gr=vec3(.16,.15,.2);vec3 hemi=mix(gr,sky,N.y*.5+.5);float ao=mix(1.,mix(.5,1.,smoothstep(0.,16.,vP.y-gy)),1.-max(N.y,0.));vec3 diff=col*(hemi*.6+vec3(1.,.96,.9)*d1*.78+vec3(.45,.6,1.)*d2*.28)*ao;vec3 R=reflect(-V,N);float band=pow(1.-abs(R.y),5.);vec3 env=mix(gr*1.4,sky*1.25,smoothstep(-.35,.55,R.y))+band*vec3(.55,.62,.7);vec3 me=col*env*1.25*ao+pow(max(dot(reflect(-L1,N),V),0.),60.)*.9;vec3 c=mix(diff,me,metal);float sp=pow(max(dot(reflect(-L1,N),V),0.),36.)*(.22+.2*(1.-metal));float rim=pow(1.-max(dot(N,V),0.),3.)*.2;gl_FragColor=vec4(c+sp+rim*vec3(.45,.8,1.)+tint,1.);}");
 P2=prog("attribute vec3 p;uniform mat4 m;void main(){gl_Position=m*vec4(p,1.);}","precision mediump float;uniform vec4 c;void main(){gl_FragColor=c;}");
 P3=prog("attribute vec3 p;uniform mat4 m;varying vec3 vp;void main(){vp=p;gl_Position=m*vec4(p,1.);}","precision mediump float;varying vec3 vp;uniform vec4 c;uniform float R;void main(){float d=length(vp.xz)/R;gl_FragColor=vec4(c.rgb,c.a*(1.-smoothstep(.45,1.,d)));}");
 P4=prog("attribute vec3 p;attribute vec3 n;uniform mat4 m;uniform float w;void main(){gl_Position=m*vec4(p+normalize(n)*w,1.);}","precision mediump float;uniform vec4 c;void main(){gl_FragColor=c;}");
 P5=prog("attribute vec3 p;uniform mat4 m;uniform vec2 ctr;uniform float R;uniform float a;varying vec3 vp;void main(){vp=p;gl_Position=m*vec4(p,1.);}","precision mediump float;varying vec3 vp;uniform vec2 ctr;uniform float R;uniform float a;void main(){float d=length((vp.xz-ctr))/R;gl_FragColor=vec4(0.,0.,0.,a*(1.-smoothstep(.15,1.,d)));}");
 P6=prog("attribute vec2 p;varying float t;void main(){t=p.y*.5+.5;gl_Position=vec4(p,.999,1.);}","precision mediump float;varying float t;void main(){vec3 top=vec3(.075,.12,.21),bot=vec3(.02,.035,.07);gl_FragColor=vec4(mix(bot,top,pow(t,1.3)),1.);}");
 quadBuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quadBuf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);return true}
function buildGrid(){var bb=sceneBB();var ext=bb?Math.max(bb[1][0]-bb[0][0],bb[1][2]-bb[0][2],40):100;
 var step=ext>400?50:ext>150?20:10;var half=Math.ceil((ext*0.9+step*4)/step)*step;half=Math.max(half,step*8);var key=step+"|"+half;if(key===gridKey)return;gridKey=key;
 var v=[],n=0;for(var a=-half;a<=half+0.01;a+=step){if(Math.abs(a)<0.01)continue;v.push(a,0,-half,a,0,half,-half,0,a,half,0,a);n+=4}
 if(!gridBuf)gridBuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,gridBuf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);gridN=n;
 var L=half;if(!axisBuf)axisBuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,axisBuf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-L,0,0,L,0,0,0,-L,0,0,L,0,0,0,-L,0,0,L]),gl.STATIC_DRAW)}
function meshBufs(m){if(m.bufs)return m.bufs;var pb=gl.createBuffer(),nb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,pb);gl.bufferData(gl.ARRAY_BUFFER,m.pos,gl.STATIC_DRAW);gl.bindBuffer(gl.ARRAY_BUFFER,nb);gl.bufferData(gl.ARRAY_BUFFER,m.nrm,gl.STATIC_DRAW);m.bufs={p:pb,n:nb};return m.bufs}
function hex(c){return[parseInt(c.substr(1,2),16)/255,parseInt(c.substr(3,2),16)/255,parseInt(c.substr(5,2),16)/255]}
var METAL={"Aluminium":.8,"Steel":.9,"Brass":.85};
function drawGL(){
 gl.viewport(0,0,glc.width,glc.height);gl.clearColor(0.03,0.05,0.09,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 var vp=S.vp;buildGrid();var bb=sceneBB();
 /* background gradient */
 gl.disable(gl.DEPTH_TEST);gl.useProgram(P6);var bp=gl.getAttribLocation(P6,"p");gl.bindBuffer(gl.ARRAY_BUFFER,quadBuf);gl.enableVertexAttribArray(bp);gl.vertexAttribPointer(bp,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLES,0,3);gl.disableVertexAttribArray(bp);gl.enable(gl.DEPTH_TEST);
 /* ground grid with distance fade */
 gl.useProgram(P3);var gm=gl.getUniformLocation(P3,"m"),gc=gl.getUniformLocation(P3,"c"),gR=gl.getUniformLocation(P3,"R"),gp=gl.getAttribLocation(P3,"p");gl.uniformMatrix4fv(gm,false,vp);gl.enableVertexAttribArray(gp);
 var half=parseFloat(gridKey.split("|")[1])||200;gl.uniform1f(gR,half);
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 if(S.grid&&!S.sk){gl.bindBuffer(gl.ARRAY_BUFFER,gridBuf);gl.vertexAttribPointer(gp,3,gl.FLOAT,false,0,0);gl.uniform4f(gc,0.3,0.45,0.7,0.5);gl.drawArrays(gl.LINES,0,gridN)}
 gl.disableVertexAttribArray(gp);
 /* contact shadow */
 if(bb&&!S.sk){var ex=Math.max(bb[1][0]-bb[0][0],bb[1][2]-bb[0][2]),cx=(bb[0][0]+bb[1][0])/2,cz=(bb[0][2]+bb[1][2])/2,hgt=Math.max(0,bb[0][1]);var sa=0.5/(1+hgt/Math.max(20,ex*0.6));
  gl.useProgram(P5);var sm=gl.getUniformLocation(P5,"m"),sc=gl.getUniformLocation(P5,"ctr"),sR=gl.getUniformLocation(P5,"R"),sA=gl.getUniformLocation(P5,"a"),sp=gl.getAttribLocation(P5,"p");var Rr=ex*0.85+10,gy0=Math.min(0,bb[0][1])-0.02;
  var qd=new Float32Array([cx-Rr,gy0,cz-Rr,cx+Rr,gy0,cz-Rr,cx+Rr,gy0,cz+Rr,cx-Rr,gy0,cz-Rr,cx+Rr,gy0,cz+Rr,cx-Rr,gy0,cz+Rr]);
  if(!S.shBuf)S.shBuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,S.shBuf);gl.bufferData(gl.ARRAY_BUFFER,qd,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(sp);gl.vertexAttribPointer(sp,3,gl.FLOAT,false,0,0);
  gl.uniformMatrix4fv(sm,false,vp);gl.uniform2f(sc,cx,cz);gl.uniform1f(sR,Rr);gl.uniform1f(sA,sa);gl.depthMask(false);gl.drawArrays(gl.TRIANGLES,0,6);gl.depthMask(true);gl.disableVertexAttribArray(sp)}
 gl.disable(gl.BLEND);
 /* axes */
 gl.useProgram(P2);var lm=gl.getUniformLocation(P2,"m"),lc=gl.getUniformLocation(P2,"c"),lp=gl.getAttribLocation(P2,"p");gl.uniformMatrix4fv(lm,false,vp);gl.enableVertexAttribArray(lp);
 gl.bindBuffer(gl.ARRAY_BUFFER,axisBuf);gl.vertexAttribPointer(lp,3,gl.FLOAT,false,0,0);
 gl.uniform4f(lc,0.95,0.3,0.35,1);gl.drawArrays(gl.LINES,0,2);gl.uniform4f(lc,0.3,0.85,0.45,1);gl.drawArrays(gl.LINES,2,2);gl.uniform4f(lc,0.35,0.55,1,1);gl.drawArrays(gl.LINES,4,2);
 gl.disableVertexAttribArray(lp);
 /* bodies: outline (inverted hull) then shaded */
 var e=camBasis().eye,ppm=pxPerMm(),list=(S.scene?S.scene.bodies:[]).filter(function(b){return!S.hidden["b:"+b.id]});S.drawn=0;
 var gy=Math.min(0,bb?bb[0][1]:0);
 gl.useProgram(P4);var om=gl.getUniformLocation(P4,"m"),ow=gl.getUniformLocation(P4,"w"),oc=gl.getUniformLocation(P4,"c"),op=gl.getAttribLocation(P4,"p"),on=gl.getAttribLocation(P4,"n");gl.uniformMatrix4fv(om,false,vp);gl.enableVertexAttribArray(op);gl.enableVertexAttribArray(on);gl.enable(gl.CULL_FACE);gl.cullFace(gl.FRONT);
 list.forEach(function(b){var m=meshOf(b);if(!m.n)return;var bf=meshBufs(m),sel=S.sel.body===b.id,hov=S.hover&&S.hover.body===b.id;
  gl.uniform1f(ow,(sel?2.8:hov?2.2:1.1)/ppm);if(sel)gl.uniform4f(oc,0.13,0.83,0.93,1);else if(hov)gl.uniform4f(oc,0.5,0.9,1,1);else gl.uniform4f(oc,0.02,0.04,0.09,1);
  gl.bindBuffer(gl.ARRAY_BUFFER,bf.p);gl.vertexAttribPointer(op,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,bf.n);gl.vertexAttribPointer(on,3,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLES,0,m.n)});
 gl.disable(gl.CULL_FACE);gl.disableVertexAttribArray(op);gl.disableVertexAttribArray(on);
 gl.useProgram(P1);var um=gl.getUniformLocation(P1,"m"),ue=gl.getUniformLocation(P1,"eye"),uc=gl.getUniformLocation(P1,"col"),ut=gl.getUniformLocation(P1,"tint"),um2=gl.getUniformLocation(P1,"metal"),ug=gl.getUniformLocation(P1,"gy");
 var ap=gl.getAttribLocation(P1,"p"),an=gl.getAttribLocation(P1,"n");gl.uniformMatrix4fv(um,false,vp);gl.uniform3f(ue,e[0],e[1],e[2]);gl.uniform1f(ug,gy);
 gl.enableVertexAttribArray(ap);gl.enableVertexAttribArray(an);
 list.forEach(function(b){var m=meshOf(b);if(!m.n)return;var bf=meshBufs(m),meta=bodyMeta(b.id),c=hex(meta.color),sel=S.sel.body===b.id,hov=S.hover&&S.hover.body===b.id;
  gl.uniform3f(uc,c[0],c[1],c[2]);gl.uniform1f(um2,METAL[meta.mat]||0);var t=sel?0.1:hov?0.05:0;gl.uniform3f(ut,t*0.4,t*0.9,t);
  gl.bindBuffer(gl.ARRAY_BUFFER,bf.p);gl.vertexAttribPointer(ap,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,bf.n);gl.vertexAttribPointer(an,3,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLES,0,m.n);S.drawn+=m.n/3});
 gl.disableVertexAttribArray(ap);gl.disableVertexAttribArray(an)}
function resize(){if(!root||!glc)return;var r=$(".ws-view").getBoundingClientRect();DPR=Math.min(2,window.devicePixelRatio||1);W=Math.max(100,Math.round(r.width));H=Math.max(100,Math.round(r.height));
 [glc,ov].forEach(function(c){c.width=Math.round(W*DPR);c.height=Math.round(H*DPR);c.style.width=W+"px";c.style.height=H+"px"});S.dirty=true;if(gl&&P1){try{S.vp=viewProj();drawGL();if(window.WSUI&&window.WSUI.overlay)window.WSUI.overlay();S.dirty=false}catch(e){}}}
var raf=0;
function loop(now){raf=requestAnimationFrame(loop);if(!root||!root.isConnected)return;stepAnim(now);
 if(S.needPanels){S.needPanels=false;if(window.WSUI)window.WSUI.panels()}
 if(!S.dirty)return;S.dirty=false;S.vp=viewProj();try{drawGL()}catch(e){status("Render error: "+e.message)}if(S.needInfo){S.needInfo=false;if(window.WSUI&&window.WSUI.info)window.WSUI.info()}if(window.WSUI&&window.WSUI.overlay)window.WSUI.overlay()}
window.WSI={S:S,cam:cam,C:C,$:$,$$:$$,esc:esc,fmt:fmt,pushUndo:pushUndo,undo:undo,redo:redo,setDoc:setDoc,newDoc:newDoc,status:status,nid:nid,rebuild:rebuild,project:project,rayAt:rayAt,rayPlane:rayPlane,pxPerMm:pxPerMm,animateTo:animateTo,setView:setView,fitView:fitView,sceneBB:sceneBB,meshOf:meshOf,bodyMeta:bodyMeta,BODY_COLORS:BODY_COLORS,MATERIALS:MATERIALS,camBasis:camBasis,persist:persist,
 R:function(){return root},dims:function(){return{W:W,H:H,DPR:DPR}},ctx:function(){return ctx},setRoot:function(r){root=r;glc=$(".ws-gl");ov=$(".ws-ov");ctx=ov.getContext("2d")},initGL:initGL,resize:resize,loop:loop,stopLoop:function(){cancelAnimationFrame(raf)},sceneForDoc:sceneForDoc};


})();

;/* Auto 3D Workshop: part 2 (overlay drawing, mouse/touch input, picking, sketch tools) */
(function(){
var I=window.WSI,S=I.S,cam=I.cam,C=I.C,U=window.WSUI=window.WSUI||{};
var SKT={line:1,rect:1,circle:1};
function proj(p){return I.project(p)}
function fr(){if(!S.sk||!S.scene)return null;var s=S.scene.sketches.filter(function(x){return x.id===S.sk.id})[0];return s?s.frame:null}
function activeSketch(){if(!S.sk||!S.scene)return null;return S.scene.sketches.filter(function(x){return x.id===S.sk.id})[0]||null}
function skFeat(){if(!S.sk)return null;return S.doc.features.filter(function(f){return f.id===S.sk.id})[0]||null}
/* ---- entity geometry ---- */
function entPts(e,f){var pts=[],n,i;
 if(e.t==="rect"){var x0=e.x,y0=e.y,x1=e.x+e.w,y1=e.y+e.h;pts=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];return{p:pts.map(function(q){return C.toWorld(f,q[0],q[1],0)}),closed:true}}
 if(e.t==="circ"){n=64;var r=Math.abs(e.d)/2;for(i=0;i<n;i++){var a=i/n*Math.PI*2;pts.push(C.toWorld(f,e.cx+r*Math.cos(a),e.cy+r*Math.sin(a),0))}return{p:pts,closed:true}}
 return{p:e.pts.map(function(q){return C.toWorld(f,q[0],q[1],0)}),closed:!!e.closed}}
function pathPts(c,P,closed){var started=false,i;for(i=0;i<P.length;i++){var q=proj(P[i]);if(!q){started=false;continue}if(!started){c.moveTo(q[0],q[1]);started=true}else c.lineTo(q[0],q[1])}if(closed&&P.length&&started){var q0=proj(P[0]);if(q0)c.closePath()}}
function tag(c,x,y,t,col){c.font="11px GeistMono,monospace";var w=c.measureText(t).width+8;c.fillStyle="rgba(5,9,20,.82)";c.fillRect(x-w/2,y-9,w,17);c.strokeStyle=col||"rgba(103,232,249,.5)";c.lineWidth=1;c.strokeRect(x-w/2+.5,y-9+.5,w-1,16);c.fillStyle=col||"#cfefff";c.textAlign="center";c.textBaseline="middle";c.fillText(t,x,y)}
function sceneExt(){var bb=I.sceneBB();return bb?Math.max(bb[1][0]-bb[0][0],bb[1][1]-bb[0][1],bb[1][2]-bb[0][2],40):100}
function planeSize(){return Math.max(40,sceneExt()*0.6)}
function planeFrames(){return[C.frame("XZ",0),C.frame("XY",0),C.frame("YZ",0)]}
/* ---- picking ---- */
function pickBody(sx,sy){if(!S.scene)return null;var ray=I.rayAt(sx,sy),best=null;
 S.scene.bodies.forEach(function(b){if(S.hidden["b:"+b.id])return;var m=I.meshOf(b);if(!m.n)return;var h=C.rayMesh(ray.o,ray.d,m);if(h&&(!best||h.t<best.t)){best=h;best.body=b.id;best.bobj=b}});return best}
function pickPlane(sx,sy){var ray=I.rayAt(sx,sy),s=planeSize(),best=null;
 planeFrames().forEach(function(f,i){var h=I.rayPlane(ray,f);if(h&&Math.abs(h.u)<=s&&Math.abs(h.v)<=s&&(!best||h.t<best.t)){best={t:h.t,plane:["XZ","XY","YZ"][i],p:h.p}}});return best}
function pickProfile(sx,sy){if(!S.scene)return null;var ray=I.rayAt(sx,sy),best=null;
 S.scene.sketches.forEach(function(sk){if(S.hidden["s:"+sk.id])return;var h=I.rayPlane(ray,sk.frame);if(!h)return;var eid=C.pickRegion(sk.evEnts,h.u,h.v);if(eid!=null&&(!best||h.t<best.t))best={t:h.t,sk:sk.id,eid:eid}});return best}
function pickEntity(sx,sy){var a=activeSketch();if(!a)return null;var f=a.frame,ray=I.rayAt(sx,sy),h=I.rayPlane(ray,f);if(!h)return null;var ppm=I.pxPerMm(f.O),tol=7/ppm,best=null;
 a.evEnts.forEach(function(e){var d;if(e.t==="poly"){d=1e9;var P=e.pts,n=P.length;for(var i=0;i<(e.closed?n:n-1);i++){var A=P[i],B=P[(i+1)%n];var ex=B[0]-A[0],ey=B[1]-A[1],wx=h.u-A[0],wy=h.v-A[1],t=Math.max(0,Math.min(1,(wx*ex+wy*ey)/(ex*ex+ey*ey||1)));var dx=wx-ex*t,dy=wy-ey*t;d=Math.min(d,Math.sqrt(dx*dx+dy*dy))}}
  else if(e.t==="circ"){d=Math.abs(Math.sqrt(Math.pow(h.u-e.cx,2)+Math.pow(h.v-e.cy,2))-Math.abs(e.d)/2)}
  else{var cx=e.x+e.w/2,cy=e.y+e.h/2,hx=Math.abs(e.w)/2,hy=Math.abs(e.h)/2;var qx=Math.abs(h.u-cx)-hx,qy=Math.abs(h.v-cy)-hy;d=Math.abs(Math.sqrt(Math.pow(Math.max(qx,0),2)+Math.pow(Math.max(qy,0),2))+Math.min(Math.max(qx,qy),0))}
  if(d<tol&&(!best||d<best.d))best={id:e.id,d:d}});return best}
/* ---- sketch snapping ---- */
function gridStep(f){var ppm=I.pxPerMm(f.O),c=[0.1,0.25,0.5,1,2,5,10,20,50,100,200,500,1000];for(var i=0;i<c.length;i++)if(c[i]*ppm>=16)return c[i];return 1000}
function snapPts(a){var P=[[0,0]];a.evEnts.forEach(function(e){if(e.t==="rect"){P.push([e.x,e.y],[e.x+e.w,e.y],[e.x+e.w,e.y+e.h],[e.x,e.y+e.h],[e.x+e.w/2,e.y+e.h/2])}else if(e.t==="circ"){P.push([e.cx,e.cy],[e.cx+Math.abs(e.d)/2,e.cy],[e.cx-Math.abs(e.d)/2,e.cy],[e.cx,e.cy+Math.abs(e.d)/2],[e.cx,e.cy-Math.abs(e.d)/2])}else e.pts.forEach(function(q){P.push(q)})});return P}
function skPoint(sx,sy){var a=activeSketch();if(!a)return null;var f=a.frame,h=I.rayPlane(I.rayAt(sx,sy),f);if(!h)return null;var u=h.u,v=h.v,ppm=I.pxPerMm(f.O),snapped=null;
 var P=snapPts(a),best=1e9;P.forEach(function(q){var d=Math.sqrt(Math.pow(q[0]-u,2)+Math.pow(q[1]-v,2))*ppm;if(d<9&&d<best){best=d;snapped=q}});
 if(snapped)return{u:snapped[0],v:snapped[1],pt:true};
 if(S.snap){var st=gridStep(f);u=Math.round(u/st)*st;v=Math.round(v/st)*st}else{u=Math.round(u*100)/100;v=Math.round(v*100)/100}
 return{u:u,v:v,pt:false}}
/* ---- sketch editing ---- */
function addEnt(ent){var f=skFeat();if(!f)return;I.pushUndo();ent.id=I.nid("e");f.ents=f.ents||[];f.ents.push(ent);S.sel.ent=ent.id;I.rebuild()}
U.addEnt=addEnt;
function cancelDraft(){S.draft=null;S.dirty=true}
function skClick(sx,sy,ev){
 var pt=skPoint(sx,sy);if(!pt)return;var t=S.skTool;
 if(t==="rect"){if(!S.draft){S.draft={t:"rect",a:[pt.u,pt.v]};I.status("Rectangle: click the opposite corner")}else{var a=S.draft.a,w=pt.u-a[0],h=pt.v-a[1];S.draft=null;if(Math.abs(w)<1e-6||Math.abs(h)<1e-6){I.status("Rectangle needs width and height");return}addEnt({t:"rect",x:Math.min(a[0],pt.u),y:Math.min(a[1],pt.v),w:Math.abs(w),h:Math.abs(h)});I.status("Rectangle created. Press D to edit its dimensions.")}}
 else if(t==="circle"){if(!S.draft){S.draft={t:"circ",c:[pt.u,pt.v]};I.status("Circle: click to set the radius")}else{var c=S.draft.c,r=Math.sqrt(Math.pow(pt.u-c[0],2)+Math.pow(pt.v-c[1],2));S.draft=null;if(r<1e-6)return;addEnt({t:"circ",cx:c[0],cy:c[1],d:Math.round(r*2*1000)/1000});I.status("Circle created. Press D to edit its diameter.")}}
 else if(t==="line"){var d=S.draft;if(!d){S.draft={t:"line",pts:[[pt.u,pt.v]]};I.status("Line: click next point. Click the start point to close, double-click or Enter to finish.");return}
  var L=d.pts[d.pts.length-1];if(Math.abs(L[0]-pt.u)<1e-9&&Math.abs(L[1]-pt.v)<1e-9)return;
  var F=d.pts[0];if(d.pts.length>=3&&Math.abs(F[0]-pt.u)<1e-9&&Math.abs(F[1]-pt.v)<1e-9){S.draft=null;addEnt({t:"poly",pts:d.pts,closed:true});I.status("Closed profile created");return}
  d.pts.push([pt.u,pt.v]);S.dirty=true}
}
function finishLine(){var d=S.draft;if(d&&d.t==="line"){if(d.pts.length>=2){S.draft=null;addEnt({t:"poly",pts:d.pts,closed:false})}else S.draft=null;S.dirty=true}}
U.finishLine=finishLine;U.cancelDraft=cancelDraft;
function skSelect(sx,sy){var h=pickEntity(sx,sy);S.sel.ent=h?h.id:null;S.dirty=true;if(h)I.status("Entity selected. D = edit dimensions, Delete = remove.");U.panels&&0}
/* ---- click dispatcher ---- */
function viewCubeHit(x,y){var vc=S.cube;if(!vc)return null;for(var i=0;i<vc.faces.length;i++){var F=vc.faces[i];if(inPoly(F.poly,x,y))return F.view}return null}
function inPoly(P,x,y){var c=false;for(var i=0,j=P.length-1;i<P.length;j=i,i++){if(((P[i][1]>y)!==(P[j][1]>y))&&(x<(P[j][0]-P[i][0])*(y-P[i][1])/(P[j][1]-P[i][1])+P[i][0]))c=!c}return c}
function click(sx,sy,ev){
 var v=viewCubeHit(sx,sy);if(v){I.setView(v);return}
 if(S.pick&&S.pick.on(sx,sy,ev))return;
 if(S.sk){if(SKT[S.skTool])return skClick(sx,sy,ev);if(S.skTool==="dim"){var h=pickEntity(sx,sy);if(h){S.sel.ent=h.id;U.editEntity&&U.editEntity()}return}return skSelect(sx,sy)}
 var b=pickBody(sx,sy);S.sel.body=b?b.body:null;S.sel.feat=null;S.needPanels=true;S.dirty=true}
function dbl(sx,sy){if(S.sk&&S.skTool==="line"){var d=S.draft;if(d&&d.pts.length>1){var a=d.pts[d.pts.length-1],b=d.pts[d.pts.length-2];if(a===b)d.pts.pop()}finishLine();return}
 if(S.sk&&!S.skTool){var h=pickEntity(sx,sy);if(h){S.sel.ent=h.id;U.editEntity&&U.editEntity()}}}
/* ---- hover ---- */
var lastHover=0;
function hover(sx,sy){S.mouse=[sx,sy];var now=performance.now();if(now-lastHover<28)return;lastHover=now;var k=S.pick?S.pick.kind:null,h=null;
 if(S.sk&&SKT[S.skTool]){var p=skPoint(sx,sy);S.cur=p;S.dirty=true;return}
 if(S.sk){S.dirty=true;return}
 var tri=0;if(S.scene)S.scene.bodies.forEach(function(b){var m=S.meshes[b.uid+"@"+S.h.toFixed(3)];if(m)tri+=m.n/3});
 if(k==="plane"){var pl=pickPlane(sx,sy),fb=pickBody(sx,sy);if(fb){h={face:fb}}else if(pl)h={plane:pl.plane}}
 else if(k==="profile"){var pr=pickProfile(sx,sy);if(pr)h={profile:pr}}
 else if(k==="face"||k==="point"||k==="body"||k==="measure"){if(tri<250000){var bb=pickBody(sx,sy);if(bb)h={face:bb,body:bb.body}}}
 else if(!k&&tri<250000){var b2=pickBody(sx,sy);if(b2)h={body:b2.body}}
 var old=JSON.stringify(S.hover&&S.hover.profile||S.hover&&S.hover.plane||S.hover&&S.hover.body),nw=JSON.stringify(h&&h.profile||h&&h.plane||h&&h.body);
 S.hover=h;if(k==="face"||k==="point"||k==="measure"||k==="plane"||old!==nw)S.dirty=true}
U.pickBody=pickBody;U.pickPlane=pickPlane;U.pickProfile=pickProfile;U.activeSketch=activeSketch;U.skFeat=skFeat;U.frameOfActive=fr;U.sceneExt=sceneExt;U.planeSize=planeSize;U.entPts=entPts;
/* ---- drawing ---- */
function drawOverlay(){
 var c=I.ctx(),d=I.dims();if(!c||!S.vp)return;c.setTransform(d.DPR,0,0,d.DPR,0,0);c.clearRect(0,0,d.W,d.H);c.lineJoin="round";c.lineCap="round";
 var k=S.pick?S.pick.kind:null;
 if(k==="plane")drawPlanes(c);
 else if(S.showPlanes&&(S.showPlanes.XY||S.showPlanes.XZ||S.showPlanes.YZ))drawPlanes(c,true);
 if(S.sk)drawGrid(c);
 drawSketches(c);
 drawProfiles(c);
 drawFaceHover(c);
 drawMarkers(c);
 if(S.sk)drawDraft(c);
 drawAxisLabels(c);
 drawCube(c,d.W);
 drawTriad(c,d.H);
 if(S.measure)drawMeasure(c)}
function drawPlanes(c,only){var s=planeSize(),names={XZ:"Top",XY:"Front",YZ:"Right"},cols={XZ:"110,231,183",XY:"103,232,249",YZ:"244,114,182"};
 ["XZ","XY","YZ"].forEach(function(n){if(only&&!S.showPlanes[n])return;var f=C.frame(n,0),hov=S.hover&&S.hover.plane===n;
  var q=[[-s,-s],[s,-s],[s,s],[-s,s]].map(function(a){return proj(C.toWorld(f,a[0],a[1],0))});if(q.some(function(x){return!x}))return;
  c.beginPath();q.forEach(function(p,i){i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])});c.closePath();c.fillStyle="rgba("+cols[n]+","+(hov?0.38:0.14)+")";c.fill();c.strokeStyle="rgba("+cols[n]+","+(hov?1:0.7)+")";c.lineWidth=hov?2:1;c.stroke();
  var lp=proj(C.toWorld(f,-s*0.8,s*0.9,0));if(lp){c.fillStyle="rgba("+cols[n]+",1)";c.font="600 11px Geist,sans-serif";c.textAlign="left";c.fillText(names[n],lp[0],lp[1])}})}
function drawGrid(c){var f=fr();if(!f)return;var st=gridStep(f),l=C.toLocal(f,cam.tx,cam.ty,cam.tz),ppm=I.pxPerMm(f.O),dm=I.dims();
 var half=Math.max(dm.W,dm.H)/ppm*0.9;var n=Math.ceil(half/st);while(n>70){st*=5;n=Math.ceil(half/st)}
 var u0=Math.round(l[0]/st)*st,v0=Math.round(l[1]/st)*st,i;
 c.lineWidth=1;
 for(i=-n;i<=n;i++){var u=u0+i*st,major=Math.abs(Math.round(u/st))%5===0;c.strokeStyle=major?"rgba(120,160,210,.30)":"rgba(120,160,210,.13)";c.beginPath();pathPts(c,[C.toWorld(f,u,v0-n*st,0),C.toWorld(f,u,v0+n*st,0)],false);c.stroke()}
 for(i=-n;i<=n;i++){var v=v0+i*st,major2=Math.abs(Math.round(v/st))%5===0;c.strokeStyle=major2?"rgba(120,160,210,.30)":"rgba(120,160,210,.13)";c.beginPath();pathPts(c,[C.toWorld(f,u0-n*st,v,0),C.toWorld(f,u0+n*st,v,0)],false);c.stroke()}
 c.lineWidth=1.5;c.strokeStyle="rgba(251,113,133,.75)";c.beginPath();pathPts(c,[C.toWorld(f,u0-n*st,0,0),C.toWorld(f,u0+n*st,0,0)],false);c.stroke();
 c.strokeStyle="rgba(52,211,153,.75)";c.beginPath();pathPts(c,[C.toWorld(f,0,v0-n*st,0),C.toWorld(f,0,v0+n*st,0)],false);c.stroke();
 var o=proj(f.O);if(o){c.fillStyle="#fff";c.beginPath();c.arc(o[0],o[1],3,0,7);c.fill()}
 c.font="10px GeistMono,monospace";c.fillStyle="rgba(180,205,240,.7)";c.textAlign="left";var gl=proj(C.toWorld(f,u0-n*st,v0-n*st,0));
 var d=I.dims();c.fillText("grid "+I.fmt(st)+" mm",12,d.H-14)}
function drawSketches(c){if(!S.scene)return;S.scene.sketches.forEach(function(sk){if(S.hidden["s:"+sk.id])return;var active=S.sk&&S.sk.id===sk.id;
 sk.evEnts.forEach(function(e){var P=entPts(e,sk.frame);var sel=active&&S.sel.ent===e.id;c.beginPath();pathPts(c,P.p,P.closed);
  c.strokeStyle=sel?"#ffd166":active?(e.prof?"#7dd3fc":"#a5b4fc"):"rgba(251,191,36,.75)";c.lineWidth=sel?3:active?2.2:1.4;c.stroke();
  if(active&&e.t==="poly"){c.fillStyle="#fff";e.pts.forEach(function(q){var w=proj(C.toWorld(sk.frame,q[0],q[1],0));if(w){c.fillRect(w[0]-2.5,w[1]-2.5,5,5)}})}
  if(active){drawDims(c,e,sk.frame)}})})}
function drawDims(c,e,f){var col="#fcd34d";
 if(e.t==="rect"){var a=proj(C.toWorld(f,e.x+e.w/2,e.y+e.h,0)),b=proj(C.toWorld(f,e.x+e.w,e.y+e.h/2,0));if(a)tag(c,a[0],a[1]-12,I.fmt(Math.abs(e.w)),col);if(b)tag(c,b[0]+22,b[1],I.fmt(Math.abs(e.h)),col)}
 else if(e.t==="circ"){var q=proj(C.toWorld(f,e.cx+Math.abs(e.d)/2,e.cy,0));if(q)tag(c,q[0]+26,q[1],"⌀"+I.fmt(Math.abs(e.d)),col)}}
function regionPath(c,sk,eid){var r=C.regionOf(sk.evEnts,eid);if(!r)return false;var P=entPts(r.outer,sk.frame);pathPts(c,P.p,true);r.holes.forEach(function(h){pathPts(c,entPts(h,sk.frame).p,true)});return true}
function drawProfiles(c){if(!S.scene)return;var inPick=S.pick&&S.pick.kind==="profile";
 if(S.sk||inPick){S.scene.sketches.forEach(function(sk){if(S.hidden["s:"+sk.id])return;if(!inPick&&!(S.sk&&S.sk.id===sk.id))return;sk.evEnts.forEach(function(e){if(!e.prof)return;c.beginPath();if(regionPath(c,sk,e.id)){c.fillStyle=inPick?"rgba(90,170,255,.16)":"rgba(90,170,255,.10)";c.fill("evenodd")}})})}
 if(S.D&&S.D.feat&&S.D.feat.p&&S.D.feat.p.profiles){S.D.feat.p.profiles.forEach(function(pr){var sk=S.scene.sketches.filter(function(s){return s.id===pr.sk})[0];if(!sk)return;c.beginPath();if(regionPath(c,sk,pr.eid)){c.fillStyle="rgba(255,170,60,.38)";c.fill("evenodd");c.strokeStyle="#ffb347";c.lineWidth=2;c.stroke()}})}
 if(S.hover&&S.hover.profile){var h=S.hover.profile,sk2=S.scene.sketches.filter(function(s){return s.id===h.sk})[0];if(sk2){c.beginPath();if(regionPath(c,sk2,h.eid)){c.fillStyle="rgba(255,220,100,.34)";c.fill("evenodd")}}}}
function drawFaceHover(c){var h=S.hover;if(!h||!h.face||!(S.pick&&(S.pick.kind==="face"||S.pick.kind==="point"||S.pick.kind==="plane"||S.pick.kind==="measure")))return;var f=h.face,p=proj(f.p);if(!p)return;
 var ax=C.snapAxis(f.n),i=1.5*I.pxPerMm(f.p)*Math.max(2,Math.min(8,sceneExt()/30));
 c.strokeStyle="#ffd166";c.fillStyle="rgba(255,209,102,.25)";c.lineWidth=2;c.beginPath();c.arc(p[0],p[1],8,0,7);c.fill();c.stroke();
 var q=proj([f.p[0]+f.n[0]*sceneExt()*0.1,f.p[1]+f.n[1]*sceneExt()*0.1,f.p[2]+f.n[2]*sceneExt()*0.1]);if(q){c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.stroke()}
 tag(c,p[0]+34,p[1]-16,"face "+ax+"  ("+I.fmt(f.p[0],1)+", "+I.fmt(f.p[1],1)+", "+I.fmt(f.p[2],1)+")","#ffd166")}
function drawMarkers(c){var D=S.D;if(D&&D.feat&&D.feat.type==="hole"&&D.feat.p.ax){try{var env=S.scene.env,p=D.feat.p;var q=proj([C.ev(p.x,env),C.ev(p.y,env),C.ev(p.z,env)]);if(q){c.strokeStyle="#ffd166";c.lineWidth=2;c.beginPath();c.arc(q[0],q[1],6,0,7);c.stroke();c.beginPath();c.moveTo(q[0]-10,q[1]);c.lineTo(q[0]+10,q[1]);c.moveTo(q[0],q[1]-10);c.lineTo(q[0],q[1]+10);c.stroke()}}catch(e){}}}
function drawDraft(c){var f=fr(),d=S.draft,p=S.cur;if(!f||!p)return;
 c.strokeStyle="#ffd166";c.lineWidth=1.8;c.setLineDash([6,4]);
 if(S.skTool&&p){var q=proj(C.toWorld(f,p.u,p.v,0));if(q){c.setLineDash([]);c.strokeStyle=p.pt?"#34d399":"#ffd166";c.strokeRect(q[0]-4,q[1]-4,8,8)}}
 c.strokeStyle="#ffd166";c.setLineDash([6,4]);
 if(d&&d.t==="rect"){var a=d.a;var P=[[a[0],a[1]],[p.u,a[1]],[p.u,p.v],[a[0],p.v]].map(function(z){return C.toWorld(f,z[0],z[1],0)});c.beginPath();pathPts(c,P,true);c.stroke();
  var m=proj(C.toWorld(f,(a[0]+p.u)/2,Math.max(a[1],p.v),0));if(m)tag(c,m[0],m[1]-12,I.fmt(Math.abs(p.u-a[0]))+" × "+I.fmt(Math.abs(p.v-a[1])))}
 else if(d&&d.t==="circ"){var r=Math.sqrt(Math.pow(p.u-d.c[0],2)+Math.pow(p.v-d.c[1],2)),P2=[];for(var i=0;i<64;i++){var an=i/64*Math.PI*2;P2.push(C.toWorld(f,d.c[0]+r*Math.cos(an),d.c[1]+r*Math.sin(an),0))}c.beginPath();pathPts(c,P2,true);c.stroke();
  var m2=proj(C.toWorld(f,p.u,p.v,0));if(m2)tag(c,m2[0]+30,m2[1]-14,"⌀"+I.fmt(2*r))}
 else if(d&&d.t==="line"){var P3=d.pts.concat([[p.u,p.v]]).map(function(z){return C.toWorld(f,z[0],z[1],0)});c.beginPath();pathPts(c,P3,false);c.stroke();var L=d.pts[d.pts.length-1];var len=Math.sqrt(Math.pow(p.u-L[0],2)+Math.pow(p.v-L[1],2)),ang=Math.atan2(p.v-L[1],p.u-L[0])*180/Math.PI;var m3=proj(C.toWorld(f,p.u,p.v,0));if(m3)tag(c,m3[0]+40,m3[1]-14,I.fmt(len)+"  "+I.fmt(ang,1)+"°");
  c.setLineDash([]);d.pts.forEach(function(z){var w=proj(C.toWorld(f,z[0],z[1],0));if(w){c.fillStyle="#ffd166";c.fillRect(w[0]-3,w[1]-3,6,6)}})}
 c.setLineDash([])}
function drawAxisLabels(c){var L=sceneExt()*0.55,labs=[["X",[L,0,0],"#fb7185"],["Y",[0,L,0],"#34d399"],["Z",[0,0,L],"#60a5fa"]];c.font="700 11px Geist,sans-serif";c.textAlign="center";c.textBaseline="middle";labs.forEach(function(a){var q=proj(a[1]);if(q){c.fillStyle=a[2];c.fillText(a[0],q[0],q[1])}})}
var CUBE_F=[{n:[0,0,1],r:[1,0,0],u:[0,1,0],t:"FRONT",v:"front"},{n:[0,0,-1],r:[-1,0,0],u:[0,1,0],t:"BACK",v:"back"},{n:[1,0,0],r:[0,0,-1],u:[0,1,0],t:"RIGHT",v:"right"},{n:[-1,0,0],r:[0,0,1],u:[0,1,0],t:"LEFT",v:"left"},{n:[0,1,0],r:[1,0,0],u:[0,0,-1],t:"TOP",v:"top"},{n:[0,-1,0],r:[1,0,0],u:[0,0,1],t:"BOTTOM",v:"bottom"}];
function drawCube(c,W){var b=I.camBasis(),cx=W-66,cy=66,sz=26,faces=[];
 function P(v){var x=v[0]*b.rt[0]+v[1]*b.rt[1]+v[2]*b.rt[2],y=v[0]*b.up[0]+v[1]*b.up[1]+v[2]*b.up[2];return[cx+x*sz,cy-y*sz]}
 CUBE_F.forEach(function(F){var n=F.n,dot=n[0]*b.fw[0]+n[1]*b.fw[1]+n[2]*b.fw[2];if(dot>=-0.02)return;
  var a=n[0]!==0?[0,1,0]:[1,0,0],bb=[n[1]*a[2]-n[2]*a[1],n[2]*a[0]-n[0]*a[2],n[0]*a[1]-n[1]*a[0]];
  var q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(function(s){return P([n[0]+a[0]*s[0]+bb[0]*s[1],n[1]+a[1]*s[0]+bb[1]*s[1],n[2]+a[2]*s[0]+bb[2]*s[1]])});
  faces.push({poly:q,view:F.v,t:F.t,c:P(n),k:-dot,r:F.r,u:F.u})});
 S.cube={faces:faces};
 c.save();c.fillStyle="rgba(8,14,28,.55)";c.beginPath();c.arc(cx,cy,48,0,7);c.fill();
 var hv=S.mouse&&viewCubeHit(S.mouse[0],S.mouse[1]);
 faces.forEach(function(F){c.beginPath();F.poly.forEach(function(p,i){i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])});c.closePath();var on=hv===F.view;c.fillStyle=on?"rgba(103,232,249,.95)":"rgba("+Math.round(150+60*F.k)+","+Math.round(170+55*F.k)+","+Math.round(205+40*F.k)+",.92)";c.fill();c.strokeStyle="#0b1322";c.lineWidth=1.2;c.stroke();
  var rx=F.r[0]*b.rt[0]+F.r[1]*b.rt[1]+F.r[2]*b.rt[2],ry=-(F.r[0]*b.up[0]+F.r[1]*b.up[1]+F.r[2]*b.up[2]),ux=F.u[0]*b.rt[0]+F.u[1]*b.rt[1]+F.u[2]*b.rt[2],uy=-(F.u[0]*b.up[0]+F.u[1]*b.up[1]+F.u[2]*b.up[2]);c.save();c.transform(rx,ry,-ux,-uy,F.c[0],F.c[1]);c.fillStyle="#0b1322";c.font="700 10px Geist,sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillText(F.t,0,0);c.restore()});
 c.restore()}
function drawMeasure(c){var m=S.measure;if(!m||!m.a)return;var a=proj(m.a);if(!a)return;c.fillStyle="#34d399";c.beginPath();c.arc(a[0],a[1],4,0,7);c.fill();
 if(m.b){var b=proj(m.b);if(!b)return;c.strokeStyle="#34d399";c.lineWidth=2;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.beginPath();c.arc(b[0],b[1],4,0,7);c.fill();
  var dx=m.b[0]-m.a[0],dy=m.b[1]-m.a[1],dz=m.b[2]-m.a[2],L=Math.sqrt(dx*dx+dy*dy+dz*dz);tag(c,(a[0]+b[0])/2,(a[1]+b[1])/2-14,I.fmt(L)+" mm   Δ "+I.fmt(dx,1)+", "+I.fmt(dy,1)+", "+I.fmt(dz,1),"#34d399")}}
function drawTriad(c,H){var b=I.camBasis(),cx=52,cy=H-62,L=30,ax=[["X",[1,0,0],"#fb7185"],["Y",[0,1,0],"#34d399"],["Z",[0,0,1],"#60a5fa"]];
 var P=ax.map(function(a){var v=a[1];return{n:a[0],c:a[2],x:(v[0]*b.rt[0]+v[1]*b.rt[1]+v[2]*b.rt[2])*L,y:-(v[0]*b.up[0]+v[1]*b.up[1]+v[2]*b.up[2])*L,z:v[0]*b.fw[0]+v[1]*b.fw[1]+v[2]*b.fw[2]}}).sort(function(a,b2){return b2.z-a.z});
 c.save();c.fillStyle="rgba(8,14,28,.55)";c.beginPath();c.arc(cx,cy,40,0,7);c.fill();c.lineWidth=2.4;c.font="700 11px Geist,sans-serif";c.textAlign="center";c.textBaseline="middle";
 P.forEach(function(a){c.strokeStyle=a.c;c.globalAlpha=a.z>0?0.55:1;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+a.x,cy+a.y);c.stroke();c.fillStyle=a.c;c.beginPath();c.arc(cx+a.x,cy+a.y,8,0,7);c.fill();c.fillStyle="#07101f";c.fillText(a.n,cx+a.x,cy+a.y+.5)});c.restore()}
U.overlay=drawOverlay;
/* ---- pointer / wheel input ---- */
function rel(e){var r=I.$(".ws-ov").getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
var ptrs={},drag=null,lastTap=0,lastTapPos=[0,0];
function panBy(dx,dy){var b=I.camBasis(),s=2*cam.dist*Math.tan(cam.fov/2)/I.dims().H;cam.tx+=(-b.rt[0]*dx+b.up[0]*dy)*s;cam.ty+=(-b.rt[1]*dx+b.up[1]*dy)*s;cam.tz+=(-b.rt[2]*dx+b.up[2]*dy)*s;S.dirty=true}
function orbitBy(dx,dy){cam.az-=dx*0.0085;cam.el=Math.max(-1.55,Math.min(1.55,cam.el+dy*0.0085));S.dirty=true}
function zoomAt(f,sx,sy){var b=I.camBasis();function pt(){var r=I.rayAt(sx,sy),b2=I.camBasis(),den=r.d[0]*b2.fw[0]+r.d[1]*b2.fw[1]+r.d[2]*b2.fw[2],t=((cam.tx-r.o[0])*b2.fw[0]+(cam.ty-r.o[1])*b2.fw[1]+(cam.tz-r.o[2])*b2.fw[2])/den;return[r.o[0]+r.d[0]*t,r.o[1]+r.d[1]*t,r.o[2]+r.d[2]*t]}
 var p0=pt();cam.dist=Math.max(2,Math.min(20000,cam.dist*f));var p1=pt();cam.tx+=p0[0]-p1[0];cam.ty+=p0[1]-p1[1];cam.tz+=p0[2]-p1[2];S.dirty=true}
U.zoomBy=function(f){zoomAt(f,I.dims().W/2,I.dims().H/2)};U.orbitBy=orbitBy;U.panBy=panBy;
function bind(ov){
 ov.style.touchAction="none";
 ov.addEventListener("contextmenu",function(e){e.preventDefault()});
 ov.addEventListener("pointerdown",function(e){try{ov.setPointerCapture(e.pointerId)}catch(x){}var p=rel(e);ptrs[e.pointerId]=p;var ids=Object.keys(ptrs);
  if(ids.length===2){var a=ptrs[ids[0]],b=ptrs[ids[1]];drag={mode:"pinch",d:Math.hypot(a[0]-b[0],a[1]-b[1]),m:[(a[0]+b[0])/2,(a[1]+b[1])/2]};return}
  var mode="pending";if(e.button===1)mode=e.shiftKey?"orbit":"pan";else if(e.button===2)mode="pan";else if(e.button===0&&e.altKey)mode="orbit";
  drag={mode:mode,x:p[0],y:p[1],sx:p[0],sy:p[1],moved:false,btn:e.button};e.preventDefault();ov.focus&&ov.focus()});
 ov.addEventListener("pointermove",function(e){var p=rel(e);if(ptrs[e.pointerId])ptrs[e.pointerId]=p;
  if(!drag){hover(p[0],p[1]);return}
  if(drag.mode==="pinch"){var ids=Object.keys(ptrs);if(ids.length<2)return;var a=ptrs[ids[0]],b=ptrs[ids[1]],d=Math.hypot(a[0]-b[0],a[1]-b[1]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(drag.d>0)zoomAt(drag.d/d,m[0],m[1]);panBy(m[0]-drag.m[0],m[1]-drag.m[1]);drag.d=d;drag.m=m;return}
  var dx=p[0]-drag.x,dy=p[1]-drag.y;
  if(drag.mode==="pending"){if(Math.hypot(p[0]-drag.sx,p[1]-drag.sy)>5){drag.moved=true;var drawing=S.sk&&SKT[S.skTool];if(!drawing&&!(S.pick&&S.pick.noOrbit)){drag.mode="orbit"}else{hover(p[0],p[1]);return}}else{hover(p[0],p[1]);return}}
  drag.moved=drag.moved||Math.hypot(p[0]-drag.sx,p[1]-drag.sy)>3;
  if(drag.mode==="orbit")orbitBy(dx,dy);else if(drag.mode==="pan")panBy(dx,dy);
  drag.x=p[0];drag.y=p[1]});
 function up(e){var p=rel(e);delete ptrs[e.pointerId];if(!drag)return;var d=drag;if(Object.keys(ptrs).length===0)drag=null;else if(d.mode==="pinch"){drag=null}
  if(d.mode==="pending"&&e.type==="pointerup"){var now=performance.now();if(now-lastTap<340&&Math.hypot(p[0]-lastTapPos[0],p[1]-lastTapPos[1])<8){click(p[0],p[1],e);dbl(p[0],p[1]);lastTap=0}else{click(p[0],p[1],e);lastTap=now;lastTapPos=p}}}
 ov.addEventListener("pointerup",up);ov.addEventListener("pointercancel",up);
 ov.addEventListener("pointerleave",function(){S.mouse=null;if(!drag){S.hover=null;S.dirty=true}});
 ov.addEventListener("wheel",function(e){e.preventDefault();var p=rel(e);var dy=e.deltaMode===1?e.deltaY*16:e.deltaY;zoomAt(Math.exp(Math.max(-300,Math.min(300,dy))*0.0016),p[0],p[1])},{passive:false})}
U.bindInput=bind;U.skClick=skClick;
})();

;/* Auto 3D Workshop: part 3 (tools, feature dialogs, sketch lifecycle, examples) */
(function(){
var I=window.WSI,S=I.S,cam=I.cam,C=I.C,U=window.WSUI=window.WSUI||{},$=I.$,esc=I.esc;
var OPS=[["join","Join"],["cut","Cut"],["new","New Body"],["intersect","Intersect"]];
var AXES=[["+X","+X"],["-X","-X"],["+Y","+Y (up)"],["-Y","-Y"],["+Z","+Z"],["-Z","-Z"]];
var DEF={
 extrude:{t:"EXTRUDE",pick:"profile",f:[{k:"profiles",kind:"profile",l:"Profiles"},{k:"dist",kind:"num",l:"Distance",u:"mm"},{k:"dir",kind:"sel",l:"Direction",o:[["one","One side"],["sym","Symmetric"],["rev","Opposite side"]]},{k:"op",kind:"sel",l:"Operation",o:OPS},{k:"target",kind:"body",l:"Target",all:true,show:function(p){return p.op!=="new"}}]},
 revolve:{t:"REVOLVE",pick:"profile",f:[{k:"profiles",kind:"profile",l:"Profiles"},{k:"axis",kind:"sel",l:"Axis",o:[["V","Sketch vertical axis"],["U","Sketch horizontal axis"]]},{k:"op",kind:"sel",l:"Operation",o:OPS},{k:"target",kind:"body",l:"Target",all:true,show:function(p){return p.op!=="new"}}]},
 box:{t:"BOX",f:[{k:"w",kind:"num",l:"Width (X)",u:"mm"},{k:"h",kind:"num",l:"Height (Y)",u:"mm"},{k:"d",kind:"num",l:"Depth (Z)",u:"mm"},{k:"x",kind:"num",l:"Centre X"},{k:"y",kind:"num",l:"Centre Y"},{k:"z",kind:"num",l:"Centre Z"},{k:"op",kind:"sel",l:"Operation",o:OPS},{k:"target",kind:"body",l:"Target",all:true,show:function(p){return p.op!=="new"}}]},
 cylinder:{t:"CYLINDER",f:[{k:"dia",kind:"num",l:"Diameter",u:"mm"},{k:"h",kind:"num",l:"Height",u:"mm"},{k:"axis",kind:"sel",l:"Axis",o:[["X","X"],["Y","Y (up)"],["Z","Z"]]},{k:"x",kind:"num",l:"Centre X"},{k:"y",kind:"num",l:"Centre Y"},{k:"z",kind:"num",l:"Centre Z"},{k:"op",kind:"sel",l:"Operation",o:OPS},{k:"target",kind:"body",l:"Target",all:true,show:function(p){return p.op!=="new"}}]},
 sphere:{t:"SPHERE",f:[{k:"dia",kind:"num",l:"Diameter",u:"mm"},{k:"x",kind:"num",l:"Centre X"},{k:"y",kind:"num",l:"Centre Y"},{k:"z",kind:"num",l:"Centre Z"},{k:"op",kind:"sel",l:"Operation",o:OPS},{k:"target",kind:"body",l:"Target",all:true,show:function(p){return p.op!=="new"}}]},
 hole:{t:"HOLE",pick:"point",f:[{k:"pt",kind:"info",l:"Placement"},{k:"x",kind:"num",l:"Point X"},{k:"y",kind:"num",l:"Point Y"},{k:"z",kind:"num",l:"Point Z"},{k:"ax",kind:"sel",l:"Face normal",o:AXES},{k:"dia",kind:"num",l:"Diameter",u:"mm"},{k:"thru",kind:"check",l:"Through all"},{k:"depth",kind:"num",l:"Depth",u:"mm",show:function(p){return!p.thru}},{k:"kind",kind:"sel",l:"Type",o:[["simple","Simple"],["cbore","Counterbore"]]},{k:"cbDia",kind:"num",l:"C-bore diameter",show:function(p){return p.kind==="cbore"}},{k:"cbDepth",kind:"num",l:"C-bore depth",show:function(p){return p.kind==="cbore"}}]},
 presspull:{t:"PRESS PULL",pick:"face",f:[{k:"pt",kind:"info",l:"Face"},{k:"dist",kind:"num",l:"Offset distance",u:"mm"}]},
 fillet:{t:"FILLET",pick:"body",f:[{k:"target",kind:"body",l:"Body",all:true},{k:"r",kind:"num",l:"Radius",u:"mm"},{k:"mode",kind:"sel",l:"Edges",o:[["all","All edges"],["convex","Outside (convex) edges"],["concave","Inside (concave) edges"]]}]},
 shell:{t:"SHELL",pick:"face",f:[{k:"target",kind:"body",l:"Body",all:true},{k:"t",kind:"num",l:"Wall thickness",u:"mm"},{k:"open",kind:"sel",l:"Open face",o:[["none","None (hollow)"]].concat(AXES)}]},
 move:{t:"MOVE / COPY",pick:"body",f:[{k:"target",kind:"body",l:"Body",real:true},{k:"dx",kind:"num",l:"X distance",u:"mm"},{k:"dy",kind:"num",l:"Y distance",u:"mm"},{k:"dz",kind:"num",l:"Z distance",u:"mm"},{k:"rax",kind:"sel",l:"Rotate about",o:[["X","X axis"],["Y","Y axis"],["Z","Z axis"]]},{k:"ang",kind:"num",l:"Angle",u:"deg"},{k:"copy",kind:"check",l:"Create copy"}]},
 mirror:{t:"MIRROR",pick:"body",f:[{k:"target",kind:"body",l:"Body",real:true},{k:"plane",kind:"sel",l:"Mirror plane",o:[["YZ","Right (YZ)"],["XZ","Top (XZ)"],["XY","Front (XY)"]]},{k:"newBody",kind:"check",l:"Create separate body"}]},
 pattern:{t:"PATTERN",pick:"body",f:[{k:"target",kind:"body",l:"Body",real:true},{k:"kind",kind:"sel",l:"Type",o:[["rect","Rectangular"],["circ","Circular"]]},{k:"axis",kind:"sel",l:"Axis",o:[["X","X"],["Y","Y"],["Z","Z"]]},{k:"n",kind:"num",l:"Quantity"},{k:"spacing",kind:"num",l:"Spacing",u:"mm",show:function(p){return p.kind!=="circ"}},{k:"angle",kind:"num",l:"Total angle",u:"deg",show:function(p){return p.kind==="circ"}}]},
 combine:{t:"COMBINE",pick:"body",f:[{k:"target",kind:"body",l:"Target body",real:true},{k:"tool",kind:"body",l:"Tool body",real:true},{k:"op",kind:"sel",l:"Operation",o:[["join","Join"],["cut","Cut"],["intersect","Intersect"]]}]}
};
var NAMES={sketch:"Sketch",extrude:"Extrude",revolve:"Revolve",box:"Box",cylinder:"Cylinder",sphere:"Sphere",hole:"Hole",presspull:"Press Pull",fillet:"Fillet",shell:"Shell",move:"Move",mirror:"Mirror",pattern:"Pattern",combine:"Combine",remove:"Remove"};
U.NAMES=NAMES;
function bodies(){return S.scene?S.scene.bodies:[]}
function lastSketchProfiles(){var ft=S.doc.features,i=S.doc.act-1;if(i<0||!ft[i]||ft[i].type!=="sketch")return[];var sk=S.scene.sketches.filter(function(s){return s.id===ft[i].id})[0];if(!sk)return[];
 var res=[];sk.evEnts.forEach(function(e){if(!e.prof)return;var inside=sk.evEnts.some(function(o){return o!==e&&o.prof&&o.area>e.area&&o.f(e.rep[0],e.rep[1])<0});if(!inside)res.push({sk:sk.id,eid:e.id})});return res}
function pickedBody(){var b=S.sel.body;if(b&&bodies().some(function(x){return x.id===b}))return b;var l=bodies();return l.length?l[l.length-1].id:null}
function initP(type){var nb=bodies().length,op=nb?"join":"new",pb=pickedBody();
 switch(type){
 case"extrude":return{profiles:lastSketchProfiles(),dist:"20",dir:"one",op:op,target:"auto"};
 case"revolve":return{profiles:lastSketchProfiles(),axis:"V",op:op,target:"auto"};
 case"box":return{w:"40",h:"20",d:"30",x:"0",y:"10",z:"0",op:op,target:"auto"};
 case"cylinder":return{dia:"20",h:"30",axis:"Y",x:"0",y:"15",z:"0",op:op,target:"auto"};
 case"sphere":return{dia:"30",x:"0",y:"15",z:"0",op:op,target:"auto"};
 case"hole":return{x:"0",y:"0",z:"0",ax:"+Y",dia:"8",depth:"10",thru:false,kind:"simple",cbDia:"14",cbDepth:"3",target:pb||"auto",placed:false};
 case"presspull":return{x:0,y:0,z:0,ax:"+Y",dist:"5",target:pb,placed:false};
 case"fillet":return{target:pb||"auto",r:"3",mode:"all"};
 case"shell":return{target:pb||"auto",t:"2",open:"none"};
 case"move":return{target:pb,dx:"20",dy:"0",dz:"0",rax:"Y",ang:"0",copy:false};
 case"mirror":return{target:pb,plane:"YZ",newBody:false};
 case"pattern":return{target:pb,kind:"rect",axis:"X",n:"3",spacing:"30",angle:"360"};
 case"combine":var l=bodies();return{target:l[0]?l[0].id:null,tool:l[1]?l[1].id:null,op:"join"}}
 return{}}
/* ---------- dialog ---------- */
var rt=null;
function closeDialog(){var d=$(".ws-dlg");if(d)d.remove();S.pick=null;S.D=null;S.dlg=null;S.hover=null}
function startFeature(type,idx){
 if(S.sk)finishSketch();
 if(S.dlg)cancelDialog(true);
 var DF=DEF[type];if(!DF)return;
 var editing=idx!=null,feat;
 if(editing){feat=JSON.parse(JSON.stringify(S.doc.features[idx]));}
 else{if(!bodies().length&&["fillet","shell","move","mirror","pattern","combine","hole","presspull"].indexOf(type)>=0){I.status("Create a body first (Extrude, Box, Cylinder or Sphere).");return}
  if(type==="combine"&&bodies().length<2){I.status("Combine needs at least two bodies.");return}
  feat={id:I.nid("f"),type:type,name:NAMES[type]+" "+(S.doc.features.filter(function(f){return f.type===type}).length+1),p:initP(type)}}
 S.D={feat:feat,at:editing?idx:S.doc.act,editing:editing};S.dlg={type:type,def:DF,changed:false};
 setupPick(type);buildDialog();
 if(type==="shell"||type==="fillet"||type==="presspull"||type==="hole"||type==="move"||type==="mirror"||type==="pattern"||type==="combine"){}
 I.rebuild();
 hintFor(type)}
function hintFor(type){var H={extrude:"Click a profile in the viewport, set the distance, then OK.",revolve:"Click a profile, choose the axis, then OK.",hole:"Click a face to place the hole.",presspull:"Click a flat face parallel to a main plane, then drag the distance (type it in the dialog).",fillet:"Set the radius. The fillet is applied to the whole body.",shell:"Set the wall thickness. Click a face to open it.",move:"Enter distances or an angle. Tick Create copy to keep the original.",mirror:"Pick the mirror plane.",pattern:"Set count and spacing.",combine:"Choose a target and a tool body.",box:"Enter size and centre position.",cylinder:"Enter size and centre position.",sphere:"Enter diameter and centre.",revolve2:""};I.status(H[type]||"")}
function setupPick(type){var DF=DEF[type],kind=DF.pick;if(!kind){S.pick=null;return}
 S.pick={kind:kind,noOrbit:false,on:function(sx,sy){return pickHandler(type,kind,sx,sy)}}}
function setP(k,v,noRebuild){var f=S.D.feat;f.p[k]=v;S.dlg.changed=true;if(!noRebuild)schedule()}
var rebT=null;
function schedule(){clearTimeout(rebT);rebT=setTimeout(function(){I.rebuild();refreshErrors()},140)}
function pickHandler(type,kind,sx,sy){var p=S.D.feat.p;
 if(type==="presspull"){var pr0=U.pickProfile(sx,sy),bb0=U.pickBody(sx,sy);if(pr0&&(!bb0||pr0.t<bb0.t)){cancelDialog(true);startFeature("extrude");S.D.feat.p.profiles=[{sk:pr0.sk,eid:pr0.eid}];S.dlg.changed=true;buildDialog();schedule();return true}}
 if(kind==="profile"){var h=U.pickProfile(sx,sy);if(!h)return false;var i=-1;p.profiles.forEach(function(q,j){if(q.sk===h.sk&&q.eid===h.eid)i=j});if(i>=0)p.profiles.splice(i,1);else p.profiles.push({sk:h.sk,eid:h.eid});S.dlg.changed=true;buildDialog();schedule();return true}
 var b=U.pickBody(sx,sy);
 if(kind==="body"){if(!b)return false;if(type==="combine"){if(!p.target||p.tool){p.target=b.body;p.tool=null}else p.tool=b.body}else p.target=b.body;S.sel.body=b.body;S.dlg.changed=true;buildDialog();schedule();return true}
 if(kind==="point"){if(!b)return false;var ax=C.snapAxis(b.n),c=b.p.slice();var flat=Math.abs(b.n["XYZ".indexOf(ax.charAt(1))])>0.97;if(flat){var ia="XYZ".indexOf(ax.charAt(1));c[ia]=C.faceCoord(b.bobj.sdf,b.p,ax,S.h)}
  p.x=I.fmt(c[0],2);p.y=I.fmt(c[1],2);p.z=I.fmt(c[2],2);p.ax=ax;p.target=b.body;p.placed=true;S.dlg.changed=true;buildDialog();schedule();return true}
 if(kind==="face"){if(!b)return false;var ax2=C.snapAxis(b.n),ia2="XYZ".indexOf(ax2.charAt(1));
  if(type==="shell"){p.open=ax2;p.target=b.body;S.dlg.changed=true;buildDialog();schedule();return true}
  if(Math.abs(b.n[ia2])<0.97){I.status("Press Pull needs a flat face parallel to a main plane (X, Y or Z).");return true}
  var cc=b.p.slice();cc[ia2]=C.faceCoord(b.bobj.sdf,b.p,ax2,S.h);p.x=cc[0];p.y=cc[1];p.z=cc[2];p.ax=ax2;p.target=b.body;p.placed=true;S.dlg.changed=true;buildDialog();schedule();return true}
 return false}
function bodyOpts(f){var o=[];if(f.all){o.push(["auto","Last body"],["all","All bodies"])}bodies().forEach(function(b){o.push([b.id,b.id])});if(!o.length)o.push(["auto","Last body"]);return o}
function buildDialog(){
 var view=$(".ws-view"),old=$(".ws-dlg");var scroll=old?old.scrollTop:0;if(old)old.remove();
 var D=S.D,DF=S.dlg.def,p=D.feat.p,h="";
 DF.f.forEach(function(f){if(f.show&&!f.show(p))return;var id="wsf_"+f.k,val=p[f.k];
  h+="<div class='fr'><label for='"+id+"'>"+esc(f.l)+"</label>";
  if(f.kind==="num")h+="<input id='"+id+"' data-k='"+f.k+"' value='"+esc(val==null?"":val)+"' spellcheck='false' autocomplete='off'><span class='u'>"+(f.u||"")+"</span><span class='ev' data-ev='"+f.k+"'></span>";
  else if(f.kind==="sel"){h+="<select id='"+id+"' data-k='"+f.k+"'>"+f.o.map(function(o){return"<option value='"+o[0]+"'"+(String(val)===String(o[0])?" selected":"")+">"+esc(o[1])+"</option>"}).join("")+"</select>"}
  else if(f.kind==="body"){h+="<select id='"+id+"' data-k='"+f.k+"'>"+bodyOpts(f).map(function(o){return"<option value='"+o[0]+"'"+(String(val)===String(o[0])?" selected":"")+">"+esc(o[1])+"</option>"}).join("")+"</select>"}
  else if(f.kind==="check")h+="<input type='checkbox' id='"+id+"' data-k='"+f.k+"'"+(val?" checked":"")+">";
  else if(f.kind==="profile")h+="<span class='pill'>"+(val&&val.length||0)+" selected</span><button class='mini' data-clear>Clear</button>";
  else if(f.kind==="info"){h+="<span class='pill'>"+(DF.pick==="point"||DF.pick==="face"?(p.placed?"placed on "+esc(p.target||"")+" ("+esc(p.ax)+")":"click a face"):"")+"</span>"}
  h+="</div>"});
 h+="<div class='err' data-err></div><div class='bt'><button class='ok' data-ok>OK</button><button data-cancel>Cancel</button></div>";
 var d=document.createElement("div");d.className="ws-dlg";d.innerHTML="<div class='ti'><b>"+DF.t+"</b><span>"+(D.editing?"edit":"new")+"</span></div>"+h;view.appendChild(d);d.scrollTop=scroll;
 d.addEventListener("input",function(e){var t=e.target,k=t.getAttribute("data-k");if(!k)return;if(t.type==="checkbox")return;if(t.tagName==="SELECT")return;setP(k,t.value);if(S.D.feat.type==="hole"&&(k==="x"||k==="y"||k==="z"))S.D.feat.p.placed=true;evHint(d)});
 d.addEventListener("change",function(e){var t=e.target,k=t.getAttribute("data-k");if(!k)return;if(t.type==="checkbox")setP(k,t.checked);else if(t.tagName==="SELECT"){setP(k,t.value);if(k==="op"&&t.value==="cut"&&p.target==="auto")p.target="all";buildDialog()}if(t.type==="checkbox")buildDialog()});
 d.addEventListener("click",function(e){var t=e.target;if(t.hasAttribute("data-ok"))okDialog();else if(t.hasAttribute("data-cancel"))cancelDialog();else if(t.hasAttribute("data-clear")){p.profiles=[];S.dlg.changed=true;buildDialog();schedule()}});
 d.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.tagName!=="BUTTON"){e.preventDefault();okDialog()}else if(e.key==="Escape"){e.preventDefault();cancelDialog()}e.stopPropagation()});
 evHint(d);refreshErrors()}
function evHint(d){d=d||$(".ws-dlg");if(!d)return;var env=S.scene?S.scene.env:{};$$all(d,"[data-k]").forEach(function(el){if(el.tagName!=="INPUT"||el.type==="checkbox")return;var k=el.getAttribute("data-k"),sp=d.querySelector("[data-ev='"+k+"']");var v=el.value,bad=false,out="";try{var r=C.ev(v,env);if(!/^-?\d*\.?\d+$/.test(String(v).trim()))out="= "+I.fmt(r,3)}catch(e){bad=true}el.classList.toggle("bad",bad);if(sp)sp.textContent=out})}
function $$all(r,s){return Array.prototype.slice.call(r.querySelectorAll(s))}
function refreshErrors(){var e=$("[data-err]");if(!e||!S.D)return;var er=S.scene&&S.scene.errors&&S.scene.errors[S.D.feat.id];e.textContent=er||""}
function okDialog(){var D=S.D;if(!D)return;clearTimeout(rebT);I.rebuild();var er=S.scene.errors[D.feat.id];if(er){refreshErrors();I.status("Cannot finish: "+er);return}
 if((D.feat.type==="hole"||D.feat.type==="presspull")&&D.feat.p.placed===false){I.status(D.feat.type==="hole"?"Click a face to place the hole first (or type the point coordinates).":"Click a flat face first.");return}
 var feat=D.feat,doc=S.doc;I.pushUndo();
 if(D.editing){doc.features[D.at]=feat}else{doc.features.splice(doc.act,0,feat);doc.act++}
 var T=feat.type;S.D=null;closeDialog();S.sel.feat=feat.id;S.cache={};I.rebuild();U.panels&&U.panels();I.status(NAMES[T]+" created.");S.dlgDone=true}
function cancelDialog(silent){if(!S.D&&!S.dlg)return;clearTimeout(rebT);closeDialog();S.cache=S.cache;I.rebuild();U.panels&&U.panels();if(!silent)I.status("Cancelled.")}
U.cancelDialog=cancelDialog;U.okDialog=okDialog;U.startFeature=startFeature;U.closeDialog=closeDialog;
/* ---------- sketch lifecycle ---------- */
var VIEW_OF={"+X":[Math.PI/2,0],"-X":[-Math.PI/2,0],"+Y":[0,Math.PI/2-0.0001],"-Y":[0,-Math.PI/2+0.0001],"+Z":[0,0],"-Z":[Math.PI,0]};
function createSketch(plane,offset,view,tool){
 if(S.dlg)cancelDialog(true);
 I.pushUndo();var n=S.doc.features.filter(function(f){return f.type==="sketch"}).length+1;
 var f={id:I.nid("f"),type:"sketch",name:"Sketch"+n,p:{plane:plane,offset:offset||0},ents:[]};
 S.doc.features.splice(S.doc.act,0,f);S.doc.act++;S.sk={id:f.id};S.skTool=tool||null;S.draft=null;S.sel.ent=null;S.pick=null;S.hover=null;S.pending=null;
 I.rebuild();var v=view||({XY:"+Z",XZ:"+Y",YZ:"+X"}[plane]);var t=VIEW_OF[v];
 var o=C.frame(plane,offset||0).O;I.animateTo({az:t[0],el:t[1],tx:o[0],ty:o[1],tz:o[2]},420);
 U.panels&&U.panels();I.status("Sketch started on the "+C.PL[plane].name+" plane. L line, R rectangle, C circle, D dimension.")}
function startSketch(tool){
 if(S.sk){finishSketch();}
 if(S.dlg)cancelDialog(true);
 S.skTool=null;S.pending=tool||null;
 S.pick={kind:"plane",noOrbit:false,on:function(sx,sy){var pl=U.pickPlane(sx,sy),fb=U.pickBody(sx,sy);
  if(fb){var ax=C.snapAxis(fb.n),ia="XYZ".indexOf(ax.charAt(1));if(Math.abs(fb.n[ia])<0.97){I.status("Pick a flat face parallel to a main plane, or one of the origin planes.");return true}
   var pos=C.faceCoord(fb.bobj.sdf,fb.p,ax,S.h);var plane=ia===0?"YZ":ia===1?"XZ":"XY";S.pick=null;createSketch(plane,Math.round(pos*1000)/1000,ax,S.pending);return true}
  if(pl){S.pick=null;createSketch(pl.plane,0,null,S.pending);return true}return false}};
 S.showPlanes={XY:false,XZ:false,YZ:false};I.status("Select a sketch plane: click a flat face, an origin plane in the viewport, or a plane name in the Browser.");S.dirty=true;U.panels&&U.panels()}
function finishSketch(){if(!S.sk)return;var f=U.skFeat(),id=S.sk.id;S.draft=null;S.skTool=null;S.sk=null;S.sel.ent=null;
 if(f&&(!f.ents||!f.ents.length)){var i=S.doc.features.indexOf(f);if(i>=0){S.doc.features.splice(i,1);if(i<S.doc.act)S.doc.act--}}
 I.rebuild();U.panels&&U.panels();I.status("Sketch finished.");S.dirty=true}
function editSketch(idx){if(S.dlg)cancelDialog(true);if(S.sk)finishSketch();var f=S.doc.features[idx];if(!f||f.type!=="sketch")return;I.pushUndo();S.sk={id:f.id};S.skTool=null;S.draft=null;S.pick=null;S.sel.ent=null;I.rebuild();var v=({XY:"+Z",XZ:"+Y",YZ:"+X"}[f.p.plane]);var t=VIEW_OF[v];var o=C.frame(f.p.plane,C.ev(f.p.offset||0,{})).O;I.animateTo({az:t[0],el:t[1],tx:o[0],ty:o[1],tz:o[2]},420);U.panels&&U.panels();I.status("Editing "+f.name)}
function skTool(t){if(!S.sk){startSketch(t);return}S.skTool=t;S.draft=null;S.pick=null;S.dirty=true;U.panels&&U.panels();
 I.status({line:"Line: click points. Click the start point to close the shape. Double-click or Enter to end.",rect:"Rectangle: click two opposite corners.",circle:"Circle: click the centre, then click for the radius.",dim:"Sketch Dimension: click an entity to edit its size and position."}[t]||"")}
U.planePick=function(pl){if(S.pick&&S.pick.kind==="plane"){var t=S.pending;S.pick=null;createSketch(pl,0,null,t);return true}return false};U.createSketch=createSketch;U.startSketch=startSketch;U.finishSketch=finishSketch;U.editSketch=editSketch;U.skTool=skTool;
/* edit entity dialog (sketch dimension) */
function editEntity(){var f=U.skFeat();if(!f||!S.sel.ent)return;var e=f.ents.filter(function(x){return x.id===S.sel.ent})[0];if(!e)return;
 var old=$(".ws-dlg");if(old)old.remove();var changed=false;I.pushUndo();var stackLen=S.undo.length;
 var rows={rect:[["x","X (left)"],["y","Y (bottom)"],["w","Width"],["h","Height"]],circ:[["cx","Centre X"],["cy","Centre Y"],["d","Diameter"]]}[e.t];
 var d=document.createElement("div");d.className="ws-dlg";var h="<div class='ti'><b>SKETCH DIMENSION</b><span>"+(e.t==="rect"?"rectangle":e.t==="circ"?"circle":"polyline")+"</span></div>";
 if(rows)rows.forEach(function(r){h+="<div class='fr'><label>"+r[1]+"</label><input data-k='"+r[0]+"' value='"+esc(e[r[0]])+"' spellcheck='false'><span class='u'>mm</span><span class='ev' data-ev='"+r[0]+"'></span></div>"});
 else h+="<div class='fr'><label>Points</label><textarea data-pts rows='4' spellcheck='false'>"+esc(e.pts.map(function(q){return q[0]+", "+q[1]}).join("\n"))+"</textarea></div><div class='fr'><label>Closed</label><input type='checkbox' data-closed"+(e.closed?" checked":"")+"></div>";
 h+="<div class='hint'>Values can be numbers or formulas using your Parameters, e.g. width/2 + 5.</div><div class='err' data-err></div><div class='bt'><button class='ok' data-ok>OK</button><button data-cancel>Cancel</button><button data-del class='warn'>Delete</button></div>";
 d.innerHTML=h;$(".ws-view").appendChild(d);S.dlg={type:"entity",def:{t:"x",f:[]},changed:false};
 function apply(){if(!rows&&d.querySelector("[data-pts]")){var pts=d.querySelector("[data-pts]").value.split(/\n/).map(function(l){return l.split(/[,;\s]+/).filter(Boolean).map(Number)}).filter(function(q){return q.length>=2&&isFinite(q[0])&&isFinite(q[1])});if(pts.length>=2)e.pts=pts;e.closed=d.querySelector("[data-closed]").checked&&pts.length>=3}
  clearTimeout(rebT);rebT=setTimeout(function(){I.rebuild()},120);changed=true}
 d.addEventListener("input",function(ev){var t=ev.target,k=t.getAttribute("data-k");if(k){var v=t.value;var nv=/^-?\d*\.?\d+$/.test(v.trim())?parseFloat(v):v;e[k]=nv;var env=S.scene.env;try{C.ev(nv,env);t.classList.remove("bad")}catch(x){t.classList.add("bad")}}apply()});
 d.addEventListener("change",function(ev){if(ev.target.hasAttribute("data-closed"))apply()});
 function close(){d.remove();S.dlg=null;S.dirty=true}
 d.addEventListener("click",function(ev){var t=ev.target;if(t.hasAttribute("data-ok")){close();I.rebuild()}else if(t.hasAttribute("data-cancel")){close();if(changed){I.undo()}else S.undo.pop()}else if(t.hasAttribute("data-del")){close();I.undo();deleteEntity()}});
 d.addEventListener("keydown",function(ev){if(ev.key==="Enter"&&ev.target.tagName!=="TEXTAREA"){ev.preventDefault();close();I.rebuild()}else if(ev.key==="Escape"){close();if(changed)I.undo();else S.undo.pop()}ev.stopPropagation()});
 var first=d.querySelector("input");if(first)first.focus()}
function deleteEntity(){var f=U.skFeat();if(!f||!S.sel.ent)return;I.pushUndo();f.ents=f.ents.filter(function(x){return x.id!==S.sel.ent});S.sel.ent=null;I.rebuild();I.status("Entity deleted")}
U.editEntity=editEntity;U.deleteEntity=deleteEntity;
/* ---------- parameters dialog ---------- */
function paramsDialog(){if(S.dlg)cancelDialog(true);var old=$(".ws-dlg");if(old)old.remove();var d=document.createElement("div");d.className="ws-dlg wide";var undone=false;
 function draw(){var h="<div class='ti'><b>CHANGE PARAMETERS</b><span>user parameters</span></div><div class='ptab'>";
  S.doc.params.forEach(function(p,i){var v="";try{var e=C.makeEnv(S.doc.params.slice(0,i+1));v=I.fmt(e[p.name],3)}catch(x){}h+="<div class='pr'><input data-pn='"+i+"' value='"+esc(p.name)+"' spellcheck='false' placeholder='name'><input data-pe='"+i+"' value='"+esc(p.expr)+"' spellcheck='false' placeholder='expression'><span class='ev'>"+esc(v)+"</span><button class='mini' data-rm='"+i+"'>&times;</button></div>"});
  if(!S.doc.params.length)h+="<div class='hint'>No parameters yet. Add one such as <b>width = 40</b>, then type <b>width</b> or <b>width/2</b> in any dimension field.</div>";
  h+="</div><div class='bt'><button data-add>+ Add parameter</button><button class='ok' data-close>Close</button></div>";d.innerHTML=h}
 function touch(){if(!undone){I.pushUndo();undone=true}}
 draw();$(".ws-view").appendChild(d);S.dlg={type:"params",def:{t:"x",f:[]},changed:false};
 var t2=null;function later(){clearTimeout(t2);t2=setTimeout(function(){I.rebuild()},160)}
 d.addEventListener("input",function(e){var t=e.target;if(t.hasAttribute("data-pn")){touch();S.doc.params[+t.getAttribute("data-pn")].name=t.value.replace(/[^A-Za-z0-9_]/g,"");later()}else if(t.hasAttribute("data-pe")){touch();S.doc.params[+t.getAttribute("data-pe")].expr=t.value;later()}});
 d.addEventListener("click",function(e){var t=e.target;if(t.hasAttribute("data-add")){touch();var n=S.doc.params.length+1;S.doc.params.push({name:"p"+n,expr:"10"});draw();later()}else if(t.hasAttribute("data-rm")){touch();S.doc.params.splice(+t.getAttribute("data-rm"),1);draw();later()}else if(t.hasAttribute("data-close")){d.remove();S.dlg=null;I.rebuild()}});
 d.addEventListener("keydown",function(e){if(e.key==="Escape"){d.remove();S.dlg=null;I.rebuild()}e.stopPropagation()})}
U.paramsDialog=paramsDialog;
/* ---------- measure ---------- */
function startMeasure(){if(S.sk)finishSketch();if(S.dlg)cancelDialog(true);S.measure={a:null,b:null};
 S.pick={kind:"measure",on:function(sx,sy){var b=U.pickBody(sx,sy);if(!b)return false;var m=S.measure;if(m.a&&!m.b){m.b=b.p.slice();var dx=m.b[0]-m.a[0],dy=m.b[1]-m.a[1],dz=m.b[2]-m.a[2];I.status("Distance "+I.fmt(Math.sqrt(dx*dx+dy*dy+dz*dz))+" mm   (dX "+I.fmt(dx)+", dY "+I.fmt(dy)+", dZ "+I.fmt(dz)+"). Click again to measure another, Esc to stop.")}else{m.a=b.p.slice();m.b=null;I.status("Click the second point")}S.dirty=true;return true}};
 I.status("Measure: click two points on a body.");S.dirty=true}
function stopMeasure(){S.measure=null;if(S.pick&&S.pick.kind==="measure")S.pick=null;S.dirty=true}
U.startMeasure=startMeasure;U.stopMeasure=stopMeasure;
/* ---------- delete helpers ---------- */
function deleteFeature(i){if(i==null||i<0||i>=S.doc.features.length)return;I.pushUndo();S.doc.features.splice(i,1);if(i<S.doc.act)S.doc.act--;S.sel.feat=null;S.cache={};I.rebuild();U.panels&&U.panels();I.status("Feature deleted (Ctrl+Z to undo).")}
function removeBody(id){if(!id)return;I.pushUndo();S.doc.features.splice(S.doc.act,0,{id:I.nid("f"),type:"remove",name:"Remove "+id,p:{target:id}});S.doc.act++;S.sel.body=null;I.rebuild();U.panels&&U.panels();I.status("Body removed (Ctrl+Z to undo).")}
function moveMarker(n){n=Math.max(0,Math.min(S.doc.features.length,n));if(S.sk)finishSketch();if(S.dlg)cancelDialog(true);S.doc.act=n;I.rebuild();U.panels&&U.panels()}
U.deleteFeature=deleteFeature;U.removeBody=removeBody;U.moveMarker=moveMarker;
function editFeature(i){var f=S.doc.features[i];if(!f)return;if(f.type==="sketch")editSketch(i);else if(DEF[f.type])startFeature(f.type,i);else I.status("This feature has no editable settings.")}
U.editFeature=editFeature;
/* ---------- examples ---------- */
function skF(id,plane,ents,off){return{id:id,type:"sketch",name:id,p:{plane:plane,offset:off||0},ents:ents}}
function mk(feats,params,meta){return{name:"Example",params:params||[],features:feats,act:feats.length,nid:200,meta:meta||{}}}
var EX={
 stand:{name:"Phone stand",doc:function(){return mk([
  skF("s1","XY",[{id:"e1",t:"poly",closed:true,pts:[[0,0],[90,0],[90,10],[58,10],[34,80],[18,76],[40,10],[14,10],[14,22],[0,22]]}]),
  {id:"x1",type:"extrude",name:"Extrude 1",p:{profiles:[{sk:"s1",eid:"e1"}],dist:"width",dir:"sym",op:"new",target:"auto"}},
  {id:"fl1",type:"fillet",name:"Fillet 1",p:{target:"B1",r:"2.5",mode:"all"}}],[{name:"width",expr:"60"}],{B1:{color:"#7ea6ff",mat:"ABS plastic"}})}},
 pot:{name:"Pen pot (revolve + shell)",doc:function(){return mk([
  skF("s1","XY",[{id:"e1",t:"poly",closed:true,pts:[[0,0],[32,0],[38,90],[0,90]]}]),
  {id:"r1",type:"revolve",name:"Revolve 1",p:{profiles:[{sk:"s1",eid:"e1"}],axis:"V",op:"new",target:"auto"}},
  {id:"sh1",type:"shell",name:"Shell 1",p:{target:"B1",t:"3",open:"+Y"}}],[],{B1:{color:"#f59e0b",mat:"ABS plastic"}})}},
 bracket:{name:"L-bracket with holes",doc:function(){return mk([
  {id:"b1",type:"box",name:"Base",p:{w:"80",h:"6",d:"40",x:"0",y:"3",z:"0",op:"new",target:"auto"}},
  {id:"b2",type:"box",name:"Wall",p:{w:"80",h:"40",d:"6",x:"0",y:"20",z:"-17",op:"join",target:"auto"}},
  {id:"f1",type:"fillet",name:"Fillet 1",p:{target:"B1",r:"3",mode:"all"}},
  {id:"h1",type:"hole",name:"Hole 1",p:{x:"-25",y:"6",z:"5",ax:"+Y",dia:"8",depth:"10",thru:true,kind:"simple",cbDia:"14",cbDepth:"3",target:"B1"}},
  {id:"h2",type:"hole",name:"Hole 2",p:{x:"25",y:"6",z:"5",ax:"+Y",dia:"8",depth:"10",thru:true,kind:"cbore",cbDia:"14",cbDepth:"3",target:"B1"}},
  {id:"h3",type:"hole",name:"Hole 3",p:{x:"0",y:"26",z:"-20",ax:"-Z",dia:"10",depth:"10",thru:true,kind:"simple",cbDia:"14",cbDepth:"3",target:"B1"}}],[],{B1:{color:"#9aa7b8",mat:"Aluminium"}})}},
 dice:{name:"Dice (box ∩ sphere + holes)",doc:function(){return mk([
  {id:"b1",type:"box",name:"Cube",p:{w:"30",h:"30",d:"30",x:"0",y:"15",z:"0",op:"new",target:"auto"}},
  {id:"s1",type:"sphere",name:"Sphere",p:{dia:"40",x:"0",y:"15",z:"0",op:"intersect",target:"B1"}}].concat([
   ["+Y",0,30,0],["+Z",-6,21,15],["+Z",6,9,15],["+X",15,21,-6],["+X",15,15,0],["+X",15,9,6]].map(function(a,i){return{id:"h"+i,type:"hole",name:"Pip "+(i+1),p:{x:String(a[1]),y:String(a[2]),z:String(a[3]),ax:a[0],dia:"5",depth:"2",thru:false,kind:"simple",cbDia:"14",cbDepth:"3",target:"B1"}}})),[],{B1:{color:"#f1f5f9",mat:"ABS plastic"}})}},
 blank:{name:"Blank document",doc:function(){return I.newDoc()}}
};
U.EXAMPLES=EX;
function loadExample(k){var e=EX[k];if(!e)return;if(S.sk)finishSketch();if(S.dlg)cancelDialog(true);I.pushUndo();S.doc=e.doc();S.doc.name=k==="blank"?"Untitled":e.name;S.cache={};S.meshes={};S.hidden={};S.sel={body:null,feat:null,ent:null};I.rebuild();I.fitView();U.panels&&U.panels();var nm=I.R()&&I.R().querySelector(".ws-name");if(nm)nm.value=S.doc.name;I.status("Loaded: "+e.name)}
U.loadExample=loadExample;
})();

;/* Auto 3D Workshop: part 4 (ribbon, browser, timeline, properties, shortcuts, search, export, mount) */
(function(){
var I=window.WSI,S=I.S,cam=I.cam,C=I.C,U=window.WSUI=window.WSUI||{},$=I.$,esc=I.esc;
var mounted=false,keyH=null,resH=null,playT=null,wrap=null;
var IC={
 sketch:"<path d='M4 19h16M4 19V6h9'/><path d='M14 5l4 4-8 8H6v-4z'/>",
 extrude:"<path d='M5 15l7 4 7-4V9l-7 4-7-4z'/><path d='M12 13V3M9 6l3-3 3 3'/>",
 revolve:"<path d='M12 3v18' stroke-dasharray='2 2'/><path d='M12 6c5 0 7 3 7 6s-2 6-7 6'/><path d='M15 3l-3 3 3 3'/>",
 box:"<path d='M12 3l8 4v10l-8 4-8-4V7z'/><path d='M4 7l8 4 8-4M12 11v10'/>",
 cylinder:"<ellipse cx='12' cy='6' rx='7' ry='3'/><path d='M5 6v12c0 1.7 3 3 7 3s7-1.3 7-3V6'/>",
 sphere:"<circle cx='12' cy='12' r='8'/><ellipse cx='12' cy='12' rx='8' ry='3'/>",
 hole:"<rect x='3' y='3' width='18' height='18' rx='2'/><circle cx='12' cy='12' r='4.5'/>",
 presspull:"<path d='M4 16h16v4H4z'/><path d='M12 14V4M9 7l3-3 3 3'/>",
 fillet:"<path d='M4 20V11c0-4 3-7 7-7h9'/>",
 shell:"<rect x='4' y='4' width='16' height='16' rx='1'/><rect x='8' y='8' width='8' height='8'/>",
 move:"<path d='M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3'/>",
 mirror:"<path d='M12 3v18' stroke-dasharray='2 2'/><path d='M9 7L4 18h5zM15 7l5 11h-5z'/>",
 pattern:"<rect x='2.5' y='8' width='5' height='8'/><rect x='9.5' y='8' width='5' height='8'/><rect x='16.5' y='8' width='5' height='8'/>",
 combine:"<circle cx='9' cy='12' r='6'/><circle cx='15' cy='12' r='6'/>",
 params:"<text x='3' y='17' font-size='13' font-family='serif' font-style='italic' fill='currentColor' stroke='none'>fx</text>",
 measure:"<path d='M3 15L15 3l6 6L9 21z'/><path d='M7 11l2 2M10 8l2 2M13 5l2 2'/>",
 line:"<path d='M5 19L19 5'/><circle cx='5' cy='19' r='1.6'/><circle cx='19' cy='5' r='1.6'/>",
 rect:"<rect x='4' y='6' width='16' height='12'/>",
 circle:"<circle cx='12' cy='12' r='8'/>",
 dim:"<path d='M4 7v10M20 7v10M4 12h16M7 10l-3 2 3 2M17 10l3 2-3 2'/>",
 del:"<path d='M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13'/>",
 finish:"<path d='M5 12l5 5 9-11'/>",
 search:"<circle cx='10' cy='10' r='6'/><path d='M15 15l6 6'/>",
 home:"<path d='M4 11l8-7 8 7v9H4z'/>",
 fit:"<path d='M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'/>",
 orbit:"<ellipse cx='12' cy='12' rx='9' ry='4'/><circle cx='12' cy='12' r='2'/>",
 pan:"<path d='M12 3v18M3 12h18'/>",
 help:"<circle cx='12' cy='12' r='9'/><path d='M9.5 9.5a2.5 2.5 0 015 0c0 2-2.5 2-2.5 4M12 17v.5'/>"};
function ico(n){return"<svg viewBox='0 0 24 24' width='24' height='24' fill='none' stroke='currentColor' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'>"+(IC[n]||"")+"</svg>"}
function feature(t){return function(){U.startFeature(t)}}
var CMD={
 sketch:{l:"Create Sketch",k:"",run:function(){U.startSketch()}},
 extrude:{l:"Extrude",k:"E",run:feature("extrude")},
 revolve:{l:"Revolve",k:"",run:feature("revolve")},
 box:{l:"Box",k:"",run:feature("box")},
 cylinder:{l:"Cylinder",k:"",run:feature("cylinder")},
 sphere:{l:"Sphere",k:"",run:feature("sphere")},
 hole:{l:"Hole",k:"H",run:feature("hole")},
 presspull:{l:"Press Pull",k:"Q",run:feature("presspull")},
 fillet:{l:"Fillet",k:"F",run:feature("fillet")},
 shell:{l:"Shell",k:"",run:feature("shell")},
 move:{l:"Move/Copy",k:"M",run:feature("move")},
 mirror:{l:"Mirror",k:"",run:feature("mirror")},
 pattern:{l:"Pattern",k:"",run:feature("pattern")},
 combine:{l:"Combine",k:"",run:feature("combine")},
 params:{l:"Change Parameters",k:"",run:function(){U.paramsDialog()}},
 measure:{l:"Measure",k:"I",run:function(){U.startMeasure()}},
 line:{l:"Line",k:"L",run:function(){U.skTool("line")}},
 rect:{l:"2-Point Rectangle",k:"R",run:function(){U.skTool("rect")}},
 circle:{l:"Center Diameter Circle",k:"C",run:function(){U.skTool("circle")}},
 dim:{l:"Sketch Dimension",k:"D",run:function(){if(S.sk&&S.sel.ent)U.editEntity();else U.skTool("dim")}},
 del:{l:"Delete",k:"Del",run:function(){doDelete()}},
 finish:{l:"Finish Sketch",k:"",run:function(){U.finishSketch()}}
};
var RIB={solid:[["CREATE",["sketch","extrude","revolve","box","cylinder","sphere","hole"]],["MODIFY",["presspull","fillet","shell","move","mirror","pattern","combine","params","del"]],["INSPECT",["measure"]]],
 sketch:[["CREATE",["line","rect","circle"]],["MODIFY",["dim","del"]],["FINISH",["finish"]]]};
var EXTRA=[{l:"Home view",k:"Home",run:function(){I.setView("home")}},{l:"Fit view",k:"F6",run:function(){I.fitView()}},{l:"Front view",run:function(){I.setView("front")}},{l:"Top view",run:function(){I.setView("top")}},{l:"Right view",run:function(){I.setView("right")}},{l:"Undo",k:"Ctrl+Z",run:function(){I.undo()}},{l:"Redo",k:"Ctrl+Y",run:function(){I.redo()}},{l:"Toggle grid",run:function(){S.grid=!S.grid;S.dirty=true}},{l:"Toggle snap",run:function(){S.snap=!S.snap;I.status("Grid snap "+(S.snap?"on":"off"))}},{l:"Show shortcuts",k:"?",run:function(){helpDlg()}},{l:"Export STL (zip)",run:function(){exportSTL()}},{l:"Export sketch as SVG",run:function(){exportSVG()}},{l:"Save project (.json)",run:function(){exportJSON()}},{l:"Open project (.json)",run:function(){$(".ws-file").click()}},{l:"New blank document",run:function(){U.loadExample("blank")}}];
function doDelete(){if(S.sk){if(S.sel.ent)U.deleteEntity();else I.status("Select a sketch entity first");return}
 if(S.sel.feat){var i=S.doc.features.map(function(f){return f.id}).indexOf(S.sel.feat);if(i>=0){U.deleteFeature(i);return}}
 if(S.sel.body){U.removeBody(S.sel.body);return}I.status("Select a body or a timeline feature to delete")}
/* ---------- panels ---------- */
var SK_ON=function(){return!!S.sk};
function ribbon(){var tab=S.sk?"sketch":"solid",h="<div class='tabs'><button class='tab"+(tab==="solid"?" on":"")+"' data-tab='solid' "+(S.sk?"disabled":"")+">SOLID</button>"+(S.sk?"<button class='tab on ctx'>SKETCH</button>":"")+"</div><div class='groups'>";
 RIB[tab].forEach(function(g){h+="<div class='grp'><div class='btns'>"+g[1].map(function(id){var c=CMD[id],act=(S.sk&&S.skTool===id)||(S.dlg&&S.dlg.type===id)||(id==="measure"&&S.measure)||(id==="sketch"&&S.pick&&S.pick.kind==="plane");
  return"<button class='rb"+(act?" on":"")+(id==="finish"?" fin":"")+"' data-cmd='"+id+"' title='"+esc(c.l+(c.k?" ("+c.k+")":""))+"'>"+ico(id)+"<span>"+esc(c.l.replace("2-Point ","").replace("Center Diameter ","").replace("Create Sketch","Sketch").replace("Change Parameters","Params"))+"</span>"+(c.k?"<i>"+c.k+"</i>":"")+"</button>"}).join("")+"</div><div class='gl'>"+g[0]+"</div></div>"});
 h+="</div>";$(".ws-rib").innerHTML=h}
function eye(on){return"<b class='eye"+(on?" on":"")+"'></b>"}
function browser(){var h="<div class='bh'>BROWSER</div>",doc=S.doc;
 h+="<div class='bi dim'>Document Settings<span>mm &middot; Y up</span></div>";
 h+="<div class='bg'>Origin</div>";
 [["XZ","Top (XZ)"],["XY","Front (XY)"],["YZ","Right (YZ)"]].forEach(function(p){h+="<div class='bi' data-plane='"+p[0]+"'><span class='nm'>"+p[1]+"</span><span class='ey' data-eye='p:"+p[0]+"'>"+eye(S.showPlanes[p[0]])+"</span></div>"});
 var sks=S.scene?S.scene.sketches:[];h+="<div class='bg'>Sketches</div>";
 if(!sks.length)h+="<div class='bi dim'>none yet</div>";
 sks.forEach(function(s){var ix=doc.features.map(function(f){return f.id}).indexOf(s.id);h+="<div class='bi"+(S.sk&&S.sk.id===s.id?" act":"")+(S.sel.feat===s.id?" sel":"")+"' data-ft='"+ix+"'><span class='nm'>"+esc(s.name)+"</span><span class='ey' data-eye='s:"+s.id+"'>"+eye(!S.hidden["s:"+s.id])+"</span></div>"});
 var bs=S.scene?S.scene.bodies:[];h+="<div class='bg'>Bodies</div>";
 if(!bs.length)h+="<div class='bi dim'>none yet</div>";
 bs.forEach(function(b){var m=I.bodyMeta(b.id);h+="<div class='bi"+(S.sel.body===b.id?" sel":"")+"' data-body='"+b.id+"'><span class='sw' style='background:"+m.color+"'></span><span class='nm'>"+esc(b.id)+"</span><span class='ey' data-eye='b:"+b.id+"'>"+eye(!S.hidden["b:"+b.id])+"</span></div>"});
 h+="<div class='bg'>Parameters</div>";
 var env=S.scene?S.scene.env:{};if(!doc.params.length)h+="<div class='bi dim'>none</div>";
 doc.params.forEach(function(p){h+="<div class='bi' data-pm><span class='nm'>"+esc(p.name)+"</span><span class='vl'>"+(env[p.name]!=null?I.fmt(env[p.name],2):"?")+"</span></div>"});
 h+="<div class='bg'>Examples</div>";Object.keys(U.EXAMPLES).forEach(function(k){h+="<div class='bi ex' data-ex='"+k+"'><span class='nm'>"+esc(U.EXAMPLES[k].name)+"</span></div>"});
 $(".ws-browser").innerHTML=h}
var CH={sketch:"S",extrude:"E",revolve:"R",box:"B",cylinder:"Y",sphere:"O",hole:"H",presspull:"P",fillet:"F",shell:"L",move:"M",mirror:"I",pattern:"#",combine:"C",remove:"X"};
function timeline(){var d=S.doc,h="<div class='tlc'><button data-tl='first' title='Rollback to start'>&#x23EE;</button><button data-tl='prev' title='Step back'>&#9664;</button><button data-tl='play' title='Play timeline'>"+(playT?"&#9632;":"&#9654;")+"</button><button data-tl='next' title='Step forward'>&#9654;&#9654;</button><button data-tl='last' title='Roll forward to end'>&#x23ED;</button></div><div class='tlr'>";
 var errs=S.scene?S.scene.errors:{};
 d.features.forEach(function(f,i){if(i===d.act)h+="<span class='mk' title='Rollback marker'></span>";h+="<button class='chip"+(i>=d.act?" off":"")+(S.sel.feat===f.id?" sel":"")+(errs[f.id]?" bad":"")+(S.sk&&S.sk.id===f.id?" act":"")+"' data-f='"+i+"' title='"+esc(f.name+(errs[f.id]?" - "+errs[f.id]:" (double-click to edit)"))+"'><b>"+(CH[f.type]||"?")+"</b>"+esc(f.name)+"</button>"});
 if(d.act>=d.features.length)h+="<span class='mk'></span>";
 if(!d.features.length)h+="<span class='tlh'>The timeline records every step. Start with Create Sketch, or a Box.</span>";
 h+="</div>";$(".ws-tl").innerHTML=h}
function meshExtent(b){var m=I.meshOf(b),p=m.pos,lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(var i=0;i<p.length;i+=3)for(var k=0;k<3;k++){var v=p[i+k];if(v<lo[k])lo[k]=v;if(v>hi[k])hi[k]=v}return m.n?[hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2]]:[0,0,0]}
function props(){var h="<div class='bh'>PROPERTIES</div>",bs=S.scene?S.scene.bodies:[],b=bs.filter(function(x){return x.id===S.sel.body})[0];
 if(b){var m=I.bodyMeta(b.id),mm=I.meshOf(b),ex=meshExtent(b),dens=I.MATERIALS[m.mat]||1;
  h+="<div class='pr2'><label>Body</label><b>"+esc(b.id)+"</b></div><div class='pr2'><label>Colour</label><span class='sws'>"+I.BODY_COLORS.map(function(c){return"<i class='swb"+(c===m.color?" on":"")+"' data-col='"+c+"' style='background:"+c+"'></i>"}).join("")+"</span></div>";
  h+="<div class='pr2'><label>Material</label><select data-mat>"+Object.keys(I.MATERIALS).map(function(k){return"<option"+(k===m.mat?" selected":"")+">"+k+"</option>"}).join("")+"</select></div>";
  h+="<div class='pr2'><label>Size</label><span>"+I.fmt(ex[0],1)+" &times; "+I.fmt(ex[1],1)+" &times; "+I.fmt(ex[2],1)+" mm</span></div><div class='pr2'><label>Volume</label><span>"+I.fmt(mm.vol/1000,2)+" cm&sup3;</span></div><div class='pr2'><label>Mass</label><span>"+I.fmt(mm.vol/1000*dens,1)+" g</span></div><div class='note'>Volume is measured from the mesh, so it is accurate to about 1&ndash;2%.</div>"}
 else h+="<div class='note'>Click a body to see its colour, material, size, volume and mass.</div>";
 $(".ws-props").innerHTML=h}
function info(){var el=$(".ws-info");if(!el)return;var tri=S.drawn||0;el.textContent=(S.scene?S.scene.bodies.length:0)+" bodies · "+Math.round(tri/1000)+"k tris · "+Math.round(S.evalMs||0)+" ms · cell "+I.fmt(S.h,2)+" mm"}
function panels(){if(!mounted)return;ribbon();browser();timeline();props();info();$(".ws-status").textContent=S.msg||""}
U.panels=panels;U.info=info;
/* ---------- events ---------- */
function runCmd(id){var c=CMD[id];if(c)c.run();panels()}
U.runCmd=runCmd;
function onClickRoot(e){if(wrap.classList.contains("showleft")&&e.target.closest&&e.target.closest(".ws-view"))wrap.classList.remove("showleft");var dd=wrap.querySelector(".dd");if(dd&&!(e.target.closest&&e.target.closest("[data-act=file]"))){dd.classList.remove("open")}var ae=document.activeElement;if(ae&&ae.tagName==="BUTTON"&&wrap.contains(ae))setTimeout(function(){try{ae.blur()}catch(x){}},0);var t=e.target.closest?e.target.closest("[data-cmd],[data-eye],[data-plane],[data-ft],[data-body],[data-ex],[data-pm],[data-tl],[data-f],[data-tab],[data-act],[data-col],[data-view]"):null;if(!t)return;
 if(t.hasAttribute("data-plane")){if(!U.planePick(t.getAttribute("data-plane")))I.status("Use Create Sketch, then pick a plane.");panels();return}
 if(t.hasAttribute("data-cmd")){runCmd(t.getAttribute("data-cmd"));return}
 if(t.hasAttribute("data-eye")){e.stopPropagation();var k=t.getAttribute("data-eye");if(k.charAt(0)==="p"){var p=k.slice(2);S.showPlanes[p]=!S.showPlanes[p]}else S.hidden[k]=!S.hidden[k];S.dirty=true;panels();return}
 if(t.hasAttribute("data-col")){I.pushUndo();I.bodyMeta(S.sel.body).color=t.getAttribute("data-col");S.dirty=true;I.persist();panels();return}
 if(t.hasAttribute("data-ex")){U.loadExample(t.getAttribute("data-ex"));return}
 if(t.hasAttribute("data-pm")){U.paramsDialog();return}
 if(t.hasAttribute("data-body")){S.sel.body=t.getAttribute("data-body");S.sel.feat=null;S.dirty=true;panels();return}
 if(t.hasAttribute("data-ft")){var ix=+t.getAttribute("data-ft");if(dblTap("ft"+ix)){U.editFeature(ix);return}S.sel.feat=S.doc.features[ix]&&S.doc.features[ix].id;S.dirty=true;panels();return}
 if(t.hasAttribute("data-f")){var i=+t.getAttribute("data-f");if(dblTap("f"+i)){U.editFeature(i);return}S.sel.feat=S.doc.features[i].id;S.dirty=true;panels();return}
 if(t.hasAttribute("data-tl")){var a=t.getAttribute("data-tl"),d=S.doc;if(a==="first")U.moveMarker(0);else if(a==="prev")U.moveMarker(d.act-1);else if(a==="next")U.moveMarker(d.act+1);else if(a==="last")U.moveMarker(d.features.length);else if(a==="play")togglePlay();return}
 if(t.hasAttribute("data-view")){var v=t.getAttribute("data-view");if(v==="fit")I.fitView();else if(v==="zoomin")U.zoomBy(0.8);else if(v==="zoomout")U.zoomBy(1.25);else I.setView(v);return}
 if(t.hasAttribute("data-act")){var ac=t.getAttribute("data-act");if(ac==="undo")I.undo();else if(ac==="redo")I.redo();else if(ac==="help")helpDlg();else if(ac==="search")searchDlg();else if(ac==="stl")exportSTL();else if(ac==="svg")exportSVG();else if(ac==="save")exportJSON();else if(ac==="open")$(".ws-file").click();else if(ac==="file"){wrap.querySelector(".dd").classList.add("open")}else if(ac==="left"){wrap.classList.toggle(window.innerWidth>820?"hideleft":"showleft");var n=0,iv=setInterval(function(){I.resize();if(++n>22)clearInterval(iv)},16)}else if(ac==="back")goBack();panels()}}
function togglePlay(){if(playT){clearInterval(playT);playT=null;panels();return}U.moveMarker(0);playT=setInterval(function(){if(S.doc.act>=S.doc.features.length){clearInterval(playT);playT=null;panels();return}U.moveMarker(S.doc.act+1)},650);panels()}
var lastT={k:"",t:0};function dblTap(k){var n=performance.now(),r=lastT.k===k&&n-lastT.t<420;lastT={k:k,t:r?0:n};return r}
function onDbl(e){return;var t=e.target.closest?e.target.closest("[data-f],[data-ft]"):null;if(!t)return;var i=t.hasAttribute("data-f")?+t.getAttribute("data-f"):+t.getAttribute("data-ft");U.editFeature(i)}
function goBack(){if(window.WS&&window.WS.onBack)window.WS.onBack();else history.back()}
function typing(e){var t=e.target;return t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable)}
function onKey(e){if(!mounted)return;var k=e.key,low=k.length===1?k.toLowerCase():k,mod=e.ctrlKey||e.metaKey;
 if($(".ws-pal")&&k!=="Escape")return;
 if(mod&&(low==="z"||low==="y")&&S.dlg&&typing(e))return;
 if(mod&&low==="z"){e.preventDefault();if(e.shiftKey)I.redo();else I.undo();panels();return}
 if(mod&&low==="y"){e.preventDefault();I.redo();panels();return}
 if(typing(e))return;
 if(mod||e.altKey)return;
 if(k==="Escape"){if($(".ws-pal")){closePal();return}if($(".ws-help")){$(".ws-help").remove();return}if(S.draft){U.cancelDraft();return}if(S.dlg){U.cancelDialog();return}if(S.measure){U.stopMeasure();I.status("Measure stopped");panels();return}if(S.pick){S.pick=null;S.pending=null;I.status("Cancelled");panels();return}if(S.sk&&S.skTool){S.skTool=null;S.draft=null;I.status("Select mode");panels();return}S.sel.ent=null;S.sel.body=null;S.sel.feat=null;S.dirty=true;panels();return}
 if(k==="Enter"){if(S.draft&&S.draft.t==="line"){U.finishLine();return}if(S.dlg&&S.D){U.okDialog();return}return}
 if(k==="Delete"||k==="Backspace"){e.preventDefault();doDelete();panels();return}
 if(k==="Home"){I.setView("home");return}if(k==="F6"){e.preventDefault();I.fitView();return}
 if(k==="?"){helpDlg();return}
 var map={s:"search",e:"extrude",q:"presspull",f:"fillet",m:"move",h:"hole",i:"measure",l:"line",r:"rect",c:"circle",d:"dim"};
 var id=map[low];if(!id)return;e.preventDefault();
 if(id==="search"){searchDlg();return}
 if(id==="dim"){if(!S.sk){I.status("Sketch Dimension works inside a sketch. Press L, R or C to start one.");return}CMD.dim.run();panels();return}
 runCmd(id)}
/* ---------- search palette ---------- */
function allCmds(){var out=[];Object.keys(CMD).forEach(function(id){out.push({l:CMD[id].l,k:CMD[id].k,run:CMD[id].run})});return out.concat(EXTRA)}
function closePal(){var p=$(".ws-pal");if(p)p.remove()}
function searchDlg(){closePal();var p=document.createElement("div");p.className="ws-pal";p.innerHTML="<div class='pb'><input placeholder='Search commands (try: extrude, fillet, hole, view)' spellcheck='false'><div class='pl'></div></div>";$(".ws-view").appendChild(p);var inp=p.querySelector("input"),pl=p.querySelector(".pl"),sel=0,items=[];
 function draw(){var q=inp.value.trim().toLowerCase();items=allCmds().filter(function(c){return!q||c.l.toLowerCase().indexOf(q)>=0});if(sel>=items.length)sel=0;pl.innerHTML=items.map(function(c,i){return"<div class='pi"+(i===sel?" on":"")+"' data-i='"+i+"'><span>"+esc(c.l)+"</span><i>"+(c.k||"")+"</i></div>"}).join("")||"<div class='pi'>No match</div>"}
 function run(i){var c=items[i];closePal();if(c){c.run();panels()}}
 inp.addEventListener("input",function(){sel=0;draw()});
 inp.addEventListener("keydown",function(e){e.stopPropagation();if(e.key==="ArrowDown"){sel=Math.min(items.length-1,sel+1);draw();e.preventDefault()}else if(e.key==="ArrowUp"){sel=Math.max(0,sel-1);draw();e.preventDefault()}else if(e.key==="Enter"){e.preventDefault();run(sel)}else if(e.key==="Escape"){closePal()}});
 pl.addEventListener("click",function(e){var t=e.target.closest("[data-i]");if(t)run(+t.getAttribute("data-i"))});
 p.addEventListener("pointerdown",function(e){if(e.target===p)closePal()});draw();inp.focus()}
function helpDlg(){var o=$(".ws-help");if(o){o.remove();return}var rows=[["S","Search any command"],["L","Line (sketch)"],["R","2-point rectangle (sketch)"],["C","Circle (sketch)"],["D","Sketch dimension (edit sizes)"],["E","Extrude"],["Q","Press / Pull"],["F","Fillet"],["M","Move / Copy"],["H","Hole"],["I","Measure"],["Delete","Delete selected entity, feature or body"],["Esc","Cancel the current command"],["Enter","OK / finish line"],["Ctrl+Z","Undo"],["Ctrl+Y or Ctrl+Shift+Z","Redo"],["Home","Home view"],["F6","Fit view"],["?","This list"]];
 var mouse=[["Mouse wheel","Zoom (towards the cursor)"],["Middle drag","Pan"],["Shift + middle drag","Orbit"],["Left drag on empty space","Orbit (also Alt + left drag)"],["Right drag","Pan"],["ViewCube","Click a face to look from that side"],["Two fingers","Pinch zoom and pan (touch)"]];
 var d=document.createElement("div");d.className="ws-help";d.innerHTML="<div class='hb'><div class='ti'><b>KEYBOARD &amp; MOUSE</b><button data-x>&times;</button></div><div class='cols'><div><h4>Keys</h4>"+rows.map(function(r){return"<div class='kr'><kbd>"+esc(r[0])+"</kbd><span>"+esc(r[1])+"</span></div>"}).join("")+"</div><div><h4>Mouse</h4>"+mouse.map(function(r){return"<div class='kr'><kbd>"+esc(r[0])+"</kbd><span>"+esc(r[1])+"</span></div>"}).join("")+"<p class='fn'>These match Fusion's defaults for the tools that have a default key. Revolve, Box, Shell, Mirror, Pattern and Combine have no default key in Fusion, so use the ribbon or press S to search for them.</p></div></div></div>";
 d.addEventListener("click",function(e){if(e.target===d||e.target.hasAttribute("data-x"))d.remove()});$(".ws-view").appendChild(d)}
/* ---------- export ---------- */
var CRC=null;function crc32(u){if(!CRC){CRC=new Uint32Array(256);for(var n=0;n<256;n++){var c=n;for(var k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;CRC[n]=c>>>0}}var c2=0xFFFFFFFF;for(var i=0;i<u.length;i++)c2=CRC[(c2^u[i])&255]^(c2>>>8);return(c2^0xFFFFFFFF)>>>0}
function zip(files){var parts=[],cen=[],off=0,enc=new TextEncoder();files.forEach(function(f){var nm=enc.encode(f.name),crc=crc32(f.data),h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0,true);h.setUint16(8,0,true);h.setUint16(10,0,true);h.setUint16(12,0x21,true);h.setUint32(14,crc,true);h.setUint32(18,f.data.length,true);h.setUint32(22,f.data.length,true);h.setUint16(26,nm.length,true);h.setUint16(28,0,true);
 parts.push(new Uint8Array(h.buffer),nm,f.data);var c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(12,0,true);c.setUint16(14,0x21,true);c.setUint32(16,crc,true);c.setUint32(20,f.data.length,true);c.setUint32(24,f.data.length,true);c.setUint16(28,nm.length,true);c.setUint32(42,off,true);cen.push(new Uint8Array(c.buffer),nm);off+=30+nm.length+f.data.length});
 var csz=0;cen.forEach(function(a){csz+=a.length});var e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,csz,true);e.setUint32(16,off,true);return new Blob(parts.concat(cen,[new Uint8Array(e.buffer)]),{type:"application/zip"})}
async function saveFile(name,data){try{var dl=null;try{dl=await claude.use("downloads")}catch(x){dl=null}
 if(dl){await dl.save({filename:name,data:data});I.status("Saved "+name);return true}}catch(e){I.status("Download blocked: "+(e&&e.message||e));}
 try{var b=data instanceof Blob?data:new Blob([data]),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){a.remove();URL.revokeObjectURL(a.href)},2000);I.status("Download started: "+name);return true}catch(e2){I.status("Downloads are not available in this view.");return false}}
function stlBytes(){var bs=S.scene?S.scene.bodies.filter(function(b){return!S.hidden["b:"+b.id]}):[];if(!bs.length)return null;var bb=I.sceneBB(),ext=Math.max(bb[1][0]-bb[0][0],bb[1][1]-bb[0][1],bb[1][2]-bb[0][2]);var h=Math.max(ext/170,0.12);
 var ms=bs.map(function(b){return C.meshBody(b.sdf,b.bb,h,false)}),n=0;ms.forEach(function(m){n+=m.n/3});var buf=new ArrayBuffer(84+n*50),dv=new DataView(buf);var hdr="Auto 3D Workshop STL (mm)";for(var i=0;i<hdr.length;i++)dv.setUint8(i,hdr.charCodeAt(i));dv.setUint32(80,n,true);var o=84;
 ms.forEach(function(m){var p=m.pos;for(var t=0;t<m.n/3;t++){var a=t*9,ux=p[a+3]-p[a],uy=p[a+4]-p[a+1],uz=p[a+5]-p[a+2],vx=p[a+6]-p[a],vy=p[a+7]-p[a+1],vz=p[a+8]-p[a+2];var nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,l=Math.sqrt(nx*nx+ny*ny+nz*nz)||1;dv.setFloat32(o,nx/l,true);dv.setFloat32(o+4,ny/l,true);dv.setFloat32(o+8,nz/l,true);for(var q=0;q<9;q++)dv.setFloat32(o+12+q*4,p[a+q],true);dv.setUint16(o+48,0,true);o+=50}});
 return{bytes:new Uint8Array(buf),tris:n}}
function exportSTL(){if(S.sk)U.finishSketch();var r=stlBytes();if(!r){I.status("Nothing to export: make a body first.");return}I.status("Building STL ("+Math.round(r.tris/1000)+"k triangles)...");
 var name=(S.doc.name||"model").replace(/[^A-Za-z0-9_-]+/g,"_");var z=zip([{name:name+".stl",data:r.bytes}]);saveFile(name+"-stl.zip",z).then(function(ok){if(ok)I.status("STL saved inside a .zip (unzip it to get the .stl for your slicer or CAM software).")})}
function exportJSON(){var name=(S.doc.name||"model").replace(/[^A-Za-z0-9_-]+/g,"_");saveFile(name+".json",JSON.stringify(S.doc,null,1))}
function exportSVG(){var sks=S.scene?S.scene.sketches:[];if(!sks.length){I.status("No sketch to export.");return}var sk=sks.filter(function(s){return s.id===S.sel.feat})[0]||(S.sk&&sks.filter(function(s){return s.id===S.sk.id})[0])||sks[sks.length-1];
 var xs=[],P=[];sk.evEnts.forEach(function(e){if(e.t==="rect"){P.push("M"+e.x+" "+(-e.y)+"h"+e.w+"v"+(-e.h)+"h"+(-e.w)+"z");xs.push([e.x,-e.y,e.x+e.w,-e.y-e.h])}else if(e.t==="circ"){var r=Math.abs(e.d)/2;P.push("M"+(e.cx-r)+" "+(-e.cy)+"a"+r+" "+r+" 0 1 0 "+(2*r)+" 0a"+r+" "+r+" 0 1 0 "+(-2*r)+" 0z");xs.push([e.cx-r,-e.cy-r,e.cx+r,-e.cy+r])}else{P.push("M"+e.pts.map(function(q){return q[0]+" "+(-q[1])}).join("L")+(e.closed?"z":""));e.pts.forEach(function(q){xs.push([q[0],-q[1],q[0],-q[1]])})}});
 var x0=Math.min.apply(0,xs.map(function(a){return Math.min(a[0],a[2])})),x1=Math.max.apply(0,xs.map(function(a){return Math.max(a[0],a[2])})),y0=Math.min.apply(0,xs.map(function(a){return Math.min(a[1],a[3])})),y1=Math.max.apply(0,xs.map(function(a){return Math.max(a[1],a[3])}));var m=2;
 var svg="<?xml version='1.0' encoding='UTF-8'?>\n<svg xmlns='http://www.w3.org/2000/svg' width='"+(x1-x0+2*m)+"mm' height='"+(y1-y0+2*m)+"mm' viewBox='"+(x0-m)+" "+(y0-m)+" "+(x1-x0+2*m)+" "+(y1-y0+2*m)+"'>\n<path d='"+P.join(" ")+"' fill='none' stroke='#ff0000' stroke-width='0.1'/>\n</svg>\n";
 saveFile((sk.name||"sketch").replace(/[^A-Za-z0-9_-]+/g,"_")+".svg",svg).then(function(ok){if(ok)I.status("Sketch exported as SVG in millimetres (for laser cutters and vinyl cutters).")})}
function importFile(f){if(!f)return;var r=new FileReader();r.onload=function(){try{var d=JSON.parse(r.result);if(!d||!Array.isArray(d.features))throw new Error("Not a workshop project");I.pushUndo();d.params=d.params||[];d.meta=d.meta||{};d.act=Math.min(d.features.length,d.act==null?d.features.length:d.act);d.nid=d.nid||1000;S.doc=d;S.cache={};S.meshes={};S.hidden={};S.sel={body:null,feat:null,ent:null};if(S.sk)S.sk=null;I.rebuild();I.fitView();panels();I.status("Project opened.")}catch(e){I.status("Could not open file: "+e.message)}};r.readAsText(f)}
/* ---------- mount ---------- */
var CSS="";
function mount(){
 var top=document.querySelector(".dt-bar");var tp=top?Math.max(0,Math.round(top.getBoundingClientRect().bottom)):56;
 if(mounted){wrap.style.top=tp+"px";return}
 if(!document.getElementById("ws-css")){var st=document.createElement("style");st.id="ws-css";st.textContent=window.WS_CSS||"";document.head.appendChild(st)}
 wrap=document.createElement("div");wrap.className="ws";wrap.style.top=tp+"px";
 wrap.innerHTML="<div class='ws-bar'><button class='bk' data-act='back' aria-label='Back to Fusion' title='Back to Fusion'>&larr;<span class='bkt'> Back</span></button><b class='lg'>3D WORKSHOP</b><span class='dn'><input class='ws-name' value='"+esc(S.doc.name||"Untitled")+"' spellcheck='false' aria-label='Document name'></span><span class='sp'></span>"
 +"<button class='ib' data-act='left' title='Show or hide the browser'>&#9776;</button><button class='ib' data-act='undo' title='Undo (Ctrl+Z)'>&#8630;</button><button class='ib' data-act='redo' title='Redo (Ctrl+Y)'>&#8631;</button><button class='ib' data-act='search' title='Search commands (S)'>"+ico("search")+"</button>"
 +"<span class='dd'><button class='ib txt' data-act='file' aria-haspopup='true'>File &#9662;</button><span class='dm'><button data-act='save'>Save project (.json)</button><button data-act='open'>Open project (.json)</button><button data-act='stl'>Export STL (zip)</button><button data-act='svg'>Export sketch SVG</button></span></span><button class='ib' data-act='help' title='Keyboard shortcuts (?)'>"+ico("help")+"</button></div>"
 +"<div class='ws-rib'></div><div class='ws-body'><div class='ws-left'><div class='ws-browser'></div><div class='ws-props'></div></div><div class='ws-view'><canvas class='ws-gl'></canvas><canvas class='ws-ov' tabindex='0'></canvas>"
 +"<div class='ws-nav'><button data-view='home' title='Home view'>"+ico("home")+"</button><button data-view='fit' title='Fit (F6)'>"+ico("fit")+"</button><button data-view='zoomin' title='Zoom in'>+</button><button data-view='zoomout' title='Zoom out'>&minus;</button><button data-view='front'>F</button><button data-view='top'>T</button><button data-view='right'>R</button></div></div></div>"
 +"<div class='ws-tl'></div><div class='ws-sb'><span class='ws-status'></span><span class='ws-info'></span></div><input type='file' class='ws-file' accept='.json,application/json' hidden>";
 document.body.appendChild(wrap);I.setRoot(wrap);
 var ok=false;try{ok=I.initGL()}catch(e){ok=false;S.glerr=e.message}
 if(!ok){$(".ws-view").insertAdjacentHTML("beforeend","<div class='ws-nogl'><b>3D graphics are not available</b><p>This workshop needs WebGL. Try a recent version of Chrome, Edge, Firefox or Safari with hardware acceleration turned on.</p></div>")}
 U.bindInput($(".ws-ov"));
 wrap.addEventListener("click",onClickRoot);wrap.addEventListener("dblclick",onDbl);
 $(".ws-file").addEventListener("change",function(e){importFile(e.target.files[0]);e.target.value=""});
 $(".ws-name").addEventListener("input",function(e){S.doc.name=e.target.value;I.persist()});$(".ws-name").addEventListener("keydown",function(e){e.stopPropagation();if(e.key==="Enter")e.target.blur()});
 keyH=onKey;window.addEventListener("keydown",keyH);
 resH=function(){var tp2=document.querySelector(".dt-bar");wrap.style.top=Math.max(0,Math.round(tp2?tp2.getBoundingClientRect().bottom:56))+"px";I.resize()};window.addEventListener("resize",resH);
 mounted=true;
 var saved=null;try{saved=localStorage.getItem("auto-ws-doc")}catch(e){}
 var loaded=false;if(saved){try{var d=JSON.parse(saved);if(d&&Array.isArray(d.features)&&d.features.length){S.doc=d;loaded=true}}catch(e){}}
 if(!loaded){S.doc=U.EXAMPLES.stand.doc();S.doc.name="Phone stand"}
 $(".ws-name").value=S.doc.name||"Untitled";
 S.cache={};S.meshes={};I.resize();I.rebuild();
 var bb=I.sceneBB();if(bb){I.fitView()}
 panels();I.status(loaded?"Welcome back. Your last model was restored.":"Phone stand loaded. Press S to search commands, ? for shortcuts, or open the Examples list on the left.");
 I.loop(performance.now());
 if(typeof ResizeObserver!=="undefined"){var ro=new ResizeObserver(function(){I.resize()});ro.observe($(".ws-view"))}
}
function unmount(){if(!mounted)return;mounted=false;I.stopLoop();window.removeEventListener("keydown",keyH);window.removeEventListener("resize",resH);if(playT){clearInterval(playT);playT=null}if(S.sk){try{U.finishSketch()}catch(e){}}wrap.remove();wrap=null;S.pick=null;S.dlg=null;S.D=null;S.measure=null;I.setRoot2&&0}
window.WS={mount:mount,unmount:unmount,isMounted:function(){return mounted},onBack:null};
})();

;window.WS_CSS=`
.ws{position:fixed;left:0;right:0;bottom:0;z-index:40;display:flex;flex-direction:column;background:#0b1a2e;color:#d9e6fb;font:13px/1.35 Geist,system-ui,sans-serif;user-select:none;-webkit-user-select:none}
.ws *{box-sizing:border-box}
.ws button{font:inherit;color:inherit;cursor:pointer}
.ws-bar{display:flex;align-items:center;gap:6px;padding:6px 10px;background:#0f2138;border-bottom:1px solid #2a4465;flex:none}
.ws-bar .bk{white-space:nowrap;background:#1a3354;border:1px solid #3b5a84;border-radius:8px;padding:5px 10px}
.ws-bar .bk:hover{border-color:#7ea6ff}
.ws-bar .lg{font:700 12px Geist,system-ui,sans-serif;letter-spacing:.12em;color:#cfe0fb;white-space:nowrap}
.ws-bar .sp{flex:1}
.ws-bar .dn input{background:#0a1a2f;border:1px solid #2a4465;border-radius:6px;color:#e5eefc;padding:4px 8px;width:150px;font:inherit}
.ws-bar .ib{background:#1a3354;border:1px solid #2f4c72;border-radius:8px;min-width:32px;height:30px;display:inline-flex;align-items:center;justify-content:center;padding:0 7px}
.ws-bar .ib svg{width:18px;height:18px}
.ws-bar .ib:hover{border-color:#7ea6ff}
.ws-bar .dd{position:relative}
.ws-bar .dm{display:none;position:absolute;right:0;top:34px;background:#132944;border:1px solid #3b5a84;border-radius:10px;padding:5px;min-width:200px;z-index:60;box-shadow:0 12px 30px #000a}
.ws-bar .dd.open .dm{display:block}
.ws-bar .dd .dm:before{content:'';position:absolute;left:0;right:0;top:-8px;height:8px}
.ws-bar .dm button{display:block;width:100%;text-align:left;background:none;border:0;padding:7px 10px;border-radius:6px}
.ws-bar .dm button:hover{background:#22406a}
.ws-rib{flex:none;background:#122742;border-bottom:1px solid #2a4465;overflow-x:auto;overflow-y:hidden;white-space:nowrap}
.ws-rib .tabs{display:flex;gap:2px;padding:4px 8px 0}
.ws-rib .tab{background:none;border:0;border-bottom:2px solid transparent;padding:3px 12px;font-weight:600;letter-spacing:.08em;font-size:11px;color:#b3c5dd}
.ws-rib .tab.on{color:#cfe0fb;border-bottom-color:#7ea6ff}.ws-rib .tab.ctx.on{color:#ffb27d;border-bottom-color:#ffb27d}
.ws-rib .groups{display:flex;padding:4px 8px 4px;gap:0}
.ws-rib .grp{padding:0 10px;border-right:1px solid #2a4465;display:flex;flex-direction:column}
.ws-rib .btns{display:flex;gap:2px}
.ws-rib .gl{font-size:10px;letter-spacing:.1em;color:#93abca;text-align:center;margin-top:2px}
.ws-rib .rb{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;background:none;border:1px solid transparent;border-radius:8px;padding:4px 7px 3px;min-width:56px;color:#cfe0fb}
.ws-rib .rb svg{color:#a9c9ee}
.ws-rib .rb span{font-size:11px;white-space:nowrap}
.ws-rib .rb i{position:absolute;top:1px;right:3px;font:600 9px GeistMono,monospace;color:#ffb27d;font-style:normal}
.ws-rib .rb:hover{background:#1c3659;border-color:#3b5a84}
.ws-rib .rb.on{background:#24508c;border-color:#7ea6ff}
.ws-rib .rb.fin{background:#0f3b2c;border-color:#1f8f6a}.ws-rib .rb.fin svg{color:#34d399}
.ws-body{flex:1;display:flex;min-height:0;position:relative}
.ws-left{width:224px;flex:none;transition:width .28s cubic-bezier(.4,0,.2,1),opacity .22s ease,border-color .28s;display:flex;flex-direction:column;background:#10233c;border-right:1px solid #2a4465;overflow:hidden}
.ws-browser{flex:1;overflow:auto;padding:4px 0}
.ws-props{flex:none;border-top:1px solid #2a4465;padding:4px 0 6px;max-height:42%;overflow:auto}
.ws .bh{font:700 10px Geist,system-ui,sans-serif;letter-spacing:.14em;color:#93abca;padding:6px 10px}
.ws .bg{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#a3b8d4;padding:8px 10px 2px}
.ws .bi{display:flex;align-items:center;gap:6px;padding:3px 10px 3px 18px;cursor:pointer}
.ws .bi:hover{background:#1a3354}.ws .ws .bi.sel{background:#24508c}.ws .ws .bi.act{outline:1px solid #ffb27d;outline-offset:-1px}
.ws .bi.dim{color:#93abca;cursor:default}.ws .bi.dim:hover{background:none}
.ws .bi .nm{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ws .bi .vl{color:#ffb27d;font:11px GeistMono,monospace}
.ws .bi.ex .nm{color:#a9c9ee}
.ws .bi .sw{width:11px;height:11px;border-radius:3px;border:1px solid #fff4}
.ws .eye{display:inline-block;width:14px;height:9px;border:1.5px solid #5b7399;border-radius:50%;position:relative}
.ws .eye.on{border-color:#cfe0fb}.ws .eye.on:after{content:"";position:absolute;left:3px;top:1px;width:5px;height:5px;border-radius:50%;background:#cfe0fb}
.ws .ey{cursor:pointer;padding:2px}
.ws .pr2{display:flex;align-items:center;gap:8px;padding:2px 10px;font-size:12px}
.ws .pr2 label{width:56px;color:#a3b8d4}
.ws .pr2 select{flex:1;background:#0a1a2f;border:1px solid #2a4465;color:#e5eefc;border-radius:5px;padding:2px;font:inherit;min-width:0}
.ws .sws{display:flex;gap:4px;flex-wrap:wrap}.ws .swb{width:16px;height:16px;border-radius:4px;border:1px solid #fff5;cursor:pointer}.ws .swb.on{outline:2px solid #7ea6ff}
.ws .note{padding:4px 10px;color:#93abca;font-size:11px}
.ws-view{flex:1;position:relative;min-width:0;overflow:hidden;background:#0c1c31}
.ws-gl,.ws-ov{position:absolute;left:0;top:0}
.ws-ov{cursor:crosshair;outline:none}
.ws-nav{position:absolute;right:10px;bottom:12px;display:flex;gap:4px;background:#0f2138e6;border:1px solid #2f4c72;border-radius:10px;padding:4px}
.ws-nav button{min-width:30px;height:28px;background:none;border:0;border-radius:6px;color:#9fd8ee;font-weight:700}
.ws-nav button:hover{background:#22406a}.ws-nav svg{width:17px;height:17px}
.ws-dlg{position:absolute;left:10px;top:10px;width:300px;max-height:calc(100% - 20px);overflow:auto;background:#132944f2;border:1px solid #3b5a84;border-radius:12px;box-shadow:0 16px 40px #000b;z-index:20;padding-bottom:8px;user-select:text;-webkit-user-select:text}
.ws-dlg.wide{width:380px}
.ws-dlg .ti{display:flex;justify-content:space-between;align-items:center;padding:8px 12px;border-bottom:1px solid #2a4465;font:700 11px Geist,system-ui,sans-serif;letter-spacing:.12em;color:#cfe0fb}
.ws-dlg .ti span{font:11px Geist,system-ui;color:#93abca;letter-spacing:0}
.ws-dlg .fr{display:flex;align-items:center;gap:6px;padding:4px 12px}
.ws-dlg .fr label{width:104px;color:#9fb3d6;font-size:12px;flex:none}
.ws-dlg input[type=text],.ws-dlg input:not([type]),.ws-dlg select,.ws-dlg textarea{flex:1;min-width:0;background:#0a1a2f;border:1px solid #3b5a84;color:#e5eefc;border-radius:6px;padding:4px 7px;font:12px GeistMono,monospace}
.ws-dlg textarea{width:100%}
.ws-dlg input:focus,.ws-dlg select:focus,.ws-dlg textarea:focus{outline:none;border-color:#7ea6ff}
.ws-dlg input.bad{border-color:#fb7185;background:#2b1220}
.ws-dlg .u{color:#93abca;font-size:11px;width:26px}.ws-dlg .ev{color:#ffb27d;font:10px GeistMono,monospace;min-width:0}
.ws-dlg .pill{background:#1c3659;border:1px solid #3b5a84;border-radius:99px;padding:2px 9px;font-size:11px;color:#cfe0fb;flex:1}
.ws-dlg .mini{background:#1c3659;border:1px solid #3b5a84;border-radius:6px;padding:1px 8px}
.ws-dlg .err{color:#fb7185;padding:2px 12px;font-size:12px;min-height:0}
.ws-dlg .hint{color:#a3b8d4;padding:4px 12px;font-size:11px}
.ws-dlg .bt{display:flex;gap:8px;padding:8px 12px 2px;justify-content:flex-end}
.ws-dlg .bt button{background:#1c3659;border:1px solid #3b5a84;border-radius:8px;padding:5px 16px}
.ws-dlg .bt .ok{background:#2459d6;border-color:#7ea6ff;font-weight:600}
.ws-dlg .bt .warn{margin-right:auto;border-color:#7a2f43;color:#fda4af}
.ws-dlg .ptab{padding:6px 12px}.ws-dlg .pr{display:flex;gap:6px;align-items:center;margin-bottom:5px}.ws-dlg .pr input{flex:1;min-width:0}.ws-dlg .pr input:first-child{flex:.6}.ws-dlg .pr .ev{width:50px;text-align:right}
.ws-tl{flex:none;display:flex;align-items:center;gap:8px;padding:5px 10px;background:#0f2138;border-top:1px solid #2a4465;overflow-x:auto;min-height:44px}
.ws-tl .tlc{display:flex;gap:3px;flex:none}.ws-tl .tlc button{background:#1a3354;border:1px solid #2f4c72;border-radius:6px;min-width:28px;height:28px;font-size:12px}
.ws-tl .tlc button:hover{border-color:#7ea6ff}
.ws-tl .tlr{display:flex;align-items:center;gap:4px;white-space:nowrap}
.ws .chip{display:inline-flex;align-items:center;gap:6px;background:#1a3354;border:1px solid #3b5a84;border-radius:8px;padding:3px 9px 3px 4px;font-size:12px}
.ws .chip b{display:inline-flex;width:20px;height:20px;border-radius:5px;background:#2459d6;color:#e8fbff;align-items:center;justify-content:center;font:700 11px Geist,system-ui,sans-serif}
.ws .chip.sel{border-color:#7ea6ff;background:#24508c}.ws .chip.off{opacity:.4}.ws .chip.bad{border-color:#fb7185;background:#2b1220}.ws .chip.bad b{background:#9f1239}.ws .chip.act{border-color:#ffb27d}
.ws .mk{width:4px;height:26px;border-radius:2px;background:#ffb27d;margin:0 2px;flex:none}
.ws .tlh{color:#93abca;font-size:12px}
.ws-sb{flex:none;display:flex;justify-content:space-between;gap:12px;padding:3px 10px;background:#0b1a2e;border-top:1px solid #2a4465;font-size:12px;color:#9fb3d6}
.ws-info{color:#93abca;font:11px GeistMono,monospace;white-space:nowrap}
.ws-status{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ws-pal{position:absolute;inset:0;z-index:30;display:flex;justify-content:center;align-items:flex-start;padding-top:60px;background:#0007}
.ws-pal .pb{width:min(460px,92%);background:#132944;border:1px solid #3b5a84;border-radius:12px;overflow:hidden;box-shadow:0 20px 50px #000c}
.ws-pal input{width:100%;background:#0a1a2f;border:0;border-bottom:1px solid #3b5a84;color:#e5eefc;padding:12px 14px;font:14px Geist,system-ui;outline:none}
.ws-pal .pl{max-height:300px;overflow:auto}.ws-pal .pi{display:flex;justify-content:space-between;padding:7px 14px;cursor:pointer}.ws-pal .pi.on,.ws-pal .pi:hover{background:#24508c}.ws-pal .pi i{color:#ffb27d;font:11px GeistMono,monospace;font-style:normal}
.ws-help{position:absolute;inset:0;z-index:30;background:#000a;display:flex;align-items:center;justify-content:center;padding:12px}
.ws-help .hb{background:#132944;border:1px solid #3b5a84;border-radius:14px;max-width:760px;width:100%;max-height:100%;overflow:auto;padding-bottom:12px}
.ws-help .ti{display:flex;justify-content:space-between;padding:10px 16px;border-bottom:1px solid #2a4465;font:700 12px Geist,system-ui,sans-serif;letter-spacing:.12em;color:#cfe0fb}
.ws-help .ti button{background:none;border:0;font-size:20px;line-height:1}
.ws-help .cols{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:8px 16px}
.ws-help h4{margin:6px 0;color:#a3b8d4;font-size:11px;letter-spacing:.1em;text-transform:uppercase}
.ws-help .kr{display:flex;gap:10px;padding:2px 0;align-items:baseline}.ws-help kbd{background:#1c3659;border:1px solid #3b5a84;border-radius:5px;padding:0 6px;font:11px GeistMono,monospace;color:#ffb27d;min-width:26px;text-align:center;white-space:nowrap}
.ws-help .fn{color:#a3b8d4;font-size:12px}
.ws-nogl{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;background:#0c1c31}
.ws.hideleft .ws-left{width:0;opacity:0;border-right-color:transparent;pointer-events:none}
@media (max-width:820px){
 .ws.hideleft .ws-left{width:230px;opacity:1;pointer-events:auto}
 .ws-left{position:absolute;left:0;top:0;bottom:0;z-index:25;transform:translateX(-100%);transition:transform .28s cubic-bezier(.4,0,.2,1);width:230px}
 .ws.showleft .ws-left{transform:none}
 .ws-bar .lg{display:none}.ws-bar .dn input{width:90px}
 .ws-dlg{width:min(300px,calc(100% - 20px));top:auto;bottom:10px;max-height:60%}
 .ws-help .cols{grid-template-columns:1fr}
 .ws-rib .rb{min-width:48px;padding:3px 4px}
}
@media (min-width:960px){.ws{left:var(--rail,92px)}}
@media (max-width:959px){.ws{bottom:calc(var(--tab,62px) + env(safe-area-inset-bottom,0px))}}
@media (max-width:820px){.ws-bar{padding:6px;gap:5px;overflow:visible}.ws-bar .ib,.ws-bar .bk{min-height:40px;min-width:40px}.ws-bar .dn input{width:100%;min-height:40px;font-size:16px}.ws-bar .dn{flex:1;min-width:0}.ws-bar .sp,.ws-bar .bkt{display:none}.ws-info{display:none}}
`;

