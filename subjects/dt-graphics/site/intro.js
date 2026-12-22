
/* The entrance: the Auto Graphics mark drawn with guides and cut by a laser. index.html loads it once a session, for a visit with no lesson address. */
(function(){
var HEX="M32 2l26 15v30L32 62 6 47V17z",ARC1="M40.21 9.45A24 24 0 0 1 40.21 54.55",ARC2="M23.79 54.55A24 24 0 0 1 23.79 9.45",GEAR="M43.10 28.99 L47.31 29.58 L47.31 34.42 L43.10 35.01 L41.98 37.72 L44.54 41.11 L41.11 44.54 L37.72 41.98 L35.01 43.10 L34.42 47.31 L29.58 47.31 L28.99 43.10 L26.28 41.98 L22.89 44.54 L19.46 41.11 L22.02 37.72 L20.90 35.01 L16.69 34.42 L16.69 29.58 L20.90 28.99 L22.02 26.28 L19.46 22.89 L22.89 19.46 L26.28 22.02 L28.99 20.90 L29.58 16.69 L34.42 16.69 L35.01 20.90 L37.72 22.02 L41.11 19.46 L44.54 22.89 L41.98 26.28Z",TRI="M30 28.6l5.8 3.4-5.8 3.4z";
var HEXL=180,ARCL=58.6,GEARL=130.2;
var GP=(function(){var n=GEAR.match(/-?\d+\.?\d*/g).map(Number),a=[];for(var i=0;i<n.length;i+=2)a.push([n[i],n[i+1]]);return a})();
var TOT=10,LW=1280,LH=720,S=1,root=null,cv=null,c=null,raf=0,t0=0,skipT=-1,stopped=true;
var UI="700 13px GeistMono,ui-monospace,Menlo,monospace";
function clamp(x,a,b){return Math.max(a,Math.min(b,x))}
function ramp(t,a,b){return clamp((t-a)/(b-a),0,1)}
function eo(x){return 1-Math.pow(1-x,3)}
function eio(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
function label(txt,x,y,col,al,font,align){c.save();c.globalAlpha=al==null?1:al;c.fillStyle=col||"#2459d6";c.font=font||UI;c.textAlign=align||"left";c.textBaseline="middle";c.fillText(txt,x,y);c.restore()}
function pointAt(p,d){for(var i=0;i<p.length;i++){var a=p[i],b=p[(i+1)%p.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d<=l){var u=d/l;return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u]}d-=l}return p[0]}
function grid(W,H,a,step,off){c.save();c.strokeStyle="rgba(36,89,214,"+a+")";c.lineWidth=1;c.beginPath();for(var x=-(off||0)%step;x<W;x+=step){c.moveTo(x,0);c.lineTo(x,H)}for(var y=0;y<H;y+=step){c.moveTo(0,y);c.lineTo(W,y)}c.stroke();c.restore()}
var P={hex:new Path2D(HEX),a1:new Path2D(ARC1),a2:new Path2D(ARC2),gear:new Path2D(GEAR),tri:new Path2D(TRI)};
var CS=1.8,CE=4.2;                        // laser cut window
function hr(n){var x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function cutFrac(te){return ramp(te,CS,CE)}
function draw(t,W,H){
 var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,"#ffffff");g.addColorStop(1,"#e9effb");c.fillStyle=g;c.fillRect(0,0,W,H);grid(W,H,.07,40,0);grid(W,H,.05,200,0);
 c.save();c.translate((W-LW*S)/2,(H-LH*S)/2);c.scale(S,S);
 var fin=eio(ramp(t,7.4,8.4)),px=640-170*fin,py=330,sc=7-1.7*fin+.25*Math.sin(clamp((t-4.3)/.5,0,1)*3.14159);
 c.save();c.translate(px-32*sc,py-32*sc);c.scale(sc,sc);
 var colA=ramp(t,5.0,5.9),grad=c.createLinearGradient(6,2,58,62);grad.addColorStop(0,"#2459d6");grad.addColorStop(1,"#0f2138");
 function strokeFinal(path,w,len,f){c.lineWidth=w;c.lineCap="round";c.lineJoin="round";c.setLineDash([len*f,len*2]);
  if(colA<1){c.strokeStyle="#34506f";c.stroke(path)}if(colA>0){c.globalAlpha=colA;c.strokeStyle=grad;c.stroke(path);c.globalAlpha=1}c.setLineDash([])}
 function pen(pt){c.save();var x=pt[0],y=pt[1];c.beginPath();c.arc(x,y,.9,0,6.2832);c.fillStyle="#e2661c";c.fill();c.strokeStyle="#2459d6";c.lineWidth=.25;c.beginPath();c.moveTo(x-3,y);c.lineTo(x+3,y);c.moveTo(x,y-3);c.lineTo(x,y+3);c.stroke();c.restore()}
 // construction guides
 var ga=ramp(t,.3,.9)*(1-ramp(t,4.8,5.5));if(ga>0){c.save();c.globalAlpha=.7*ga;c.strokeStyle="#2459d6";c.lineWidth=.22;c.setLineDash([1.6,1.2]);
  c.beginPath();c.moveTo(32,-6);c.lineTo(32,70);c.moveTo(-6,32);c.lineTo(70,32);c.stroke();c.beginPath();c.arc(32,32,30,0,6.2832);c.stroke();
  if(t>1.5){c.globalAlpha=.7*ga*ramp(t,1.5,1.9);c.beginPath();c.arc(32,32,24,0,6.2832);c.moveTo(48.7,32);c.arc(32,32,16.7,0,6.2832);c.stroke()}c.restore()}
 if(colA>0){var rg=c.createRadialGradient(32,32,0,32,32,22);rg.addColorStop(0,"rgba(36,89,214,"+.55*colA+")");rg.addColorStop(1,"rgba(36,89,214,0)");c.fillStyle=rg;c.beginPath();c.arc(32,32,22,0,6.2832);c.fill()}
 // hexagon
 var hf=eio(ramp(t,.5,1.7));if(hf>0){c.save();if(colA>0){}strokeFinal(P.hex,2.2,HEXL,hf);c.restore();
  if(hf<1){var hp=[[32,2],[58,17],[58,47],[32,62],[6,47],[6,17]];pen(pointAt(hp,HEXL*hf))}}
 // gear: laser cut, then spin at the very end
 var cf=cutFrac(t),spin=Math.max(0,t-6.0),ang=t<7?(spin>0?1.6*spin*spin+.2*spin:0):(1.8+3.4*Math.min(t-7,1.71)-(3.4/3.42)*Math.pow(Math.min(t-7,1.71),2));
 if(t>=CS-.1){c.save();c.translate(32,32);c.rotate(ang);c.translate(-32,-32);
  if(cf>=1){var fa=ramp(t,CE,CE+.5);c.fillStyle="rgba(36,89,214,"+.12*fa+")";c.fill(P.gear)}
  if(colA>0){}
  strokeFinal(P.gear,2.2,GEARL,cf);
  // hot (just-cut) tail
  if(cf>0&&cf<1){var L=GEARL*cf,tail=Math.min(L,GEARL*.13);c.lineCap="round";c.lineJoin="round";c.setLineDash([tail,GEARL*3]);c.lineDashOffset=-(L-tail);
   c.strokeStyle="rgba(255,140,40,.55)";c.lineWidth=4.2;c.stroke(P.gear);c.strokeStyle="#e2661c";c.lineWidth=1.7;c.stroke(P.gear);c.setLineDash([]);c.lineDashOffset=0}
  c.restore();
  // laser head + beam + hot spot + sparks (cut-space, not rotated: gear is still while cutting)
  if(cf>0&&cf<1){var pt=pointAt(GP,GEARL*cf);
   var bg=c.createLinearGradient(pt[0],-30,pt[0],pt[1]);bg.addColorStop(0,"rgba(255,80,60,0)");bg.addColorStop(1,"rgba(255,120,80,.95)");
   c.save();c.strokeStyle=bg;c.lineWidth=.9;c.beginPath();c.moveTo(pt[0],-30);c.lineTo(pt[0],pt[1]);c.stroke();
   c.fillStyle="#9fb3d1";c.fillRect(pt[0]-3.2,-9,6.4,6);c.fillStyle="#1b2640";c.fillRect(pt[0]-1.8,-3,3.6,5);
   var hg=c.createRadialGradient(pt[0],pt[1],0,pt[0],pt[1],5);hg.addColorStop(0,"rgba(255,255,255,1)");hg.addColorStop(.3,"rgba(255,200,120,.8)");hg.addColorStop(1,"rgba(255,120,40,0)");c.fillStyle=hg;c.beginPath();c.arc(pt[0],pt[1],5,0,6.2832);c.fill();c.restore();
   c.save();c.lineCap="round";
   for(var k=0;k<46;k++){var age=k*.011,te=t-age;if(te<CS||te>=CE)continue;var q=pointAt(GP,GEARL*cutFrac(te)),r1=hr(k*7.3+Math.floor(te*90)),r2=hr(k*3.1+Math.floor(te*90)+9),a=-1.57+(r1-.5)*2.6,v=14+r2*34;
    var sx=q[0]+Math.cos(a)*v*age*1.0,sy=q[1]+Math.sin(a)*v*age+40*age*age,fade=1-age/.5;c.strokeStyle="rgba(255,"+(150+Math.round(90*fade))+",70,"+fade+")";c.lineWidth=.45;c.beginPath();c.moveTo(sx,sy);c.lineTo(sx-Math.cos(a)*v*.03,sy-Math.sin(a)*v*.03);c.stroke()}
   c.restore()}
  // flash ring when the gear drops free
  var fr=ramp(t,CE,CE+.55);if(fr>0&&fr<1){c.save();c.strokeStyle="rgba(36,89,214,"+(1-fr)+")";c.lineWidth=.5;c.beginPath();c.arc(32,32,18+fr*16,0,6.2832);c.stroke();c.restore()}}
 // dashed arcs
 var af=eio(ramp(t,4.3,5.0));if(af>0){c.save();c.lineWidth=2.6;c.lineCap="round";c.strokeStyle=colA>0?grad:"#34506f";c.globalAlpha=af;c.setLineDash([2,3.4]);c.lineDashOffset=-(t*3);c.stroke(P.a1);c.stroke(P.a2);c.restore()}
 // core + play triangle
 var kf=eo(ramp(t,4.5,5.1));if(kf>0){c.save();c.translate(32,32);c.scale(kf,kf);c.translate(-32,-32);c.beginPath();c.arc(32,32,6.6,0,6.2832);c.fillStyle="#fff";c.fill();c.lineWidth=1.6;c.strokeStyle="#2459d6";c.stroke();c.fillStyle="#e2661c";c.fill(P.tri);c.restore()}
 c.restore();
 var wa=ramp(t,7.9,8.7);if(wa>0){c.save();c.beginPath();c.rect(640,230,700*wa,200);c.clip();c.font="800 120px Geist,system-ui,sans-serif";c.textBaseline="middle";var tg=c.createLinearGradient(660,0,1020,0);tg.addColorStop(0,"#0f2138");tg.addColorStop(1,"#2459d6");c.fillStyle=tg;c.fillText("AUTO",660,332);c.restore()}
 c.restore()}
function layout(){var W=innerWidth,H=innerHeight,d=Math.min(2,devicePixelRatio||1);cv.width=W*d;cv.height=H*d;cv.style.width=W+"px";cv.style.height=H+"px";S=Math.min(W/LW,H/LH);return[W,H,d]}
function frame(ts){
 if(stopped)return;
 var t=(window.__introFreeze!=null)?window.__introFreeze:(ts-t0)/1000*1.7;if(skipT>=0&&(ts-skipT)/1000>.5){finish();return}
 var L=layout(),W=L[0],H=L[1],d=L[2];c.setTransform(d,0,0,d,0,0);
 draw(t,W,H);
 var fade=Math.max(1-t/.4,0);if(fade>0){c.fillStyle="rgba(251,253,255,"+fade+")";c.fillRect(0,0,W,H)}
 var P2=clamp(t/TOT,0,1);c.fillStyle="rgba(36,89,214,.14)";c.fillRect(0,H-3,W,3);c.fillStyle="#2459d6";c.fillRect(0,H-3,W*P2,3);
 if(skipT>=0){c.fillStyle="rgba(251,253,255,"+clamp((ts-skipT)/500,0,1)+")";c.fillRect(0,0,W,H)}
 if(t>=TOT){finish();return}
 raf=requestAnimationFrame(frame)}
function finish(){if(stopped)return;stopped=true;cancelAnimationFrame(raf);window.removeEventListener("keydown",onKey);window.removeEventListener("pagehide",finish);var r=root;root=null;if(!r)return;r.style.transition="opacity .4s";r.style.opacity="0";setTimeout(function(){document.documentElement.classList.remove("intro");r.textContent="";r.style.opacity=""},420)}
function onKey(e){if(e.key==="Escape"||e.key==="Enter"||e.key===" "){e.preventDefault();skip()}}
function skip(){if(skipT<0)skipT=performance.now()}
function play(){
 if(root)return;root=document.getElementById("intro");if(!root)return;skipT=-1;
 document.documentElement.classList.add("intro");
 cv=document.createElement("canvas");cv.setAttribute("aria-hidden","true");root.appendChild(cv);
 var b=document.createElement("button");b.type="button";b.textContent="Skip";b.className="btn ghost";b.onclick=skip;root.appendChild(b);b.focus({preventScroll:true});
 c=cv.getContext("2d");stopped=false;window.addEventListener("keydown",onKey);window.addEventListener("pagehide",finish);t0=performance.now();raf=requestAnimationFrame(frame)}
play();
})();
