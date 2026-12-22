(function(){
var D2R=Math.PI/180;
function f1(v){return Math.round(v*10)/10}
function pt(cx,cy,r,a){return [cx+r*Math.cos(a*D2R),cy-r*Math.sin(a*D2R)]}
function ang(cx,cy,px,py){return Math.atan2(cy-py,px-cx)/D2R}
function inter(a,ra,b,rb){var dx=b[0]-a[0],dy=b[1]-a[1],d=Math.sqrt(dx*dx+dy*dy),l=(ra*ra-rb*rb+d*d)/(2*d),h=Math.sqrt(Math.max(0,ra*ra-l*l)),mx=a[0]+l*dx/d,my=a[1]+l*dy/d;return [[mx+h*dy/d,my-h*dx/d],[mx-h*dy/d,my+h*dx/d]]}
function E(s,k,f,o){return {s:s,k:k,f:f,o:o||0,d:0}}
function Lx(s,k,x1,y1,x2,y2,d,dash){var e=E(s,k,function(c,dl){return "<line class='cn "+(dash?"cf ":"")+c+"' x1='"+f1(x1)+"' y1='"+f1(y1)+"' x2='"+f1(x2)+"' y2='"+f1(y2)+"' pathLength='1' style='--d:"+dl+"s'"+(dash?" stroke-dasharray='5 4'":"")+"/>"});e.d=d||0;return e}
function Ar(s,k,cx,cy,r,a0,a1,d){var p0=pt(cx,cy,r,a0),p1=pt(cx,cy,r,a1);var e=E(s,k,function(c,dl){return "<path class='cn "+c+"' d='M"+f1(p0[0])+","+f1(p0[1])+" A"+r+","+r+" 0 "+(Math.abs(a1-a0)>180?1:0)+" 0 "+f1(p1[0])+","+f1(p1[1])+"' pathLength='1' style='--d:"+dl+"s'/>"});e.d=d||0;return e}
function AA(s,k,c,r,q,span,d){var a=ang(c[0],c[1],q[0],q[1]);return Ar(s,k,c[0],c[1],r,a-span/2,a+span/2,d)}
function Ci(s,k,cx,cy,r,d){var e=E(s,k,function(c,dl){return "<circle class='cn "+c+"' cx='"+f1(cx)+"' cy='"+f1(cy)+"' r='"+r+"' pathLength='1' style='--d:"+dl+"s;transform:rotate(-90deg);transform-origin:"+f1(cx)+"px "+f1(cy)+"px'/>"});e.d=d||0;return e}
function Pg(s,k,pts,d,close){var e=E(s,k,function(c,dl){return "<path class='cn "+c+"' d='M"+pts.map(function(p){return f1(p[0])+","+f1(p[1])}).join(" L")+(close?" Z":"")+"' pathLength='1' style='--d:"+dl+"s' stroke-linejoin='round'/>"});e.d=d||0;return e}
function Pt(s,x,y,lab,dx,dy,d){var e=E(s,"p",function(c,dl){return "<g class='cpt "+(c.indexOf("new")>=0?"cf new":"")+"' style='--d:"+dl+"s'><circle cx='"+f1(x)+"' cy='"+f1(y)+"' r='3.6'/>"+(lab?"<text x='"+f1(x+(dx||0))+"' y='"+f1(y+(dy||0))+"' text-anchor='middle'>"+lab+"</text>":"")+"</g>"});e.d=d||0;return e}
function Tx(s,x,y,t,anc,d,col){var e=E(s,"t",function(c,dl){return "<text class='cap ctx "+(c.indexOf("new")>=0?"cf new":"")+"' x='"+f1(x)+"' y='"+f1(y)+"' text-anchor='"+(anc||"middle")+"' style='--d:"+dl+"s"+(col?";fill:"+col:"")+"'>"+t+"</text>"});e.d=d||0;if(y>=250)e.o=1;return e}
function Pv(s,x,y,d){var e=E(s,"v",function(c,dl){return "<g class='cpv' style='--d:"+dl+"s'><circle cx='"+f1(x)+"' cy='"+f1(y)+"' r='9'/><circle cx='"+f1(x)+"' cy='"+f1(y)+"' r='2.5' class='cd'/></g>"},1);e.d=d||0;return e}
function RA(s,p,u,v,sz,d){var a=[p[0]+u[0]*sz,p[1]+u[1]*sz],b=[a[0]+v[0]*sz,a[1]+v[1]*sz],c=[p[0]+v[0]*sz,p[1]+v[1]*sz];return Pg(s,"c",[a,b,c],d)}

// ---------- 602 ----------
function bisLine(){var A=[100,135],B=[380,135],r=160,X=[240,135-Math.sqrt(r*r-140*140)],Y=[240,135+Math.sqrt(r*r-140*140)];
return {n:"Bisect a line",steps:[
{t:"Start with line AB",d:"Draw the line you want to cut in half and label its ends A and B."},
{t:"Arcs from A",d:"Open the compasses to more than half of AB. Put the point on A and draw an arc above the line and one below it."},
{t:"Arcs from B",d:"Keep the compasses at exactly the same setting. Put the point on B and draw arcs that cross the first two."},
{t:"Join the crossings",d:"Join the two crossing points with a ruler. This line cuts AB in half at a right angle, so M is the middle."}],
els:[Lx(0,"g",A[0],A[1],B[0],B[1]),Pt(0,A[0],A[1],"A",0,24),Pt(0,B[0],B[1],"B",0,24),
Pv(1,A[0],A[1]),Ar(1,"c",A[0],A[1],r,14,44,.2),Ar(1,"c",A[0],A[1],r,-44,-14,.9),
Pv(2,B[0],B[1]),Ar(2,"c",B[0],B[1],r,136,166,.2),Ar(2,"c",B[0],B[1],r,-166,-136,.9),
Pt(3,X[0],X[1],"X",14,4),Pt(3,Y[0],Y[1],"Y",14,4),Lx(3,"r",X[0],X[1]-14,Y[0],Y[1]+14,0),Pt(3,240,135,"M",14,-8,.9),RA(3,[240,135],[-1,0],[0,-1],12,.9),Tx(3,240,258,"AM = MB, and the line is at 90°","middle",1.1)]}}
function bisAngle(){var O=[110,205],a2=55,P1=[200,205],P2=pt(110,205,90,a2),X=(function(){var q=inter(P1,75,P2,75);return q[0][0]>q[1][0]?q[0]:q[1]})(),Z=pt(110,205,235,ang(110,205,X[0],X[1]));
return {n:"Bisect an angle",steps:[
{t:"Start with the angle",d:"Draw the two arms of the angle from the point O."},
{t:"Arc across both arms",d:"Put the compass point on O and draw an arc that cuts both arms. Label the cuts P and Q."},
{t:"Two equal arcs",d:"Put the point on P and draw an arc inside the angle, then do the same from Q with the same setting so the arcs cross at X."},
{t:"Draw the bisector",d:"Draw a line from O through X. It cuts the angle into two equal angles."}],
els:[Lx(0,"g",O[0],O[1],410,205),Lx(0,"g",O[0],O[1],pt(110,205,235,a2)[0],pt(110,205,235,a2)[1],.2),Pt(0,O[0],O[1],"O",-14,16),
Pv(1,O[0],O[1]),Ar(1,"c",O[0],O[1],90,0,a2,.2),Pt(1,P1[0],P1[1],"P",0,22,.9),Pt(1,P2[0],P2[1],"Q",-16,-4,.9),
Pv(2,P1[0],P1[1]),AA(2,"c",P1,75,X,34,.2),Pv(2,P2[0],P2[1],0),AA(2,"c",P2,75,X,34,.9),Pt(2,X[0],X[1],"X",12,-8,1.6),
Lx(3,"r",O[0],O[1],Z[0],Z[1]),Ar(3,"c",O[0],O[1],50,0,a2/2,.8),Ar(3,"c",O[0],O[1],58,a2/2,a2,.8),Tx(3,250,196,"α","middle",1.3,"#d2552f"),Tx(3,235,168,"α","middle",1.3,"#d2552f")]}}
function hexagon(){var O=[240,135],R=105,els=[],V=function(a){return pt(240,135,R,a)},names="ABCDEF";
els.push(Ci(0,"g",O[0],O[1],R),Pt(0,O[0],O[1],"O",0,18),Pt(0,V(0)[0],V(0)[1],"A",14,4,1.1),Tx(0,240,262,"The compass setting stays equal to the radius OA","middle",1.2));
els.push(Pv(1,V(0)[0],V(0)[1]),AA(1,"c",V(0),R,V(60),26,.2),AA(1,"c",V(0),R,V(-60),26,.9),Pt(1,V(60)[0],V(60)[1],"B",8,-10,.8),Pt(1,V(-60)[0],V(-60)[1],"F",8,18,1.5));
[[60,120,"C"],[120,180,"D"],[180,240,"E"]].forEach(function(q,i){els.push(AA(2,"c",V(q[0]),R,V(q[1]),26,i*1.0+.2),Pt(2,V(q[1])[0],V(q[1])[1],q[2],q[1]===180?-14:(q[1]===120?-8:-8),q[1]===240?20:-10,i*1.0+.9))});
els.push(Pg(3,"r",[0,60,120,180,240,300].map(V),0,1),Tx(3,240,262,"Each side is equal to the radius. Check with the compasses.","middle",1.1));
return {n:"Regular hexagon",steps:[
{t:"Draw the circle",d:"Draw a circle with centre O. Mark a starting point A on the circle."},
{t:"Step from A",d:"Keep the compasses at the radius. Put the point on A and mark the circle on each side, to find B and F."},
{t:"Step around",d:"Move the point to B, then C, then D, and mark the circle each time. You get six equally spaced points."},
{t:"Join the points",d:"Join the six points in order with a ruler to make the regular hexagon."}],els:els}}
function octagon(){var O=[240,135],R=105,els=[],ends=[[R,0],[0,R],[-R,0],[0,-R]].map(function(q){return [240+q[0],135-q[1]]}),rho=R*.78,X=[];
ends.forEach(function(a,i){var b=ends[(i+1)%4],q=inter(a,rho,b,rho),d0=Math.hypot(q[0][0]-240,q[0][1]-135),d1=Math.hypot(q[1][0]-240,q[1][1]-135);X.push(d0<d1?q[0]:q[1])});
els.push(Ci(0,"g",O[0],O[1],R),Pt(0,O[0],O[1],"O",12,18),Tx(0,240,262,"Eight equal sides for an octagon","middle",1.0));
els.push(Lx(1,"c",240-R-8,135,240+R+8,135,.1),Lx(1,"c",240,135-R-8,240,135+R+8,.8));
ends.forEach(function(a,i){var b=ends[(i+1)%4];els.push(Pv(2,a[0],a[1],i*.9),AA(2,"c",a,rho,X[i],34,i*.9+.1),AA(2,"c",b,rho,X[i],34,i*.9+.5))});
var dp=function(x){return pt(240,135,R+8,ang(240,135,x[0],x[1]))},m=function(x){return [480-dp(x)[0],270-dp(x)[1]]};
els.push(Lx(3,"c",dp(X[0])[0],dp(X[0])[1],m(X[0])[0],m(X[0])[1],.1),Lx(3,"c",dp(X[1])[0],dp(X[1])[1],m(X[1])[0],m(X[1])[1],.9));
var v=[0,45,90,135,180,225,270,315].map(function(a){return pt(240,135,R,a)});
v.forEach(function(p,i){els.push(Pt(3,p[0],p[1],"",0,0,.8+i*.08))});
els.push(Pg(4,"r",v,0,1),Tx(4,240,262,"Join the eight points in order","middle",.9));
return {n:"Regular octagon",steps:[
{t:"Draw the circle",d:"Draw a circle with centre O."},
{t:"Two diameters",d:"Draw a horizontal and a vertical diameter. They meet at 90° and cut the circle at four points."},
{t:"Bisect the right angles",d:"From the ends of each pair of neighbouring diameters, draw equal arcs that cross inside each right angle."},
{t:"Draw two diagonals",d:"Draw a line from O through each crossing. These lines cut the circle at four more points."},
{t:"Join the points",d:"Join the eight points in order with a ruler to make the regular octagon."}],els:els}}
function divLine(){var A=[80,215],B=[400,215],a=38,st=55,els=[],P=[];for(var i=0;i<=5;i++)P.push(pt(80,215,st*i,a));
P[0]=[80,215];P[0][1]=215;
els.push(Lx(0,"g",A[0],A[1],B[0],B[1]),Pt(0,A[0],A[1],"A",0,22),Pt(0,B[0],B[1],"B",0,22),Tx(0,240,258,"Divide AB into 5 equal parts","middle",.9));
els.push(Lx(1,"c",A[0],A[1],pt(80,215,st*5+18,a)[0],pt(80,215,st*5+18,a)[1]),Tx(1,150,100,"any angle","middle",.9));
for(i=1;i<=5;i++)els.push(Pv(2,P[i-1][0],P[i-1][1],(i-1)*.8),AA(2,"c",P[i-1],st,P[i],30,(i-1)*.8+.1),Pt(2,P[i][0],P[i][1],""+i,16,0,(i-1)*.8+.7));
els.push(Lx(3,"c",P[5][0],P[5][1],B[0],B[1]));
var dx=B[0]-P[5][0],dy=B[1]-P[5][1];
for(i=1;i<=4;i++){var t=(215-P[i][1])/dy,Q=[P[i][0]+dx*t,215];els.push(Lx(4,"r",P[i][0],P[i][1],Q[0],Q[1],(i-1)*.5),Pt(4,Q[0],Q[1],"",0,0,(i-1)*.5+.6))}
els.push(Tx(4,240,258,"AB is now divided into 5 equal parts","middle",1.8));
return {n:"Equal parts",steps:[
{t:"Start with line AB",d:"Draw the line AB that you want to divide into equal parts."},
{t:"Draw a construction line",d:"From A, draw a light line at any convenient angle. It can be any length."},
{t:"Step off equal parts",d:"Set the compasses to any small distance. Step along the line five times, making five equal marks."},
{t:"Join the last mark to B",d:"Join the fifth mark to B with a ruler."},
{t:"Draw parallel lines",d:"Draw lines parallel to this line through each mark, using a set square. They cut AB into five equal parts."}],els:els}}

// ---------- 603 ----------
function tangent(){var O=[200,135],R=95,a=38,T=pt(200,135,R,a),u=[Math.cos(a*D2R),-Math.sin(a*D2R)],v=[Math.sin(a*D2R),Math.cos(a*D2R)];
return {n:"Tangent to a circle",steps:[
{t:"Circle and point",d:"Draw the circle with centre O and mark the point T on the circle where the tangent will touch."},
{t:"Draw the radius",d:"Join the centre O to the point T with a straight line. This is the radius."},
{t:"Draw at 90°",d:"Use a set square to draw a line at 90° to the radius, through T. This line is the tangent."},
{t:"One point only",d:"The tangent touches the circle at one point only, T, and it is always at 90° to the radius."}],
els:[Ci(0,"g",O[0],O[1],R),Pt(0,O[0],O[1],"O",-12,16),Pt(0,T[0],T[1],"T",14,-6,.9),
Lx(1,"c",O[0],O[1],T[0],T[1]),
Lx(2,"r",T[0]-v[0]*115,T[1]-v[1]*115,T[0]+v[0]*100,T[1]+v[1]*100),RA(2,T,[-u[0],-u[1]],v,13,.9),Tx(2,T[0]-40,T[1]+32,"90°","middle",1.1,"#d2552f"),
Tx(3,330,210,"touches at one point","middle",0,"#d2552f")]}}
function tarc(){var C=[330,210],d1=[-1,0],d2=[Math.cos(115*D2R),-Math.sin(115*D2R)],R=50,th=65,b=[d1[0]+d2[0],d1[1]+d2[1]],bn=Math.hypot(b[0],b[1]);b=[b[0]/bn,b[1]/bn];
var h=R/Math.sin(th/2*D2R),O=[C[0]+b[0]*h,C[1]+b[1]*h],t=R/Math.tan(th/2*D2R),T1=[C[0]+d1[0]*t,C[1]],T2=[C[0]+d2[0]*t,C[1]+d2[1]*t],E2=[C[0]+d2[0]*190,C[1]+d2[1]*190];
return {n:"Tangential arc (rounded corner)",steps:[
{t:"Start with the corner",d:"Draw the two straight lines that meet at a corner. Decide the radius R of the rounded corner."},
{t:"Draw parallel lines",d:"Draw a line parallel to each of the two lines, a distance R inside the corner."},
{t:"Find the centre",d:"Where the two parallel lines cross is the centre O of the arc."},
{t:"Find the tangent points",d:"From O, draw lines at 90° to each straight line. They meet the lines at the tangent points, where the arc starts and stops."},
{t:"Draw the arc",d:"Put the compass point on O and draw the arc from one tangent point to the other. Rub out the sharp corner."}],
els:[Lx(0,"g",60,210,C[0],C[1]),Lx(0,"g",C[0],C[1],E2[0],E2[1],.3),Tx(0,150,232,"R = 50 mm","middle",.9),
Lx(1,"c",70,160,400,160),Lx(1,"c",O[0]-d2[0]*60,O[1]-d2[1]*60,O[0]+d2[0]*115,O[1]+d2[1]*115,.7),
Pt(2,O[0],O[1],"O",-16,-4),Pv(2,O[0],O[1]),
Lx(3,"c",O[0],O[1],T1[0],T1[1]),Lx(3,"c",O[0],O[1],T2[0],T2[1],.6),Pt(3,T1[0],T1[1],"T1",0,22,.5),Pt(3,T2[0],T2[1],"T2",20,0,1.1),
Ar(4,"r",O[0],O[1],R,-90,ang(O[0],O[1],T2[0],T2[1])),Tx(4,360,150,"smooth join","middle",.9,"#d2552f")]}}
function ellipse(){var cx=240,cy=135,a=150,b=85,els=[],strip=function(th){var P=[cx+a*Math.cos(th*D2R),cy+b*Math.sin(th*D2R)],Q=[cx+(a-b)*Math.cos(th*D2R),cy],Rr=[cx,cy-(a-b)*Math.sin(th*D2R)];return {P:P,Q:Q,R:Rr}};
els.push(Lx(0,"g",cx-a-14,cy,cx+a+14,cy),Lx(0,"g",cx,cy-b-14,cx,cy+b+14,.3),Pt(0,cx,cy,"",0,0),Tx(0,cx+a+4,cy-8,"major axis","end",.7),Tx(0,cx+8,cy-b-18,"minor axis","start",1.0));
var s1=strip(35);
var stripEl=function(s,th,d,k,fl){var S=strip(th);var e=E(s,k||"c",function(c,dl){return "<g class='"+(c.indexOf("new")>=0?(fl?"cst":"cf new"):"")+"' style='--d:"+dl+"s'><line x1='"+f1(S.P[0])+"' y1='"+f1(S.P[1])+"' x2='"+f1(S.R[0])+"' y2='"+f1(S.R[1])+"' stroke='#0f2138' stroke-width='9' stroke-linecap='round'/><line x1='"+f1(S.P[0])+"' y1='"+f1(S.P[1])+"' x2='"+f1(S.R[0])+"' y2='"+f1(S.R[1])+"' stroke='#e6cf96' stroke-width='6' stroke-linecap='round'/></g>"});e.d=d||0;return e};
var marks=function(s,th,d){var S=strip(th);return [Pt(s,S.P[0],S.P[1],"P",14,-6,d),Pt(s,S.Q[0],S.Q[1],"Q",-8,20,d),Pt(s,S.R[0],S.R[1],"R",-14,-6,d)]};
var e1=stripEl(1,35,.2);e1.o=1;els.push(e1);marks(1,35,.8).forEach(function(m){m.o=1;els.push(m)});
els.push(Tx(1,60,252,"PQ = half the minor axis, PR = half the major axis","start",1.4));
var ths=[10,25,40,55,70,85],dots=[];
ths.forEach(function(th,i){var S=strip(th),e=stripEl(2,th,i*.7,0,1);e.o=1;els.push(e);els.push(Pt(2,S.P[0],S.P[1],"",0,0,i*.7+.3));
 [[1,-1],[-1,1],[-1,-1]].forEach(function(m){els.push(Pt(2,cx+m[0]*(S.P[0]-cx),cy+m[1]*(S.P[1]-cy),"",0,0,i*.7+.5))})});
var pts=[];for(var th=0;th<=360;th+=4)pts.push([cx+a*Math.cos(th*D2R),cy+b*Math.sin(th*D2R)]);
els.push(Pg(3,"r",pts,0,1),Tx(3,240,258,"Draw a smooth curve through the points","middle",.9));
return {n:"Ellipse with a trammel",steps:[
{t:"Draw the axes",d:"Draw the major axis (long) and the minor axis (short) at 90° to each other, crossing at the centre."},
{t:"Make the trammel",d:"On the edge of a paper strip, mark P at one end. Mark Q at half the minor axis from P, and R at half the major axis from P."},
{t:"Slide and mark",d:"Slide the strip so Q stays on the major axis and R stays on the minor axis. Each time, mark the position of P. Use at least 12 points."},
{t:"Draw the ellipse",d:"Draw a smooth curve freehand through all the points, turning the paper to keep your hand comfortable."}],els:els}}


function Pro(s,o,base,mark,lab,d,R){R=R||78;var e=E(s,"c",function(c,dl){var h="",i,p0=pt(o[0],o[1],R,base),p1=pt(o[0],o[1],R,base+180);
 h+="<path d='M"+f1(p0[0])+","+f1(p0[1])+" A"+R+","+R+" 0 0 0 "+f1(p1[0])+","+f1(p1[1])+" Z' fill='rgba(255,255,255,.6)' stroke='#8a7a55' stroke-width='1.4'/>";
 for(i=0;i<=180;i+=10){var a=pt(o[0],o[1],R,base+i),b=pt(o[0],o[1],R-(i%30===0?10:6),base+i);h+="<line x1='"+f1(a[0])+"' y1='"+f1(a[1])+"' x2='"+f1(b[0])+"' y2='"+f1(b[1])+"' stroke='#8a7a55' stroke-width='1'/>"}
 var m0=pt(o[0],o[1],R,mark),m1=pt(o[0],o[1],R-18,mark),mt=pt(o[0],o[1],R+14,mark);
 h+="<line x1='"+f1(m0[0])+"' y1='"+f1(m0[1])+"' x2='"+f1(m1[0])+"' y2='"+f1(m1[1])+"' stroke='#d2552f' stroke-width='3' stroke-linecap='round'/><text x='"+f1(mt[0])+"' y='"+f1(mt[1]+4)+"' text-anchor='middle' class='cap' style='font-weight:700;fill:#d2552f'>"+lab+"</text>";
 return "<g class='"+(c.indexOf("new")>=0?"cf new":"")+"' style='--d:"+dl+"s'>"+h+"</g>"},1);e.d=d||0;return e}
function protr(){var O=[240,135],R=100,V=function(a){return pt(240,135,R,a)},els=[];
els.push(Ci(0,"g",O[0],O[1],R),Pt(0,O[0],O[1],"O",0,18),Lx(0,"c",O[0],O[1],V(0)[0],V(0)[1],.9),Pt(0,V(0)[0],V(0)[1],"",0,0,1.5),Tx(0,240,262,"Regular polygon: 360° ÷ 6 sides = 60° between the lines","middle",1.0));
els.push(Pro(1,O,0,60,"60°",0,82),Lx(1,"c",O[0],O[1],V(60)[0],V(60)[1],1.1),Pt(1,V(60)[0],V(60)[1],"",0,0,1.9));
els.push(Pro(2,O,60,120,"60°",0,82),Lx(2,"c",O[0],O[1],V(120)[0],V(120)[1],1.1),Pt(2,V(120)[0],V(120)[1],"",0,0,1.9));
[180,240,300].forEach(function(a,i){els.push(Lx(3,"c",O[0],O[1],V(a)[0],V(a)[1],i*.8),Pt(3,V(a)[0],V(a)[1],"",0,0,i*.8+.7))});
els.push(Pg(4,"r",[0,60,120,180,240,300].map(V),0,1),Tx(4,240,262,"Join the points where the lines meet the circle","middle",.9));
return {n:"Polygon with a protractor",steps:[
{t:"Circle and first line",d:"Draw a circle and mark its centre. Draw a line from the centre out to the circle."},
{t:"Mark out 60°",d:"Place the protractor on the circle, lined up with the centre. Mark out 60° and draw a line from the centre."},
{t:"Rotate the protractor",d:"Rotate the protractor so that it lines up with the line you have just drawn, then repeat the previous step."},
{t:"Repeat round the circle",d:"Repeat all the way round the circle until there are six lines."},
{t:"Join the points",d:"Join up the places where the lines meet the circle to make the regular hexagon."}],els:els}}
function compchord(){var O=[240,135],R=105,V=function(a){return pt(240,135,R,a)},A=V(90),B=V(18),els=[],ch=Math.hypot(A[0]-B[0],A[1]-B[1]);
els.push(Ci(0,"g",O[0],O[1],R),Pt(0,O[0],O[1],"O",0,18),Tx(0,240,262,"A regular pentagon: 360° ÷ 5 = 72° between the lines","middle",.9));
els.push(Lx(1,"c",O[0],O[1],A[0],A[1]),Lx(1,"c",O[0],O[1],B[0],B[1],.5),Pt(1,A[0],A[1],"A",0,-10,.9),Pt(1,B[0],B[1],"B",14,-4,1.3),Ar(1,"c",O[0],O[1],34,18,90,.9),Tx(1,262,100,"72°","middle",1.5,"#d2552f"));
els.push(Lx(2,"r",A[0],A[1],B[0],B[1]),Pv(2,A[0],A[1],0),Tx(2,300,70,"set compasses to AB","start",.8,"#d2552f"));
var P=[A,B,V(-54),V(-126),V(162)];
for(var i=1;i<=3;i++)els.push(Pv(3,P[i][0],P[i][1],(i-1)*1.0),AA(3,"c",P[i],ch,P[i+1],26,(i-1)*1.0+.1),Pt(3,P[i+1][0],P[i+1][1],"CDE"[i-1],(i===1?14:i===2?-14:-14),(i===1?14:i===2?14:-4),(i-1)*1.0+.8));
els.push(Pg(4,"r",[A,B,P[2],P[3],P[4]],0,1),Tx(4,240,262,"Join the five points in order","middle",.9));
return {n:"Polygon with compasses",steps:[
{t:"Draw the circle",d:"Draw a circle and mark its centre O."},
{t:"Draw the first two lines",d:"Use a protractor to draw the first two lines from the centre, at the angle for the polygon. For five sides this is 72°."},
{t:"Measure AB",d:"Open the compasses so that the point is on A and the pencil is on B, to measure the distance between the first two points."},
{t:"Step round the circle",d:"Keep the same setting. Put the point on B and mark C, then on C and mark D, then on D and mark E."},
{t:"Join the points",d:"Join all the points in order to make the regular polygon."}],els:els}}
function circLines(){var O=[240,135],R=105,els=[],ln=function(s,a,d){var p=pt(240,135,R,a),q=pt(240,135,R,a+180);return Lx(s,"c",p[0],p[1],q[0],q[1],d)};
for(var i=0;i<6;i++)els.push(ln(0,i*30,i*.45));
els.push(Pt(0,240,135,"",0,0));
var v12=[],v24=[];for(i=0;i<12;i++)v12.push(pt(240,135,R,i*30));for(i=0;i<24;i++)v24.push(pt(240,135,R,i*15));
v12.forEach(function(p,i){els.push(Pt(1,p[0],p[1],"",0,0,i*.1))});
els.push(Pg(2,"r",v12,0,1));
for(i=0;i<6;i++)els.push(ln(3,15+i*30,i*.3));
v24.forEach(function(p,i){els.push(Pt(3,p[0],p[1],"",0,0,i*.05+.2))});
els.push(Pg(3,"r",v24,1.6,1),Tx(3,240,262,"More lines make a smoother circle","middle",1.8));
els.push(Tx(2,240,262,"Six lines give a 12-sided shape. It is not yet round","middle",.9));
// keep earlier points visible
return {n:"Circle from angled lines",steps:[
{t:"Draw equal-angled lines",d:"Draw six lines through the same point, with equal angles between them. Twelve lines are better if you want an accurate circle."},
{t:"Mark the end points",d:"Mark each line's end at the same distance from the centre. This distance is the radius of the circle."},
{t:"Join the end points",d:"Join the end points with straight lines. This is close to a circle, but you can still see the corners."},
{t:"Add more lines",d:"Increase the number of lines for greater accuracy. With 12 lines and 24 points the polygon looks like a circle."}],els:els}}
function ellLines(){var cx=240,cy=135,A=150,B=85,els=[],ths=[0,15,30,45,60,75,90],all=[];
for(var k=0;k<12;k++){var th=k*15,p=pt(cx,cy,A+10,th),q=pt(cx,cy,A+10,th+180);els.push(Lx(0,"c",p[0],p[1],q[0],q[1],k*.25))}
els.push(Pt(0,cx,cy,"",0,0),Tx(0,240,262,"Use the same angled lines as for the circle","middle",1.0));
els.push(Ci(1,"g",cx,cy,A,0),Ci(1,"g",cx,cy,B,.8),Tx(1,cx+A-6,cy-8,"major diameter","end",1.4),Tx(1,cx+B-4,cy+18,"minor","end",1.4));
ths.forEach(function(t,i){var sm=pt(cx,cy,B,t),lg=pt(cx,cy,A,t),P=[lg[0],sm[1]];
 els.push(Lx(2,"c",sm[0],sm[1],P[0],P[1],i*.7),Pt(2,sm[0],sm[1],"",0,0,i*.7),Lx(2,"c",lg[0],lg[1],P[0],P[1],i*.7+.4),Pt(2,lg[0],lg[1],"",0,0,i*.7+.4),Pt(2,P[0],P[1],"",0,0,i*.7+.9));
 [[1,-1],[-1,1],[-1,-1]].forEach(function(m){els.push(Pt(3,cx+m[0]*(P[0]-cx),cy+m[1]*(P[1]-cy),"",0,0,i*.15))});
 els.push(Pt(3,P[0],P[1],"",0,0,0));all.push([t,P])});
els.push(Tx(2,240,262,"Where the lines meet, make a point","middle",1.0),Tx(3,240,262,"Repeat in each quarter","middle",.8));
var pts=[];for(var th2=0;th2<360;th2+=4)pts.push([cx+A*Math.cos(th2*D2R),cy-B*Math.sin(th2*D2R)]);
els.push(Pg(4,"r",pts,0,1),Tx(4,240,262,"Join all the points with a smooth curve","middle",.9));
return {n:"Ellipse from angled lines",steps:[
{t:"Draw angled lines",d:"Start with the same angled lines as for drawing a circle."},
{t:"Draw two circles",d:"Draw two circles with the same centre. Their diameters are the major axis (large circle) and the minor axis (small circle) of the ellipse."},
{t:"Find the points",d:"Where each angled line crosses the smaller circle, draw a horizontal line. Where it crosses the larger circle, draw a vertical line. Mark a point where these two lines meet."},
{t:"Repeat all round",d:"Repeat in each quarter, so that you have a point for every angled line."},
{t:"Join the points",d:"Join up all the points with a smooth curve to make the ellipse."}],els:els}}

function crate(){var s=50,ox=170,oy=112,P=function(x,y,z){return [ox+(x-y)*.866*s,oy+(x+y)*.5*s-z*s]},els=[],W=2,Dp=2,H=1.6;
var E3=function(st,k,a,b,d){var A=P(a[0],a[1],a[2]),B=P(b[0],b[1],b[2]);return Lx(st,k,A[0],A[1],B[0],B[1],d)};
var edges=[[[0,Dp,0],[W,Dp,0]],[[W,Dp,0],[W,0,0]],[[0,Dp,0],[0,Dp,H]],[[W,Dp,0],[W,Dp,H]],[[W,0,0],[W,0,H]],[[0,Dp,H],[W,Dp,H]],[[W,Dp,H],[W,0,H]],[[0,0,H],[W,0,H]],[[0,0,H],[0,Dp,H]]];
edges.forEach(function(e,i){els.push(E3(0,"c",e[0],e[1],i*.15))});
els.push(Tx(0,240,262,"Light lines for the crate","middle",1.3));
var ellP=function(z,a,b){var pts=[];for(var t=a;t<=b;t+=6)pts.push(P(1+Math.cos(t*D2R),1+Math.sin(t*D2R),z));return pts};
els.push(E3(1,"c",[1,0,H],[1,Dp,H]),E3(1,"c",[0,1,H],[W,1,H],.6),Pt(1,P(1,0,H)[0],P(1,0,H)[1],"",0,0,.3),Pt(1,P(1,Dp,H)[0],P(1,Dp,H)[1],"",0,0,.3),Pt(1,P(0,1,H)[0],P(0,1,H)[1],"",0,0,.9),Pt(1,P(W,1,H)[0],P(W,1,H)[1],"",0,0,.9),Tx(1,240,262,"Mark the middle of each side","middle",1.0));
els.push(Pg(2,"r",ellP(H,0,360),0,1),Tx(2,240,262,"The ellipse touches all four middles","middle",.9));
var a1=P(1+.7071,1-.7071,H),a2=P(1+.7071,1-.7071,0),b1=P(1-.7071,1+.7071,H),b2=P(1-.7071,1+.7071,0);
els.push(Lx(3,"r",a1[0],a1[1],a2[0],a2[1]),Lx(3,"r",b1[0],b1[1],b2[0],b2[1],.3),Pg(3,"r",ellP(0,-45,135),.8));
els.push(Tx(4,240,262,"Darker line for the final shape, light crate lines left","middle",0));
return {n:"Crate a cylinder",steps:[
{t:"Draw the crate",d:"Draw a light box with the proportions of the cylinder. The vertical edges stay vertical and the other edges are drawn at 30 degrees."},
{t:"Find the middles",d:"Draw light lines across the middle of the top face, and mark the middle of each side."},
{t:"Draw the ellipse",d:"Sketch an ellipse in the top face, so that it just touches the middle of each side of the face."},
{t:"Add the sides",d:"Draw two vertical lines down from the widest points of the ellipse. Join them with the front half of an ellipse at the bottom."},
{t:"Final outline",d:"Go over the final shape in darker lines. The light crate lines stay on the drawing to show your method."}],els:els}}
function crateBlock(){var s=50,ox=170,oy=112,P=function(x,y,z){return [ox+(x-y)*.866*s,oy+(x+y)*.5*s-z*s]},els=[],W=2,Dp=2,H=1.6,b=.8,c=.7;
var E3=function(st,k,u,v,d){var A=P(u[0],u[1],u[2]),B=P(v[0],v[1],v[2]);return Lx(st,k,A[0],A[1],B[0],B[1],d)};
[[[0,Dp,0],[W,Dp,0]],[[W,Dp,0],[W,0,0]],[[0,Dp,0],[0,Dp,H]],[[W,Dp,0],[W,Dp,H]],[[W,0,0],[W,0,H]],[[0,Dp,H],[W,Dp,H]],[[W,Dp,H],[W,0,H]],[[0,0,H],[W,0,H]],[[0,0,H],[0,Dp,H]]].forEach(function(e,i){els.push(E3(0,"c",e[0],e[1],i*.15))});
els.push(Tx(0,240,262,"Light lines for the crate","middle",1.3));
var Y=Dp-b,Z=H-c;
els.push(E3(1,"c",[0,Y,H],[W,Y,H]),E3(1,"c",[0,Dp,Z],[W,Dp,Z],.3),E3(1,"c",[W,Dp,Z],[W,Y,Z],.6),E3(1,"c",[W,Y,Z],[W,Y,H],.9),E3(1,"c",[0,Y,Z],[W,Y,Z],1.2),Tx(1,240,262,"Mark the size of the step and draw light lines","middle",1.0));
var poly=function(pts,d){return Pg(2,"r",pts.map(function(q){return P(q[0],q[1],q[2])}),d||0,1)};
els.push(poly([[0,0,H],[W,0,H],[W,Y,H],[0,Y,H]]),poly([[0,Y,H],[W,Y,H],[W,Y,Z],[0,Y,Z]],.4),poly([[0,Y,Z],[W,Y,Z],[W,Dp,Z],[0,Dp,Z]],.8),poly([[0,Dp,0],[W,Dp,0],[W,Dp,Z],[0,Dp,Z]],1.2),poly([[W,0,0],[W,Dp,0],[W,Dp,Z],[W,Y,Z],[W,Y,H],[W,0,H]],1.6),Tx(2,240,262,"Draw over the final shape, leaving the crate lines light","middle",0));
return {n:"Crate a stepped block",steps:[
{t:"Draw the crate",d:"Draw a light box with the overall width, depth and height of the block."},
{t:"Mark the step",d:"Measure the size of the step along the edges of the box, and draw light lines to show the part that will be removed."},
{t:"Draw the final shape",d:"Go over the visible edges of the block in darker lines, leaving the step cut out of the top front edge. Leave the crate lines light."}],els:els}}
window.CONS={610:[crate,crateBlock],602:[bisLine,bisAngle,hexagon,protr,compchord,octagon,divLine],603:[tangent,tarc,circLines,ellLines,ellipse]};
var S=null,TM=0;
function q(i){return document.getElementById(i)}
function dur(c,n){var m=0;c.els.forEach(function(x){if(x.s===n&&x.d>m)m=x.d});return 3200+m*1000}
function render(){var e=q("cn");if(!e||!S)return;var c=S.list[S.c],n=S.n,h="";
 c.els.forEach(function(x){if(x.s>n||(x.o&&x.s!==n))return;h+=x.f(x.s===n?"new k-"+x.k:"k-"+x.k,x.d)});
 q("cnsvg").innerHTML=h;
 q("cnt").textContent=(n+1)+". "+c.steps[n].t;q("cnp").textContent=c.steps[n].d;
 Array.prototype.forEach.call(e.querySelectorAll("[data-cn^='s:']"),function(b,i){b.classList.toggle("on",i===n);b.classList.toggle("done",i<n)});
 Array.prototype.forEach.call(e.querySelectorAll("[data-cn^='c:']"),function(b,i){b.classList.toggle("on",i===S.c)});
 q("cnplay").textContent=S.play?"Pause":(n>=c.steps.length-1?"Replay":"Play");
}
function sched(){clearTimeout(TM);if(!S||!S.play)return;var c=S.list[S.c];TM=setTimeout(function(){if(!q("cn")){S=null;return}
 if(S.n<c.steps.length-1){S.n++;render();sched()}else{S.play=false;render()}},dur(c,S.n))}
function go(n,play){S.n=n;S.play=!!play;render();sched()}
window.cnWin=function(id){var list=window.CONS[id].map(function(f){return f()});S={id:id,list:list,c:0,n:0,play:false};
 var c=list[0];
 var tabs=list.length>1?"<div class='cntabs'>"+list.map(function(x,i){return "<button type='button' class='chip' data-cn='c:"+i+"'>"+x.n+"</button>"}).join("")+"</div>":"";
 var steps=c.steps.map(function(s,i){return "<button type='button' class='hgb' data-cn='s:"+i+"'><b>"+(i+1)+"</b>"+s.t+"</button>"}).join("");
 setTimeout(function(){var el=q("cn");if(!el)return;render();
  /* it starts when the student reaches it, not while they are still reading above it */
  if((window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches)||!window.IntersectionObserver)return;
  var io=new IntersectionObserver(function(en){if(!en[0].isIntersecting)return;io.disconnect();if(S&&S.n===0&&!S.play&&q("cn")===el)go(0,true)},{threshold:.5});io.observe(q("cnsvg"))},60);
 return "<article class='win wide pcw' id='dt-a'><header class='wbar'><span>Watch it being drawn</span></header><div class='wbody'>"+tabs+"<div id='cn' class='hg'><div class='hgfig'><svg id='cnsvg' class='pcsv hgsv' viewBox='0 0 480 270' role='img' aria-label='Step by step construction animation'></svg></div><div class='hgside'><div class='hglist' id='cnlist'>"+steps+"</div><div class='hgcap'><b id='cnt'></b><p id='cnp'></p></div><div class='hgctl'><button type='button' class='btn ghost' data-cn='back'>Back</button><button type='button' class='btn ghost' data-cn='play' id='cnplay'>Pause</button><button type='button' class='btn ghost' data-cn='next'>Next</button></div></div></div><p class='hint'>Draw lightly with a sharp H pencil, and keep every construction arc on your drawing.</p></div></article>"};
document.addEventListener("click",function(ev){var b=ev.target.closest&&ev.target.closest("[data-cn]");if(!b||!S||!q("cn"))return;var v=b.getAttribute("data-cn"),c=S.list[S.c],last=c.steps.length-1;
 if(v==="play"){if(S.play){S.play=false;clearTimeout(TM);render()}else{if(S.n>=last)S.n=0;S.play=true;render();sched()}}
 else if(v==="back")go(Math.max(0,S.n-1),false);
 else if(v==="next")go(Math.min(last,S.n+1),false);
 else if(v.indexOf("s:")===0)go(+v.slice(2),false);
 else if(v.indexOf("c:")===0){S.c=+v.slice(2);var nc=S.list[S.c];q("cnlist").innerHTML=nc.steps.map(function(s,i){return "<button type='button' class='hgb' data-cn='s:"+i+"'><b>"+(i+1)+"</b>"+s.t+"</button>"}).join("");go(0,true)}});
})();
