/* =====================================================================
   LOOK & FX: shaded glass, metal and porcelain, a lab wall and bench,
   contact shadows, lit liquids with menisci, glowing hot vessels, gas
   haze with moving molecules, and animated bursts (explosions, flames,
   sparks, smoke, lightning) for reactions. Loaded last.
   ===================================================================== */
(function(){'use strict';
try{
const X=window.LabX,CHEM=X.CHEM,now=()=>Date.now(),NS='http://www.w3.org/2000/svg';
const svgEl=document.getElementById('stage'),COARSE=matchMedia('(pointer:coarse)').matches;

/* ---------- gradients & filters ---------- */
const stop=(o,v,op)=>`<stop offset="${o}" style="stop-color:${v}${op!=null?`;stop-opacity:${op}`:''}"/>`;
const lin=(id,stops,v)=>`<linearGradient id="${id}" ${v?'x1="0" y1="0" x2="0" y2="1"':'x1="0" y1="0" x2="1" y2="0"'}>${stops}</linearGradient>`;
const defs=`
${lin('gGlass',stop(0,'var(--gx-edge)')+stop(.07,'var(--gx-hi)')+stop(.16,'var(--gx-mid)')+stop(.55,'var(--gx-in)')+stop(.82,'var(--gx-mid)')+stop(.93,'var(--gx-hi2)')+stop(1,'var(--gx-edge)'))}
${lin('gGlassS',stop(0,'var(--gx-edge)')+stop(.2,'var(--gx-hi)')+stop(.6,'var(--gx-mid)')+stop(1,'var(--gx-edge)'))}
${lin('gMetal',stop(0,'#6f7881')+stop(.18,'#c9d0d6')+stop(.34,'#f4f6f8')+stop(.52,'#a9b2ba')+stop(.78,'#8b959e')+stop(1,'#5b636b'))}
${lin('gDark',stop(0,'#262c32')+stop(.3,'#5a646e')+stop(.5,'#3e464e')+stop(1,'#1c2126'))}
${lin('gPorc',stop(0,'#d9d4c8')+stop(.25,'#fffdf8')+stop(.6,'#f3efe6')+stop(1,'#c9c2b3'))}
${lin('gWood',stop(0,'#b98d5c')+stop(.4,'#e0c194')+stop(1,'#a07a4c'),1)}
${lin('gCopper',stop(0,'#8f5130')+stop(.3,'#e6a57a')+stop(.55,'#c97b4b')+stop(1,'#7a4227'))}
${lin('gDevice',stop(0,'#f6f8fa')+stop(1,'#c9d0d7'),1)}
${lin('gPlastic',stop(0,'#cfd9e2')+stop(.25,'#ffffff')+stop(.7,'#edf2f6')+stop(1,'#b8c6d2'))}
${lin('gRubber',stop(0,'#8e2f29')+stop(.4,'#d4564c')+stop(1,'#7a2722'))}
${lin('gMat',stop(0,'#6b747d')+stop(1,'#454c54'),1)}
${lin('gLiq',stop(0,'#000',.22)+stop(.14,'#000',.04)+stop(.32,'#fff',.16)+stop(.42,'#fff',.03)+stop(.8,'#000',.06)+stop(1,'#000',.28))}
${lin('gLiqV',stop(0,'#fff',.16)+stop(.12,'#fff',0)+stop(1,'#000',.18),1)}
<radialGradient id="gHot" cx=".5" cy=".7" r=".6">${stop(0,'#fff3b0',.95)+stop(.35,'#ff9a2e',.7)+stop(1,'#ff3d00',0)}</radialGradient>
<radialGradient id="gFlash" cx=".5" cy=".5" r=".5">${stop(0,'#ffffff',1)+stop(.25,'#fff6c8',.95)+stop(.6,'#ffb347',.55)+stop(1,'#ff5a00',0)}</radialGradient>
<radialGradient id="gUV" cx=".5" cy=".5" r=".5">${stop(0,'#b388ff',.55)+stop(1,'#7c4dff',0)}</radialGradient>
<radialGradient id="gShadow" cx=".5" cy=".5" r=".5">${stop(0,'#000',.32)+stop(.6,'#000',.12)+stop(1,'#000',0)}</radialGradient>
<radialGradient id="gSmoke" cx=".5" cy=".5" r=".5">${stop(0,'#8a8f96',.55)+stop(1,'#8a8f96',0)}</radialGradient>
${lin('gBenchTop',stop(0,'var(--bench-back)')+stop(1,'var(--bench-front)'),1)}
${lin('gBenchEdge',stop(0,'var(--bench-edge1)')+stop(1,'var(--bench-edge2)'),1)}
${lin('gWall',stop(0,'var(--wall-top)')+stop(1,'var(--wall-bot)'),1)}
<pattern id="tiles" patternUnits="userSpaceOnUse" width="72" height="36"><rect width="72" height="36" style="fill:url(#gWallTile)"/><path d="M0 .5H72M.5 0V18M36.5 18V36M0 18.5H72" style="stroke:var(--grout);stroke-width:1;fill:none"/></pattern>
${lin('gWallTile',stop(0,'var(--tile-a)')+stop(1,'var(--tile-b)'),1)}
<pattern id="cab" patternUnits="userSpaceOnUse" width="220" height="190" y="${FLOOR+89}"><rect width="220" height="190" style="fill:var(--cab)"/><rect x="8" y="10" width="204" height="170" rx="6" style="fill:var(--cab-panel);stroke:var(--cab-line);stroke-width:1.2"/><rect x="95" y="22" width="30" height="6" rx="3" style="fill:var(--cab-handle)"/></pattern>
${lin('gCabSh',stop(0,'#000',.2)+stop(1,'#000',0),1)}`;
const bgDefs=document.querySelector('#lBg defs');bgDefs.insertAdjacentHTML('beforeend',defs);

/* ---------- lab backdrop: tiled wall, bench top, cabinets ---------- */
/* the room is drawn only over the part of the world in view (resized on every pan/zoom), so no giant shapes are ever painted */
const bench=`<g id="labRoom" aria-hidden="true">
  <rect data-r="tiles" style="fill:url(#tiles)"/><rect data-r="wall" style="fill:url(#gWall);opacity:.55"/>
  <rect data-r="splash" style="fill:var(--splash)"/><rect data-r="top" style="fill:url(#gBenchTop)"/>
  <rect data-r="edge" style="fill:url(#gBenchEdge)"/><rect data-r="lip" style="fill:var(--bench-lip)"/>
  <rect data-r="cab" style="fill:url(#cab)"/><rect data-r="cabsh" style="fill:url(#gCabSh)"/></g>`;
const ROOM={tiles:[null,FLOOR-40],wall:[FLOOR-260,FLOOR-40],splash:[FLOOR-40,FLOOR-35],top:[FLOOR-35,FLOOR+69],edge:[FLOOR+69,FLOOR+89],lip:[FLOOR+69,FLOOR+70.4],cab:[FLOOR+89,null],cabsh:[FLOOR+89,FLOOR+101]};
let roomEls=null;
function sizeRoom(){roomEls=roomEls||[...document.querySelectorAll('#labRoom rect')];const W0=vw()/view.s,H=vh()/view.s,mx=W0*0.5,my=H*0.5,W=W0+2*mx-40,x0=view.x-mx,y0=view.y-my,y1=view.y+H+my;
  for(const r of roomEls){const [a,b]=ROOM[r.dataset.r],top=Math.max(a??y0,y0),bot=Math.min(b??y1,y1);
    if(bot<=top){r.setAttribute('height',0);continue;}r.setAttribute('x',x0.toFixed(1));r.setAttribute('width',(W+40).toFixed(1));r.setAttribute('y',top.toFixed(1));r.setAttribute('height',(bot-top).toFixed(1));}}
document.getElementById('dotRect').insertAdjacentHTML('afterend',bench);
const ug0=updateGrid;updateGrid=function(){ug0();sizeRoom();};sizeRoom();
/* contact shadows sit under the items; effects sit above them */
const lItems=document.getElementById('lItems');
const mk=id=>{const g=document.createElementNS(NS,'g');g.id=id;g.setAttribute('aria-hidden','true');g.style.pointerEvents='none';return g;};
const lSh=mk('lShadow'),lFx=mk('lFx'),lAnim=mk('lAnim');lItems.before(lSh);lItems.after(lFx);lFx.after(lAnim);

/* ---------- CSS ---------- */
const css=document.createElement('style');css.textContent=`
:root{--gx-edge:rgba(120,155,185,.55);--gx-hi:rgba(255,255,255,.85);--gx-hi2:rgba(255,255,255,.55);--gx-mid:rgba(214,232,246,.32);--gx-in:rgba(236,246,253,.14);
  --wall-top:#f4f6f8;--wall-bot:#e3e8ec;--tile-a:#f7f9fa;--tile-b:#eef2f5;--grout:#dde3e8;--splash:#cfd6dc;
  --bench-back:#d3d9de;--bench-front:#e4e8eb;--bench-edge1:#aab3bb;--bench-edge2:#8c96a0;--bench-lip:rgba(255,255,255,.7);
  --cab:#d9dee3;--cab-panel:#e7ebee;--cab-line:#c3cad1;--cab-handle:#9aa4ad;--canvas:#eef2f5}
html.dark{--gx-edge:rgba(150,190,220,.5);--gx-hi:rgba(255,255,255,.4);--gx-hi2:rgba(255,255,255,.22);--gx-mid:rgba(150,190,220,.12);--gx-in:rgba(150,190,220,.05);
  --wall-top:#1a2027;--wall-bot:#151a20;--tile-a:#1b2128;--tile-b:#181d23;--grout:#232a32;--splash:#2a323b;
  --bench-back:#232a31;--bench-front:#2b333b;--bench-edge1:#171c21;--bench-edge2:#0f1317;--bench-lip:rgba(255,255,255,.08);
  --cab:#1c2228;--cab-panel:#20272e;--cab-line:#2b333c;--cab-handle:#48525c;--canvas:#14181d}
#dotRect{display:none}
.g-glass{fill:url(#gGlass)}.g-base{fill:url(#gGlassS)}
.g-metal,.g-gauze{fill:url(#gMetal)}.g-darkm{fill:url(#gDark)}.g-porc{fill:url(#gPorc)}.g-wood{fill:url(#gWood)}
.g-copper{fill:url(#gCopper)}.g-device{fill:url(#gDevice)}.g-plastic{fill:url(#gPlastic)}.g-rubber{fill:url(#gRubber)}.g-mat{fill:url(#gMat)}
.g-hl{stroke-width:2;stroke:rgba(255,255,255,.95)}
.g-liquid{opacity:.82}
.lbl{font-weight:700;letter-spacing:.01em;fill:#4d5965}html.dark .lbl{fill:#a9b4bf}.lbl.on{fill:var(--accent)}
.app{background:radial-gradient(1200px 500px at 50% -10%,var(--accent-soft),transparent 70%)}
.panel{box-shadow:0 1px 2px rgba(20,30,45,.05),0 10px 30px -12px rgba(20,30,45,.18);border-radius:16px}
.stage{background:var(--canvas)}
.tabs{border-radius:12px;padding:4px;background:linear-gradient(180deg,var(--bg),var(--panel))}
.tab{border-radius:9px;transition:background .15s,color .15s;padding:6px 4px;font-size:12px}
.tab[aria-selected="true"]{background:var(--panel);color:var(--ink);box-shadow:0 1px 3px rgba(0,0,0,.12),0 0 0 1px var(--line)}
.card{background:linear-gradient(180deg,var(--panel),var(--bg))}
@media (hover:hover){.card{transition:transform .12s,box-shadow .12s}.card:hover{transform:translateY(-2px);box-shadow:0 8px 18px -10px rgba(30,50,90,.45)}}
.tb{border-radius:10px;transition:border-color .12s,box-shadow .12s}
.tb:hover{box-shadow:0 4px 12px -6px rgba(30,50,90,.35)}
.toast{border-radius:12px}
#stage.shake{animation:shake .35s linear}
@keyframes shake{0%,100%{transform:none}20%{transform:translate(-5px,3px)}40%{transform:translate(5px,-3px)}60%{transform:translate(-4px,-2px)}80%{transform:translate(3px,2px)}}
.stage .flashov{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at var(--fx,50%) var(--fy,50%),rgba(255,250,225,.95),rgba(255,190,90,.35) 30%,transparent 65%);opacity:0;border-radius:inherit}
.stage .flashov.go{animation:flash .55s ease-out}
@keyframes flash{0%{opacity:1}100%{opacity:0}}
.mol{animation:mol var(--d,1.6s) ease-in-out infinite alternate;transform-box:fill-box}
@keyframes mol{from{transform:translate(0,0)}to{transform:translate(var(--mx,6px),var(--my,-5px))}}
.hud{font:700 11px var(--f-ui)}
#stage.panning .mol,#stage.dragging .mol{animation-play-state:paused}
#stage.panning{overflow:visible;will-change:transform}
@media (prefers-reduced-motion:reduce){.mol,#stage.shake,.stage .flashov.go{animation:none}}`;
document.head.appendChild(css);
const flashEl=document.createElement('div');flashEl.className='flashov';document.querySelector('.panel.stage').appendChild(flashEl);
document.querySelector('.brand span').textContent='IGCSE → A Level and beyond · real conditions · infinite bench';

/* ---------- lit liquids, hot glow, gas haze ---------- */
const GASCOL={no2:['#a2461b',.9],cl2:['#bfd34a',.75],br2g:['#c0582a',.85],i2g:['#7b3fa0',.9],so3:['#ffffff',.55],steam:['#ffffff',.35],nh4cls:['#ffffff',.6]};
const c0=contentsSVG;
contentsSVG=function(it,w,h){let s=c0(it,w,h);const d=REG[it.type];if(!d.liquid)return s;const L=d.liquid(w,h);
  const A=X.analyse(it),T=it.state.temp??20,full=fullOf(it),H=L.bottom-L.top;
  const yT=A.V>0?L.bottom-H*Math.min(1,A.V/full):L.bottom;
  let o='';
  if(A.V>0){o+=`<g clip-path="url(#cl-${it.id})"><rect x="-5" y="${yT.toFixed(2)}" width="${w+10}" height="${(L.bottom-yT+2).toFixed(2)}" style="fill:url(#gLiq)"/><rect x="-5" y="${yT.toFixed(2)}" width="${w+10}" height="${(L.bottom-yT+2).toFixed(2)}" style="fill:url(#gLiqV)"/>
      <rect x="-5" y="${(yT-0.3).toFixed(2)}" width="${w+10}" height="1.3" style="fill:rgba(255,255,255,.7)"/><rect x="-5" y="${(yT+1).toFixed(2)}" width="${w+10}" height=".8" style="fill:rgba(0,0,0,.12)"/></g>`;}
  /* gas inside the vessel (kept in sealed vessels, or added from a cylinder) */
  const gas=(it.contents||[]).filter(e=>CHEM[e.c]?.st==='g'&&e.a>1e-7);
  if(gas.length&&yT-L.top>3){const tot=gas.reduce((a,e)=>a+e.a,0);let col=null,op=0;
    gas.forEach(e=>{const gc=GASCOL[e.c];if(gc){const k=Math.min(1,e.a/tot*1.4)*gc[1]*Math.min(1,0.35+Math.log10(1+e.a*4000)/3);if(k>op){op=k;col=gc[0];}}});
    let g=`<clipPath id="gz-${it.id}"><rect x="-5" y="${L.top}" width="${w+10}" height="${Math.max(0,yT-L.top)}"/></clipPath><g clip-path="url(#cl-${it.id})"><g clip-path="url(#gz-${it.id})">`;
    if(col)g+=`<rect x="-5" y="${L.top-4}" width="${w+10}" height="${yT-L.top+8}" style="fill:${col};opacity:${op.toFixed(2)}"/>`;
    const n=Math.min(COARSE?6:10,3+Math.round(Math.log10(1+tot*20000)*2)),spd=T>400?0.5:T>150?0.9:1.5;let r=hash(it.id+'m');const rnd=()=>((r=Math.imul(r^r>>>15,2246822507)>>>0)/4294967296);
    for(let i=0;i<n;i++){const e=gas[i%gas.length],cc=GASCOL[e.c]?.[0]||(e.c==='h2'?'#e0484a':e.c==='o2'?'#3a7bd5':e.c==='n2'?'#6b7b8c':e.c==='nh3'?'#4a9a6a':e.c==='co2'?'#555':e.c==='so2'?'#c9a227':'#8a97a6');
      g+=`<circle class="mol" cx="${(w*0.15+rnd()*w*0.7).toFixed(1)}" cy="${(L.top+3+rnd()*(yT-L.top-6)).toFixed(1)}" r="1.15" style="fill:${cc};opacity:.75;--d:${(spd*(0.7+rnd()*0.6)).toFixed(2)}s;--mx:${((rnd()-0.5)*14).toFixed(1)}px;--my:${((rnd()-0.5)*12).toFixed(1)}px"/>`;}
    o+=g+'</g></g>';}
  /* red/white heat */
  if(T>300){const k=Math.min(1,(T-300)/900);o=`<ellipse cx="${w/2}" cy="${(L.bottom-2).toFixed(1)}" rx="${(w*0.55).toFixed(1)}" ry="${(Math.max(8,H*0.45)).toFixed(1)}" style="fill:url(#gHot);opacity:${(0.25+0.6*k).toFixed(2)}"/>`+o;
    if(A.solids.length)o+=`<g clip-path="url(#cl-${it.id})"><rect x="-5" y="${L.bottom-14}" width="${w+10}" height="16" style="fill:#ff7a1a;opacity:${(0.2+0.55*k).toFixed(2)};mix-blend-mode:screen"/></g>`;}
  if(T<2&&A.V>0)o+=`<path d="${L.d}" style="fill:none;stroke:#e8f6ff;stroke-width:2.2;stroke-dasharray:1.5 2.5;opacity:.9"/>`;
  return s+o;};

/* ---------- shadows, HUD badges, UV glow ---------- */
const C=()=>window.LabCond;
const fmtP=p=>p>=100?Math.round(p)+' atm':p>=1?(+p.toFixed(1))+' atm':(+p.toFixed(2))+' atm';
function drawStatic(){let sh='',fx='';const fs=Math.max(6.5,11/view.s),fl=Math.max(10,12/view.s);
  for(const it of items){const {w,h}=dims(it);
    if(!it.mount&&it.type!=='reagent'){const rx=Math.max(10,w*0.5),y=it.y;sh+=`<ellipse cx="${it.x}" cy="${y-1}" rx="${rx.toFixed(1)}" ry="${Math.max(3,Math.min(7,w*0.08)).toFixed(1)}" style="fill:url(#gShadow)"/>`;}
    if(!isContainer(it))continue;const c=it.state.cond;
    if(c?.uv)fx+=`<ellipse cx="${it.x}" cy="${it.y-h/2}" rx="${w*0.9}" ry="${h*0.7}" style="fill:url(#gUV)"/><g transform="translate(${it.x+w/2+6} ${it.y-h-8})"><rect x="-4" y="-4" width="22" height="9" rx="3" style="fill:#2b2340"/><rect x="-2" y="3" width="18" height="3" rx="1.5" style="fill:#c9a6ff"/><rect x="-2" y="3" width="18" height="2" rx="1" style="fill:#efe4ff"/></g>`;
    const bits=[];if(c?.on){bits.push(Math.round(it.state.temp??20)+' °C');if(C()?.limits(it).P[1]>1)bits.push(fmtP(c.P));}
    if(c?.cat)bits.push(C().CAT[c.cat][0]);if(c?.uv)bits.push('UV');if(c?.stir)bits.push('stirred');
    if(bits.length){const t=bits.join(' · '),tw=t.length*fs*0.56+fs*1.4,y=it.y+fl*(it.mount?1.2:2.9)+fs*0.6,x=it.x;
      fx+=`<g class="hud"><rect x="${(x-tw/2).toFixed(1)}" y="${(y-fs*1.05).toFixed(1)}" width="${tw.toFixed(1)}" height="${(fs*1.6).toFixed(1)}" rx="${(fs*0.8).toFixed(1)}" style="fill:${c?.on?'#1f2a37':'#3a5bc7'};opacity:.92"/>
        <text x="${x.toFixed(1)}" y="${(y+fs*0.05).toFixed(1)}" text-anchor="middle" style="fill:#fff;font-size:${fs.toFixed(1)}px">${t.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</text></g>`;}
    if(c?.cat){const L=REG[it.type].liquid(w,h),x0=it.x-w/2,y0=it.y-h;fx+=`<g transform="translate(${x0} ${y0})"><rect x="${w*0.22}" y="${L.bottom-4}" width="${w*0.56}" height="3.2" rx="1.6" style="fill:${({fe:'#4a4d52',v2o5:'#e0a020',ni:'#8b8f8a',pt:'#e3e6ea',pdc:'#26282b',h3po4:'#e8e4d6',cuzno:'#6a5a4a',al2o3:'#f7f7f2',mno2:'#2a2522',ziegler:'#7a5a9a'})[c.cat]};stroke:rgba(0,0,0,.35);stroke-width:.5"/></g>`;}}
  if(lSh._s!==sh){lSh.innerHTML=sh;lSh._s=sh;}if(lFx._s!==fx){lFx.innerHTML=fx;lFx._s=fx;}}
const rs0=renderStage;renderStage=function(){rs0();drawStatic();};
const up0=updatePositions;updatePositions=function(){up0();drawStatic();};

/* place new equipment on the bench when the bench is in view */
const fs0=freeSpot;freeSpot=function(w,h){const top=view.y,bot=view.y+vh()/view.s;
  if(FLOOR>top+h+20&&FLOOR<bot+4){const cx=view.x+vw()/view.s/2,W=vw()/view.s;
    const free=x=>items.every(o=>{const d=dims(o);return Math.abs(x-o.x)>(w+d.w)/2+40||Math.abs((FLOOR-h/2)-(o.y-d.h/2))>(h+d.h)/2+10;});
    for(let r=0;r<W/2-w/2;r+=12){for(const x of [cx+r,cx-r])if(free(x))return {x,y:FLOOR};}}
  return fs0(w,h);};

/* ---------- animated bursts ---------- */
const FX=[];let raf=0;const lastFx=new Map();
function burst(it,type){const k=it.id+type,t=now();if(t-(lastFx.get(k)||0)<(type==='boom'?1500:650))return;lastFx.set(k,t);
  FX.push({id:it.id,type,t0:t,dur:{boom:900,fire:1200,sparks:1100,glow:1000,smoke:2200,zap:380}[type]||900,seed:Math.random()*1e9});
  if(type==='boom'){const st=document.getElementById('stage');st.classList.remove('shake');void st.getBoundingClientRect();st.classList.add('shake');
    const r=st.getBoundingClientRect(),{h}=dims(it);flashEl.style.setProperty('--fx',((it.x-view.x)*view.s)+'px');flashEl.style.setProperty('--fy',((it.y-h/2-view.y)*view.s)+'px');
    flashEl.classList.remove('go');void flashEl.offsetWidth;flashEl.classList.add('go');}
  if(!raf)raf=requestAnimationFrame(loop);}
function spark(it){burst(it,'zap');}
function loop(){raf=0;const t=now();let s='';
  for(let i=FX.length-1;i>=0;i--){const f=FX[i],p=(t-f.t0)/f.dur;if(p>=1){FX.splice(i,1);continue;}const it=byId(f.id);if(!it)continue;
    const {w,h}=dims(it),cx=it.x,top=it.y-h,mid=it.y-h/2;let r=f.seed;const rnd=()=>((r=Math.imul(r^r>>>15,2246822507)>>>0)/4294967296);
    if(f.type==='boom'){const R=20+p*Math.max(w,h)*2.2;s+=`<circle cx="${cx}" cy="${mid}" r="${R.toFixed(1)}" style="fill:url(#gFlash);opacity:${(1-p).toFixed(2)}"/>`;
      for(let k=0;k<14;k++){const a=rnd()*Math.PI*2,d=p*(60+rnd()*90);s+=`<circle cx="${(cx+Math.cos(a)*d).toFixed(1)}" cy="${(mid+Math.sin(a)*d+p*p*40).toFixed(1)}" r="${(2.2*(1-p)+.4).toFixed(2)}" style="fill:#ffd36b"/>`;}}
    else if(f.type==='fire'){for(let k=0;k<4;k++){const x=cx+(rnd()-0.5)*w*0.5,hh=(26+rnd()*30)*(0.6+0.4*Math.sin((t/90)+k))*(1-p*0.3),ww=8+rnd()*10;
        s+=`<path d="M${(x-ww/2).toFixed(1)},${top+4} Q${(x-ww/2-3).toFixed(1)},${(top-hh*0.5).toFixed(1)} ${(x+(rnd()-0.5)*6).toFixed(1)},${(top-hh).toFixed(1)} Q${(x+ww/2+3).toFixed(1)},${(top-hh*0.5).toFixed(1)} ${(x+ww/2).toFixed(1)},${top+4} Z" style="fill:${k%2?'#ffb52e':'#ff6a1a'};opacity:${(0.85*(1-p)).toFixed(2)}"/>`;}
      s+=`<ellipse cx="${cx}" cy="${top}" rx="${w*0.7}" ry="${h*0.3}" style="fill:url(#gHot);opacity:${(0.6*(1-p)).toFixed(2)}"/>`;}
    else if(f.type==='sparks'){for(let k=0;k<18;k++){const a=-Math.PI/2+(rnd()-0.5)*2.2,v=50+rnd()*80,x=cx+Math.cos(a)*v*p,y=top+Math.sin(a)*v*p+90*p*p;
        s+=`<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x-Math.cos(a)*5).toFixed(1)}" y2="${(y-Math.sin(a)*5+3*p).toFixed(1)}" style="stroke:${k%3?'#ffcc4d':'#ff7a1a'};stroke-width:1.6;stroke-linecap:round;opacity:${(1-p).toFixed(2)}"/>`;}}
    else if(f.type==='glow'){s+=`<ellipse cx="${cx}" cy="${it.y-h*0.25}" rx="${w*0.75}" ry="${h*0.45}" style="fill:url(#gHot);opacity:${(0.75*Math.sin(Math.PI*p)).toFixed(2)}"/>`;}
    else if(f.type==='smoke'){for(let k=0;k<5;k++){const q=(p+k/5)%1;s+=`<circle cx="${(cx+(rnd()-0.5)*w*0.6+Math.sin(q*6+k)*6).toFixed(1)}" cy="${(top-q*90).toFixed(1)}" r="${(8+q*22).toFixed(1)}" style="fill:url(#gSmoke);opacity:${(0.8*(1-q)*(1-p*0.5)).toFixed(2)}"/>`;}}
    else if(f.type==='zap'){const L=REG[it.type].liquid?.(w,h),y0=it.y-h+(L?L.top:10),y1=it.y-h+(L?L.bottom:h)-4;let d=`M${cx-w*0.18},${y0+4}`;const n=6;
      for(let k=1;k<=n;k++)d+=` L${(cx-w*0.18+(w*0.36)*k/n+(rnd()-0.5)*10).toFixed(1)},${(y0+4+(y1-y0-8)*(k%2?0.65:0.3)+(rnd()-0.5)*8).toFixed(1)}`;
      s+=`<path d="${d}" style="fill:none;stroke:#bfe3ff;stroke-width:5;stroke-linejoin:round;opacity:${(0.45*(1-p)).toFixed(2)}"/><path d="${d}" style="fill:none;stroke:#fff;stroke-width:1.3;stroke-linejoin:round;opacity:${(1-p).toFixed(2)}"/>`;}}
  lAnim.innerHTML=s;if(FX.length)raf=requestAnimationFrame(loop);}
window.LabFX={burst,spark};

/* ---------- one render per frame ---------- */
{const rsReal=renderStage,upReal=updatePositions;let qS=0,qP=0;
  renderStage=function(){if(qS)return;qS=requestAnimationFrame(()=>{qS=0;if(qP){cancelAnimationFrame(qP);qP=0;}rsReal();});};
  updatePositions=function(){if(qS||qP)return;qP=requestAnimationFrame(()=>{qP=0;upReal();});};
  /* panning: move the drawn picture with a GPU transform and only redo the real view (a full SVG layout) when the finger lifts,
     or when it has moved far enough that the pre-drawn margin would run out */
  const avReal=applyView;let qA=0,base=null;
  const real=()=>{base={x:view.x,y:view.y,s:view.s};svgEl.style.transform='';avReal();};
  applyView=function(){if(qA)return;qA=requestAnimationFrame(()=>{qA=0;
    if(svgEl.classList.contains('panning')&&base&&base.s===view.s){const dx=(base.x-view.x)*view.s,dy=(base.y-view.y)*view.s;
      if(Math.abs(dx)<svgEl.clientWidth*0.45&&Math.abs(dy)<svgEl.clientHeight*0.45){svgEl.style.transform=`translate3d(${dx.toFixed(1)}px,${dy.toFixed(1)}px,0)`;return;}}
    real();});};
  const end=()=>{if(svgEl.style.transform){cancelAnimationFrame(qA);qA=0;real();}};
  svgEl.addEventListener('pointerup',end);svgEl.addEventListener('pointercancel',end);
  base={x:view.x,y:view.y,s:view.s};
  /* nothing to do while the tab is hidden */
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)renderStage();});}

}catch(e){console.error('Lab FX failed',e);}
})();
