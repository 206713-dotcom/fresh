/* =====================================================================
   TOOLKIT: a small 🧰 button at the top-left of the bench opens the
   everyday lab extras: stopwatch, countdown timer, results table, graph
   (best-fit line, draw-your-own line with gradient, tangent), data
   logger, ruler, protractor, calculator, Mr calculator, unit converter
   and a lab notebook. Each opens as a small window you can drag around.
   ===================================================================== */
(function(){'use strict';
try{
const $=s=>document.querySelector(s),stage=document.querySelector('section.stage');if(!stage)return;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LS={get(k,d){try{const v=localStorage.getItem('lab.tk.'+k);return v?JSON.parse(v):d;}catch(e){return d;}},set(k,v){try{localStorage.setItem('lab.tk.'+k,JSON.stringify(v));}catch(e){}}};
const fmt=(v,d=4)=>{if(v==null||!isFinite(v))return '–';const a=Math.abs(v);if(a!==0&&(a>=1e6||a<1e-3))return v.toExponential(3).replace('e',' × 10^');return String(+v.toPrecision(d));};
const MOB=()=>matchMedia('(max-width:640px)').matches;

/* ---------------- style ---------------- */
const css=document.createElement('style');css.textContent=`
.tk-btn{position:absolute;left:10px;top:10px;z-index:25;display:flex;align-items:center;gap:6px;height:30px;padding:0 10px 0 8px;border-radius:9px;border:1px solid var(--line);background:var(--panel);color:var(--ink);font:600 12px var(--f-ui);cursor:pointer;box-shadow:0 2px 8px -4px rgba(0,0,0,.25)}
.tk-btn:hover,.tk-btn[aria-expanded=true]{border-color:var(--accent);color:var(--accent)}
.tk-btn .n{min-width:16px;height:16px;border-radius:8px;background:var(--accent);color:#fff;font-size:10px;display:none;place-items:center;padding:0 4px}
.tk-btn .n.on{display:grid}
section.stage .hint{left:122px}
.tk-menu{position:absolute;left:10px;top:46px;z-index:40;width:292px;padding:8px;border-radius:14px;border:1px solid var(--line);background:var(--panel);box-shadow:0 16px 40px -16px rgba(0,0,0,.4);display:none}
.tk-menu.on{display:block}
.tk-menu h5{margin:4px 6px 6px;font:700 10.5px var(--f-ui);letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.tk-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-bottom:6px}
.tk-grid button{display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 4px;border:1px solid transparent;border-radius:10px;background:transparent;color:var(--ink);font:600 11px var(--f-ui);cursor:pointer}
.tk-grid button:hover{background:var(--accent-soft);border-color:var(--line)}
.tk-grid button[aria-pressed=true]{border-color:var(--accent);background:var(--accent-soft)}
.tk-grid i{font-style:normal;font-size:19px;line-height:1}
.tk-win{position:absolute;z-index:31;min-width:220px;max-width:calc(100% - 16px);border-radius:14px;border:1px solid var(--line);background:var(--panel);color:var(--ink);box-shadow:0 18px 44px -18px rgba(0,0,0,.45);display:flex;flex-direction:column;max-height:calc(100% - 16px)}
.tk-win>header{display:flex;align-items:center;gap:8px;padding:7px 7px 7px 11px;border-bottom:1px solid var(--line);cursor:grab;touch-action:none;user-select:none}
.tk-win>header b{flex:1;font:700 12.5px var(--f-ui)}
.tk-win>header button{width:24px;height:24px;border:0;border-radius:7px;background:transparent;color:var(--muted);font-size:15px;cursor:pointer}
.tk-win>header button:hover{background:var(--accent-soft);color:var(--ink)}
.tk-body{padding:10px 11px 11px;overflow:auto;display:flex;flex-direction:column;gap:8px;font:12.5px/1.4 var(--f-ui)}
.tk-body>*{flex-shrink:0}
.tk-row{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.tk-b{padding:5px 10px;border:1px solid var(--line);border-radius:8px;background:var(--panel);color:var(--ink);font:600 12px var(--f-ui);cursor:pointer}
.tk-b:hover{border-color:var(--accent)}.tk-b.pri{background:var(--accent);border-color:var(--accent);color:#fff}
.tk-b.sm{padding:3px 7px;font-size:11px}
.tk-big{font:700 34px/1 var(--f-num);font-variant-numeric:tabular-nums;letter-spacing:.02em;text-align:center;padding:4px 0}
.tk-mut{color:var(--muted);font-size:11.5px}
.tk-in{padding:5px 7px;border:1px solid var(--line);border-radius:7px;background:var(--panel);color:var(--ink);font:600 12.5px var(--f-num);min-width:0}
.tk-in:focus{outline:2px solid var(--accent);outline-offset:0}
.tk-laps{max-height:110px;overflow:auto;font:12px var(--f-num);display:flex;flex-direction:column-reverse}
.tk-laps div{display:flex;justify-content:space-between;padding:2px 2px;border-bottom:1px dashed var(--line)}
.tk-tab{border-collapse:collapse;font:12px var(--f-num)}
.tk-tab th,.tk-tab td{border:1px solid var(--line);padding:0}
.tk-tab th{background:var(--accent-soft);font:700 11px var(--f-ui)}
.tk-tab input{width:74px;border:0;background:transparent;color:var(--ink);font:inherit;padding:4px 5px;text-align:center}
.tk-tab th input{font-weight:700}
.tk-tab td.n{color:var(--muted);text-align:center;width:24px;font-size:10.5px}
.tk-tab input:focus{outline:2px solid var(--accent);outline-offset:-2px}
.tk-graph svg{display:block;width:100%;height:auto;background:var(--panel);border:1px solid var(--line);border-radius:8px;touch-action:none}
.tk-graph .ax{stroke:var(--ink);stroke-width:1.2}.tk-graph .gr{stroke:var(--line);stroke-width:.6}.tk-graph .gr2{stroke:var(--line);stroke-width:.25}
.tk-graph text{font:10px var(--f-num);fill:var(--muted)}
.tk-graph .pt{stroke:#c0392b;stroke-width:1.6}
.tk-graph .fit{stroke:var(--accent);stroke-width:1.6;fill:none}.tk-graph .usr{stroke:#1e9e6a;stroke-width:1.6}.tk-graph .tan{stroke:#d98a00;stroke-width:1.4;stroke-dasharray:5 3}
.tk-res{font:12px var(--f-num);background:var(--accent-soft);border-radius:8px;padding:6px 8px;line-height:1.5}
.tk-calc .disp{font:600 15px var(--f-num);text-align:right;padding:8px;border:1px solid var(--line);border-radius:8px;min-height:20px;overflow-wrap:anywhere}
.tk-calc .res{font:700 22px var(--f-num);text-align:right}
.tk-keys{display:grid;grid-template-columns:repeat(5,1fr);gap:4px}
.tk-keys button{padding:7px 0;border:1px solid var(--line);border-radius:7px;background:var(--panel);color:var(--ink);font:600 12.5px var(--f-num);cursor:pointer}
.tk-keys button:hover{border-color:var(--accent)}.tk-keys .op{background:var(--accent-soft)}.tk-keys .eq{background:var(--accent);color:#fff;border-color:var(--accent)}
.tk-note{width:100%;min-height:170px;resize:vertical;border:1px solid var(--line);border-radius:8px;padding:8px;background:var(--panel);color:var(--ink);font:12.5px/1.5 var(--f-ui);box-sizing:border-box}
.tk-ring{width:120px;height:120px;margin:0 auto;position:relative}.tk-ring svg{width:100%;height:100%;transform:rotate(-90deg)}
.tk-ring .t{position:absolute;inset:0;display:grid;place-items:center;font:700 22px var(--f-num)}
.tk-win.ring{animation:tkRing .5s 6 alternate}@keyframes tkRing{to{box-shadow:0 0 0 4px #e74c3c}}
.tk-ov{position:absolute;z-index:34;touch-action:none;cursor:move;user-select:none;transform-origin:0 50%}
.tk-ov .rot{position:absolute;width:22px;height:22px;border-radius:50%;background:var(--accent);color:#fff;display:grid;place-items:center;font-size:12px;cursor:grab;box-shadow:0 2px 6px rgba(0,0,0,.3)}
.tk-ov .cls{position:absolute;width:20px;height:20px;border-radius:50%;background:#555;color:#fff;display:grid;place-items:center;font-size:12px;cursor:pointer;border:0}
.tk-ov .ang{position:absolute;font:700 10px var(--f-num);background:rgba(0,0,0,.65);color:#fff;border-radius:5px;padding:1px 4px;white-space:nowrap}
@media (max-width:640px){.tk-btn{height:28px;font-size:11px;left:6px;top:6px}.tk-menu{left:6px;top:40px;width:calc(100% - 12px)}.tk-grid{grid-template-columns:repeat(4,1fr)}
  .tk-win{position:fixed;left:8px!important;right:8px;width:auto!important;top:auto!important;bottom:8px;max-height:70vh;z-index:1000!important}.tk-big{font-size:28px}}`;
document.head.appendChild(css);

/* ---------------- button + menu ---------------- */
const TOOLS=[['stopwatch','⏱️','Stopwatch'],['timer','⏲️','Timer'],['table','📋','Results table'],['graph','📈','Graph'],['logger','📟','Data logger'],['ruler','📏','Ruler'],
  ['protractor','📐','Protractor'],['calc','🧮','Calculator'],['mr','⚛️','Mr calculator'],['units','🔁','Unit converter'],['notes','📓','Lab notebook'],['consts','📖','Data sheet']];
const btn=document.createElement('button');btn.className='tk-btn';btn.type='button';btn.title='Toolkit: stopwatch, table, graph, ruler, calculator…';btn.setAttribute('aria-expanded','false');
btn.innerHTML='<span aria-hidden="true">🧰</span>Toolkit<span class="n"></span>';
const menu=document.createElement('div');menu.className='tk-menu';menu.setAttribute('role','menu');
menu.innerHTML='<h5>Lab toolkit</h5><div class="tk-grid">'+TOOLS.map(([k,i,n])=>`<button type="button" data-t="${k}" aria-pressed="false"><i>${i}</i>${n}</button>`).join('')+'</div><div class="tk-mut" style="margin:0 6px 2px">Tools open as small windows you can drag. Tap again to close.</div>';
stage.append(btn,menu);
const openMenu=on=>{menu.classList.toggle('on',on);btn.setAttribute('aria-expanded',on);};
btn.addEventListener('click',e=>{e.stopPropagation();openMenu(!menu.classList.contains('on'));});
['pointerdown','click'].forEach(ev=>{btn.addEventListener(ev,e=>e.stopPropagation());menu.addEventListener(ev,e=>e.stopPropagation());});
document.addEventListener('pointerdown',e=>{if(!menu.contains(e.target)&&e.target!==btn)openMenu(false);});
menu.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;toggle(b.dataset.t);openMenu(false);});
const open={};
function sync(){const n=Object.keys(open).length;menu.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',!!open[b.dataset.t]));const c=btn.querySelector('.n');c.textContent=n;c.classList.toggle('on',n>0);}
function toggle(k){if(open[k]){open[k].close();return;}open[k]=(k==='ruler'||k==='protractor'?OVER:WIN)[k]();sync();}

/* ---------------- windows ---------------- */
let zTop=31,place=0;
function win(key,title,w,build){const el=document.createElement('div');el.className='tk-win';el.style.width=w+'px';
  const R=stage.getBoundingClientRect(),x=Math.max(10,R.width-w-14-(place%5)*30),y=48+(place%5)*26;place++;
  el.style.left=x+'px';el.style.top=y+'px';el.style.zIndex=++zTop;
  el.innerHTML=`<header><b>${title}</b><button type="button" class="mn" aria-label="Minimise">–</button><button type="button" class="x" aria-label="Close">×</button></header><div class="tk-body"></div>`;
  stage.appendChild(el);const body=el.querySelector('.tk-body');
  ['pointerdown','wheel','click','dblclick','keydown'].forEach(ev=>el.addEventListener(ev,e=>e.stopPropagation(),{passive:ev!=='wheel'?true:true}));
  el.addEventListener('pointerdown',()=>{el.style.zIndex=++zTop;});
  const hd=el.querySelector('header');let dr=null;
  hd.addEventListener('pointerdown',e=>{if(e.target.closest('button')||MOB())return;dr={x:e.clientX,y:e.clientY,l:el.offsetLeft,t:el.offsetTop};hd.setPointerCapture(e.pointerId);hd.style.cursor='grabbing';});
  hd.addEventListener('pointermove',e=>{if(!dr)return;const W=stage.clientWidth,H=stage.clientHeight;el.style.left=Math.max(-el.offsetWidth+60,Math.min(W-60,dr.l+e.clientX-dr.x))+'px';el.style.top=Math.max(0,Math.min(H-36,dr.t+e.clientY-dr.y))+'px';});
  hd.addEventListener('pointerup',()=>{dr=null;hd.style.cursor='';});
  const api={el,body,cleanup:[],close(){api.cleanup.forEach(f=>f());el.remove();delete open[key];sync();}};
  el.querySelector('.x').onclick=api.close;el.querySelector('.mn').onclick=()=>{body.hidden=!body.hidden;el.querySelector('.mn').textContent=body.hidden?'+':'–';};
  build(api);return api;}

/* shared results table (the graph and logger read and write it) */
const TB=LS.get('table',{cols:[{n:'Time',u:'s'},{n:'Temperature',u:'°C'}],rows:[['',''],['',''],['',''],['',''],['','']]});
const tbSave=()=>{LS.set('table',TB);bus.forEach(f=>f());};const bus=new Set();
function tbAppend(vals){const r=TB.rows.find(r=>r.every(v=>v===''));const row=TB.cols.map((_,i)=>vals[i]!=null?String(vals[i]):'');if(r)r.splice(0,r.length,...row);else TB.rows.push(row);tbSave();}
const num=v=>{const x=parseFloat(String(v).replace('−','-'));return isFinite(x)?x:null;};

/* timing shared by stopwatch and logger */
const SW={run:false,t0:0,acc:0,laps:[],get t(){return (this.acc+(this.run?performance.now()-this.t0:0))/1000;}};
const fmtSW=s=>{const m=Math.floor(s/60),r=s-m*60;return `${String(m).padStart(2,'0')}:${r.toFixed(2).padStart(5,'0')}`;};

const WIN={
stopwatch:()=>win('stopwatch','⏱️ Stopwatch',236,api=>{const b=api.body;
  b.innerHTML=`<div class="tk-big" id="swD">00:00.00</div><div class="tk-row" style="justify-content:center"><button class="tk-b pri" data-a="go">Start</button><button class="tk-b" data-a="lap">Lap</button><button class="tk-b" data-a="rst">Reset</button></div>
    <div class="tk-laps"></div><div class="tk-row"><button class="tk-b sm" data-a="tab">Laps → results table</button></div><div class="tk-mut">Real seconds. With "Time ×5" on, the bench runs faster than the stopwatch.</div>`;
  const D=b.querySelector('#swD'),go=b.querySelector('[data-a=go]'),L=b.querySelector('.tk-laps');
  const paintL=()=>{L.innerHTML=SW.laps.map((t,i)=>`<div><span>Lap ${i+1}</span><span>${fmtSW(t)}</span></div>`).join('');};paintL();
  const f=()=>{D.textContent=fmtSW(SW.t);go.textContent=SW.run?'Stop':(SW.acc?'Resume':'Start');go.classList.toggle('pri',!SW.run);};const iv=setInterval(f,50);api.cleanup.push(()=>clearInterval(iv));f();
  b.addEventListener('click',e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;
    if(a==='go'){if(SW.run){SW.acc+=performance.now()-SW.t0;SW.run=false;}else{SW.t0=performance.now();SW.run=true;}}
    else if(a==='lap'&&SW.t>0){SW.laps.push(SW.t);paintL();}
    else if(a==='rst'){SW.run=false;SW.acc=0;SW.laps=[];paintL();}
    else if(a==='tab'&&SW.laps.length){SW.laps.forEach(t=>tbAppend([t.toFixed(2)]));if(!open.table)toggle('table');}f();});}),

timer:()=>win('timer','⏲️ Countdown timer',236,api=>{const b=api.body;let tot=60,left=60,run=false,last=0;
  b.innerHTML=`<div class="tk-ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" style="fill:none;stroke:var(--line);stroke-width:8"/><circle id="tmA" cx="60" cy="60" r="52" style="fill:none;stroke:var(--accent);stroke-width:8;stroke-linecap:round;stroke-dasharray:326.7"/></svg><div class="t" id="tmD">1:00</div></div>
    <div class="tk-row" style="justify-content:center"><input class="tk-in" id="tmM" type="number" min="0" max="999" value="1" style="width:52px" aria-label="Minutes"> min <input class="tk-in" id="tmS" type="number" min="0" max="59" value="0" style="width:52px" aria-label="Seconds"> s</div>
    <div class="tk-row" style="justify-content:center">${[10,30,60,120,300,600].map(s=>`<button class="tk-b sm" data-p="${s}">${s<60?s+' s':s/60+' min'}</button>`).join('')}</div>
    <div class="tk-row" style="justify-content:center"><button class="tk-b pri" data-a="go">Start</button><button class="tk-b" data-a="rst">Reset</button></div>`;
  const D=b.querySelector('#tmD'),A=b.querySelector('#tmA'),M=b.querySelector('#tmM'),S=b.querySelector('#tmS'),go=b.querySelector('[data-a=go]');
  const show=()=>{const s=Math.ceil(left);D.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;A.style.strokeDashoffset=(326.7*(1-left/Math.max(1,tot))).toFixed(1);go.textContent=run?'Pause':'Start';};
  const setT=s=>{tot=left=Math.max(1,s);run=false;M.value=Math.floor(tot/60);S.value=tot%60;show();};
  const beep=()=>{try{const C=new (window.AudioContext||window.webkitAudioContext)();[0,0.35,0.7].forEach(d=>{const o=C.createOscillator(),g=C.createGain();o.frequency.value=880;o.connect(g);g.connect(C.destination);g.gain.setValueAtTime(0.0001,C.currentTime+d);g.gain.exponentialRampToValueAtTime(0.25,C.currentTime+d+0.02);g.gain.exponentialRampToValueAtTime(0.0001,C.currentTime+d+0.3);o.start(C.currentTime+d);o.stop(C.currentTime+d+0.32);});}catch(e){}};
  const iv=setInterval(()=>{if(!run)return;const n=performance.now();left-=(n-last)/1000;last=n;if(left<=0){left=0;run=false;beep();api.el.classList.remove('ring');void api.el.offsetWidth;api.el.classList.add('ring');}show();},100);api.cleanup.push(()=>clearInterval(iv));
  [M,S].forEach(x=>x.onchange=()=>setT((+M.value||0)*60+(+S.value||0)));
  b.addEventListener('click',e=>{const p=e.target.closest('[data-p]');if(p){setT(+p.dataset.p);return;}const a=e.target.closest('[data-a]')?.dataset.a;
    if(a==='go'){if(!run&&left<=0)left=tot;run=!run;last=performance.now();api.el.classList.remove('ring');}else if(a==='rst'){left=tot;run=false;api.el.classList.remove('ring');}show();});show();}),

table:()=>win('table','📋 Results table',360,api=>{const b=api.body;
  const paint=()=>{b.innerHTML=`<div style="overflow:auto;max-height:260px"><table class="tk-tab"><thead><tr><th></th>${TB.cols.map((c,i)=>`<th><input data-h="${i}" value="${esc(c.n)}" aria-label="Column name"><input data-u="${i}" value="${esc(c.u)}" placeholder="unit" aria-label="Unit" style="font-weight:500;color:var(--muted);font-size:10.5px;padding-top:0"></th>`).join('')}</tr></thead>
    <tbody>${TB.rows.map((r,ri)=>`<tr><td class="n">${ri+1}</td>${TB.cols.map((_,ci)=>`<td><input data-r="${ri}" data-c="${ci}" value="${esc(r[ci]??'')}" inputmode="decimal"></td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <div class="tk-row"><button class="tk-b sm" data-a="row">+ Row</button><button class="tk-b sm" data-a="col">+ Column</button><button class="tk-b sm" data-a="dcol">− Column</button><button class="tk-b sm" data-a="mean">+ Mean column</button></div>
    <div class="tk-row"><button class="tk-b sm" data-a="graph">📈 Graph it</button><button class="tk-b sm" data-a="csv">Copy (for Excel)</button><button class="tk-b sm" data-a="clr">Clear</button></div>
    <div class="tk-mut">Headings: quantity + unit (e.g. Time / s). Tab moves along a row, Enter goes down.</div>`;};
  paint();const re=()=>{if(!b.contains(document.activeElement))paint();};bus.add(re);api.cleanup.push(()=>bus.delete(re));
  b.addEventListener('input',e=>{const t=e.target,d=t.dataset;if(d.h!=null)TB.cols[d.h].n=t.value;else if(d.u!=null)TB.cols[d.u].u=t.value;else if(d.r!=null)TB.rows[d.r][d.c]=t.value;LS.set('table',TB);bus.forEach(f=>f!==re&&f());});
  b.addEventListener('keydown',e=>{const d=e.target.dataset;if(e.key==='Enter'&&d.r!=null){e.preventDefault();let r=+d.r+1;if(r>=TB.rows.length){TB.rows.push(TB.cols.map(()=>''));tbSave();paint();}b.querySelector(`[data-r="${r}"][data-c="${d.c}"]`)?.focus();}});
  b.addEventListener('click',e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;
    if(a==='row')TB.rows.push(TB.cols.map(()=>''));
    else if(a==='col'&&TB.cols.length<8){TB.cols.push({n:'Column '+(TB.cols.length+1),u:''});TB.rows.forEach(r=>r.push(''));}
    else if(a==='dcol'&&TB.cols.length>1){TB.cols.pop();TB.rows.forEach(r=>r.pop());}
    else if(a==='mean'&&TB.cols.length<8){const nums=TB.cols.map((c,i)=>i).filter(i=>i>0);TB.cols.push({n:'Mean',u:TB.cols[1]?.u||''});TB.rows.forEach(r=>{const v=nums.map(i=>num(r[i])).filter(x=>x!=null);r.push(v.length?(+(v.reduce((a,b)=>a+b,0)/v.length).toPrecision(4)).toString():'');});}
    else if(a==='clr'){if(!confirmInline(e.target))return;TB.rows=TB.cols.length?[0,1,2,3,4].map(()=>TB.cols.map(()=>'')):[];}
    else if(a==='csv'){const txt=[TB.cols.map(c=>c.u?`${c.n} / ${c.u}`:c.n).join('\t'),...TB.rows.filter(r=>r.some(v=>v!=='')).map(r=>r.join('\t'))].join('\n');navigator.clipboard?.writeText(txt).then(()=>{e.target.textContent='Copied ✓';setTimeout(()=>e.target.textContent='Copy (for Excel)',1400);});return;}
    else if(a==='graph'){if(!open.graph)toggle('graph');return;}
    tbSave();paint();});}),

graph:()=>win('graph','📈 Graph',420,api=>{const b=api.body;const G=LS.get('graph',{x:0,y:1,fit:'line',tx:''});let usr=null,drawing=false;
  b.classList.add('tk-graph');
  b.innerHTML=`<div class="tk-row"><label class="tk-mut">x <select class="tk-in" data-g="x"></select></label><label class="tk-mut">y <select class="tk-in" data-g="y"></select></label>
    <select class="tk-in" data-g="fit" aria-label="Line"><option value="none">Points only</option><option value="line">Best-fit straight line</option><option value="origin">Line through origin</option><option value="curve">Smooth curve</option></select></div>
    <svg viewBox="0 0 400 270" role="img" aria-label="Graph"></svg>
    <div class="tk-row"><button class="tk-b sm" data-a="draw">✏️ Draw my own line</button><label class="tk-mut">Tangent at x = <input class="tk-in" data-g="tx" style="width:64px" inputmode="decimal"></label><button class="tk-b sm" data-a="png">Save picture</button></div>
    <div class="tk-res"></div>`;
  const svg=b.querySelector('svg'),res=b.querySelector('.tk-res'),sx=b.querySelector('[data-g=x]'),sy=b.querySelector('[data-g=y]'),sf=b.querySelector('[data-g=fit]'),tx=b.querySelector('[data-g=tx]');
  const X0=48,X1=388,Y0=14,Y1=232;let sc=null;
  const nice=(lo,hi)=>{if(lo===hi){lo-=1;hi+=1;}const span=hi-lo,st0=Math.pow(10,Math.floor(Math.log10(span/5))),st=[1,2,5,10].map(k=>k*st0).find(s=>span/s<=6)||st0*10;return {lo:Math.floor(lo/st)*st,hi:Math.ceil(hi/st)*st,st};};
  const lab=c=>c?(c.u?`${c.n} / ${c.u}`:c.n):'';
  function paint(){const opts=TB.cols.map((c,i)=>`<option value="${i}">${esc(lab(c))}</option>`).join('');sx.innerHTML=opts;sy.innerHTML=opts;
    G.x=Math.min(G.x,TB.cols.length-1);G.y=Math.min(G.y,TB.cols.length-1);sx.value=G.x;sy.value=G.y;sf.value=G.fit;if(document.activeElement!==tx)tx.value=G.tx;
    const P=TB.rows.map(r=>[num(r[G.x]),num(r[G.y])]).filter(p=>p[0]!=null&&p[1]!=null).sort((a,b)=>a[0]-b[0]);
    let s='';const out=[];
    if(!P.length){svg.innerHTML=`<text x="200" y="130" text-anchor="middle">Type numbers into the results table to plot them</text>`;res.innerHTML='Pick the x (independent) and y (dependent) columns above.';sc=null;return;}
    const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]);let ax=nice(Math.min(0,...xs),Math.max(...xs)),ay=nice(Math.min(0,...ys),Math.max(...ys));
    if(Math.min(...xs)>0&&Math.min(...xs)>(Math.max(...xs)-Math.min(...xs))*2)ax=nice(Math.min(...xs),Math.max(...xs));
    if(Math.min(...ys)>0&&Math.min(...ys)>(Math.max(...ys)-Math.min(...ys))*2)ay=nice(Math.min(...ys),Math.max(...ys));
    const X=v=>X0+(v-ax.lo)/(ax.hi-ax.lo)*(X1-X0),Y=v=>Y1-(v-ay.lo)/(ay.hi-ay.lo)*(Y1-Y0);sc={X,Y,iX:px=>ax.lo+(px-X0)/(X1-X0)*(ax.hi-ax.lo),iY:py=>ay.lo+(Y1-py)/(Y1-Y0)*(ay.hi-ay.lo)};
    for(let v=ax.lo;v<=ax.hi+1e-9;v+=ax.st/5){const big=Math.abs(v/ax.st-Math.round(v/ax.st))<1e-6;s+=`<line class="${big?'gr':'gr2'}" x1="${X(v)}" y1="${Y0}" x2="${X(v)}" y2="${Y1}"/>`;if(big)s+=`<text x="${X(v)}" y="${Y1+13}" text-anchor="middle">${+v.toPrecision(6)}</text>`;}
    for(let v=ay.lo;v<=ay.hi+1e-9;v+=ay.st/5){const big=Math.abs(v/ay.st-Math.round(v/ay.st))<1e-6;s+=`<line class="${big?'gr':'gr2'}" x1="${X0}" y1="${Y(v)}" x2="${X1}" y2="${Y(v)}"/>`;if(big)s+=`<text x="${X0-5}" y="${Y(v)+3}" text-anchor="end">${+v.toPrecision(6)}</text>`;}
    s+=`<line class="ax" x1="${X0}" y1="${Y1}" x2="${X1}" y2="${Y1}"/><line class="ax" x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1}"/>`;
    s+=`<text x="${(X0+X1)/2}" y="${Y1+30}" text-anchor="middle" style="fill:var(--ink);font-weight:700">${esc(lab(TB.cols[G.x]))}</text><text transform="translate(12 ${(Y0+Y1)/2}) rotate(-90)" text-anchor="middle" style="fill:var(--ink);font-weight:700">${esc(lab(TB.cols[G.y]))}</text>`;
    const n=P.length,mx=xs.reduce((a,b)=>a+b,0)/n,my=ys.reduce((a,b)=>a+b,0)/n;
    if((G.fit==='line'||G.fit==='origin')&&n>=2){let m,c;if(G.fit==='origin'){m=P.reduce((a,p)=>a+p[0]*p[1],0)/P.reduce((a,p)=>a+p[0]*p[0],0);c=0;}else{const sxx=P.reduce((a,p)=>a+(p[0]-mx)**2,0),sxy=P.reduce((a,p)=>a+(p[0]-mx)*(p[1]-my),0);m=sxx?sxy/sxx:0;c=my-m*mx;}
      const ssr=P.reduce((a,p)=>a+(p[1]-(m*p[0]+c))**2,0),sst=P.reduce((a,p)=>a+(p[1]-my)**2,0),r2=sst?1-ssr/sst:1;
      const xa=G.fit==='origin'?Math.max(ax.lo,0):ax.lo,xb=ax.hi;s+=`<line class="fit" x1="${X(xa)}" y1="${Y(m*xa+c)}" x2="${X(xb)}" y2="${Y(m*xb+c)}" clip-path="url(#gclip)"/>`;
      out.push(`Best fit: <b>y = ${fmt(m)}x ${c<0?'−':'+'} ${fmt(Math.abs(c))}</b> · gradient ${fmt(m)} ${esc(unitsOf())} · intercept ${fmt(c)} · R² = ${r2.toFixed(4)}`);
      if(r2<0.95&&n>3)out.push('<span class="tk-mut">Points don\'t lie close to a straight line: try a smooth curve. Circle any anomalous result and leave it out of the line.</span>');}
    let spline=null;if(n>=2&&(G.fit==='curve'||G.tx!=='')){spline=x=>{let i=P.findIndex((p,k)=>k<n-1&&x<=P[k+1][0]);if(i<0)i=n-2;const p0=P[Math.max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(n-1,i+2)],t=(x-p1[0])/((p2[0]-p1[0])||1);
        const t2=t*t,t3=t2*t;return 0.5*((2*p1[1])+(-p0[1]+p2[1])*t+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3);};}
    if(G.fit==='curve'&&spline){let d='';for(let k=0;k<=120;k++){const x=P[0][0]+(P[n-1][0]-P[0][0])*k/120;d+=(k?'L':'M')+X(x).toFixed(1)+','+Y(spline(x)).toFixed(1);}s+=`<path class="fit" d="${d}"/>`;}
    const tv=num(G.tx);if(tv!=null&&spline&&tv>=P[0][0]&&tv<=P[n-1][0]){const h=(P[n-1][0]-P[0][0])/400,m=(spline(Math.min(P[n-1][0],tv+h))-spline(Math.max(P[0][0],tv-h)))/(Math.min(P[n-1][0],tv+h)-Math.max(P[0][0],tv-h)),y0=spline(tv),w=(ax.hi-ax.lo)*0.3;
      s+=`<line class="tan" x1="${X(tv-w)}" y1="${Y(y0-m*w)}" x2="${X(tv+w)}" y2="${Y(y0+m*w)}" clip-path="url(#gclip)"/><circle cx="${X(tv)}" cy="${Y(y0)}" r="3" style="fill:#d98a00"/>`;
      out.push(`Tangent at x = ${fmt(tv)}: <b>gradient ${fmt(m)}</b> ${esc(unitsOf())} (the rate at that moment)`);}
    else if(G.tx!==''&&tv!=null)out.push('<span class="tk-mut">The tangent point must be inside the plotted x range.</span>');
    P.forEach(p=>{const x=X(p[0]),y=Y(p[1]);s+=`<path class="pt" d="M${x-3.5},${y-3.5}L${x+3.5},${y+3.5}M${x-3.5},${y+3.5}L${x+3.5},${y-3.5}"/>`;});
    if(usr){s+=`<line class="usr" x1="${X(usr[0])}" y1="${Y(usr[1])}" x2="${X(usr[2])}" y2="${Y(usr[3])}"/><circle cx="${X(usr[0])}" cy="${Y(usr[1])}" r="3" style="fill:#1e9e6a"/><circle cx="${X(usr[2])}" cy="${Y(usr[3])}" r="3" style="fill:#1e9e6a"/>`;
      const dx=usr[2]-usr[0],dy=usr[3]-usr[1];if(Math.abs(dx)>1e-12)out.push(`Your line: Δy = ${fmt(dy)}, Δx = ${fmt(dx)} → <b>gradient ${fmt(dy/dx)}</b> ${esc(unitsOf())} · intercept ${fmt(usr[1]-dy/dx*usr[0])}`);}
    svg.innerHTML=`<defs><clipPath id="gclip"><rect x="${X0}" y="${Y0}" width="${X1-X0}" height="${Y1-Y0}"/></clipPath></defs>`+s;
    res.innerHTML=out.join('<br>')||`${n} point${n>1?'s':''} plotted. Choose a line type above, or draw your own line with the ruler tool.`;}
  function unitsOf(){const ux=TB.cols[G.x]?.u,uy=TB.cols[G.y]?.u;return ux||uy?`${uy||''} ${ux?'/ '+ux:''}`.trim().replace(/^\//,'per'):'';}
  const pt=e=>{const r=svg.getBoundingClientRect(),k=400/r.width;return [(e.clientX-r.left)*k,(e.clientY-r.top)*k];};
  svg.addEventListener('pointerdown',e=>{if(!drawing||!sc)return;const [x,y]=pt(e);usr=[sc.iX(x),sc.iY(y),sc.iX(x),sc.iY(y)];svg.setPointerCapture(e.pointerId);svg.dataset.d=1;paint();});
  svg.addEventListener('pointermove',e=>{if(!svg.dataset.d)return;const [x,y]=pt(e);usr[2]=sc.iX(x);usr[3]=sc.iY(y);paint();});
  svg.addEventListener('pointerup',()=>{if(svg.dataset.d){delete svg.dataset.d;drawing=false;b.querySelector('[data-a=draw]').textContent='✏️ Draw my own line';svg.style.cursor='';}});
  [sx,sy,sf].forEach(s=>s.onchange=()=>{G[s.dataset.g]=s.dataset.g==='fit'?s.value:+s.value;LS.set('graph',G);paint();});
  tx.oninput=()=>{G.tx=tx.value.trim();LS.set('graph',G);paint();};
  b.addEventListener('click',e=>{const a=e.target.closest('[data-a]')?.dataset.a;
    if(a==='draw'){if(usr&&!drawing){usr=null;paint();e.target.textContent='✏️ Draw my own line';return;}drawing=!drawing;e.target.textContent=drawing?'Drag across the graph…':'✏️ Draw my own line';svg.style.cursor=drawing?'crosshair':'';}
    if(a==='png'){const xml=new XMLSerializer().serializeToString(svg).replace(/var\(--[a-z-]+\)/g,m=>getComputedStyle(document.documentElement).getPropertyValue(m.slice(4,-1)).trim()||'#333');
      const img=new Image(),c=document.createElement('canvas');c.width=1200;c.height=810;img.onload=()=>{const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,1200,810);g.drawImage(img,0,0,1200,810);const a2=document.createElement('a');a2.download='graph.png';a2.href=c.toDataURL('image/png');a2.click();};
      img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(xml.includes('xmlns=')?xml:xml.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"'));}});
  paint();bus.add(paint);api.cleanup.push(()=>bus.delete(paint));}),

logger:()=>win('logger','📟 Data logger',300,api=>{const b=api.body;let run=false,t0=0,iv=null,data=[];
  b.innerHTML=`<div class="tk-mut">Select a vessel on the bench, choose a probe and press Record: it takes a reading every interval.</div>
    <div class="tk-row"><select class="tk-in" id="lgP" aria-label="Probe"><option value="T">🌡️ Temperature / °C</option><option value="pH">pH</option><option value="V">Liquid volume / cm³</option><option value="m">Mass of contents / g</option></select>
    <label class="tk-mut">every <select class="tk-in" id="lgI"><option value="0.5">0.5 s</option><option value="1" selected>1 s</option><option value="5">5 s</option><option value="10">10 s</option><option value="30">30 s</option></select></label></div>
    <div class="tk-big" id="lgV" style="font-size:26px">–</div><div class="tk-mut" id="lgW" style="text-align:center">no vessel selected</div>
    <svg viewBox="0 0 280 90" style="width:100%;height:auto;border:1px solid var(--line);border-radius:8px"><polyline id="lgL" style="fill:none;stroke:#d2551f;stroke-width:1.6"/></svg>
    <div class="tk-row"><button class="tk-b pri" data-a="go">● Record</button><button class="tk-b" data-a="tab">→ Results table</button><button class="tk-b" data-a="clr">Clear</button></div>`;
  const P=b.querySelector('#lgP'),I=b.querySelector('#lgI'),V=b.querySelector('#lgV'),W=b.querySelector('#lgW'),L=b.querySelector('#lgL'),go=b.querySelector('[data-a=go]');
  const read=()=>{const it=window.Lab?.selected,X=window.LabX;if(!it||!X||!it.contents)return null;const A=X.analyse(it),k=P.value;
    if(k==='T')return it.state.temp??20;if(k==='pH')return A.V>0&&A.pH!=null?A.pH:null;if(k==='V')return A.V;
    if(k==='m'){let m=0;(it.contents||[]).forEach(e=>{const C=X.CHEM[e.c];if(!C)return;m+=C.st==='g'?e.a*(C.M||0):C.st==='s'?e.a:e.a*(C.dens||1);});return m;}return null;};
  const nm=()=>{const it=window.Lab?.selected;return it?(window.Lab.REG?.[it.type]?.name||it.type):'';};
  const plot=()=>{if(data.length<2){L.setAttribute('points','');return;}const xs=data.map(d=>d[0]),ys=data.map(d=>d[1]),x0=xs[0],x1=xs[xs.length-1]||1,y0=Math.min(...ys),y1=Math.max(...ys),sp=(y1-y0)||1;
    L.setAttribute('points',data.map(d=>`${(6+(d[0]-x0)/((x1-x0)||1)*268).toFixed(1)},${(84-(d[1]-y0)/sp*78).toFixed(1)}`).join(' '));};
  const live=()=>{const v=read();V.textContent=v==null?'–':(+v.toFixed(P.value==='pH'?2:1))+({T:' °C',pH:'',V:' cm³',m:' g'})[P.value];W.textContent=v==null?'select a vessel with something in it':nm()+(run?` · recording ${data.length} readings`:'');};
  const tick=()=>{const v=read();if(v!=null)data.push([+((performance.now()-t0)/1000).toFixed(1),+v.toFixed(3)]);plot();live();};
  const lv=setInterval(()=>{if(!run)live();},500);api.cleanup.push(()=>{clearInterval(lv);clearInterval(iv);});live();
  b.addEventListener('click',e=>{const a=e.target.closest('[data-a]')?.dataset.a;
    if(a==='go'){run=!run;if(run){if(!data.length)t0=performance.now();iv=setInterval(tick,+I.value*1000);tick();}else clearInterval(iv);go.textContent=run?'■ Stop':'● Record';go.classList.toggle('pri',!run);}
    else if(a==='clr'){data=[];plot();live();}
    else if(a==='tab'&&data.length){const u=({T:'°C',pH:'',V:'cm³',m:'g'})[P.value],n=P.options[P.selectedIndex].text.replace(/^\S+\s/,'').split(' /')[0];
      TB.cols=[{n:'Time',u:'s'},{n,u}];TB.rows=data.map(d=>[String(d[0]),String(d[1])]);tbSave();if(!open.table)toggle('table');if(!open.graph)toggle('graph');}});
  P.onchange=()=>{data=[];plot();live();};}),

calc:()=>win('calc','🧮 Calculator',272,api=>{const b=api.body;let ex='',ans=0;b.classList.add('tk-calc');
  const K=['sin(','cos(','tan(','log(','ln(','√(','x²','^','(',')','7','8','9','÷','⌫','4','5','6','×','C','1','2','3','−','Ans','0','.','×10^','+','='];
  b.innerHTML=`<div class="disp" id="cD">&nbsp;</div><div class="res" id="cR">0</div><div class="tk-keys">${K.map(k=>`<button type="button" class="${/^[÷×−+^=]$|×10\^/.test(k)?(k==='='?'eq':'op'):''}" data-k="${k}">${k}</button>`).join('')}</div>
    <div class="tk-row">${[['Nᴀ','6.022e23'],['R','8.314'],['F','96500'],['Vm','24'],['c(H₂O)','4.18']].map(([n,v])=>`<button class="tk-b sm" data-c="${v}" title="${v}">${n}</button>`).join('')}</div>
    <div class="tk-mut">Type with the keyboard too. log = log₁₀, ln = natural log, angles in degrees.</div>`;
  const D=b.querySelector('#cD'),R=b.querySelector('#cR');
  const ev=s=>{let j=s.replace(/×10\^/g,'*10**').replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/\^/g,'**').replace(/√\(/g,'Math.sqrt(').replace(/x²/g,'**2')
      .replace(/Ans/g,'('+ans+')').replace(/ln\(/g,'Math.log(').replace(/log\(/g,'Math.log10(').replace(/(sin|cos|tan)\(/g,'D$1(').replace(/π/g,'Math.PI');
    if(/[^0-9+\-*/().eE\s]/.test(j.replace(/Math\.(sqrt|log10|log|PI)|D(sin|cos|tan)/g,'')))throw 0;
    const Dsin=x=>Math.sin(x*Math.PI/180),Dcos=x=>Math.cos(x*Math.PI/180),Dtan=x=>Math.tan(x*Math.PI/180);
    const open=(j.match(/\(/g)||[]).length-(j.match(/\)/g)||[]).length;j+=')'.repeat(Math.max(0,open));
    return Function('Dsin','Dcos','Dtan','"use strict";return ('+j+')')(Dsin,Dcos,Dtan);};
  const show=()=>{D.textContent=ex||' ';try{const v=ex?ev(ex):null;R.textContent=v==null?String(+ans.toPrecision(10)):fmt(v,10);R.style.opacity=.55;}catch(e){R.style.opacity=.3;}};
  const press=k=>{if(k==='C')ex='';else if(k==='⌫')ex=ex.replace(/(x²|sin\(|cos\(|tan\(|log\(|ln\(|√\(|×10\^|Ans|.)$/,'');else if(k==='='){try{const v=ev(ex);if(isFinite(v)){ans=v;R.textContent=fmt(v,10);R.style.opacity=1;D.textContent=ex+' =';ex='';return;}}catch(e){R.textContent='Error';return;}}else ex+=k;show();};
  b.addEventListener('click',e=>{const k=e.target.closest('[data-k]');if(k)press(k.dataset.k);const c=e.target.closest('[data-c]');if(c){ex+=c.dataset.c.replace('e','×10^');show();}});
  const kd=e=>{if(!api.el.isConnected||document.activeElement&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;if(+api.el.style.zIndex!==zTop)return;
    const m={'*':'×','/':'÷','-':'−','Enter':'=','Backspace':'⌫','Escape':'C'};const k=m[e.key]||(/^[0-9.+()^]$/.test(e.key)?e.key:null);if(k){e.preventDefault();press(k);}};
  document.addEventListener('keydown',kd);api.cleanup.push(()=>document.removeEventListener('keydown',kd));show();}),

mr:()=>win('mr','⚛️ Mr calculator',300,api=>{const b=api.body;
  b.innerHTML=`<input class="tk-in" id="mrF" placeholder="e.g. CuSO4.5H2O or Ca(OH)2" value="CuSO4.5H2O" aria-label="Formula" style="font-size:14px">
    <div class="tk-res" id="mrR"></div><div class="tk-row"><label class="tk-mut">mass <input class="tk-in" id="mrM" value="2.50" style="width:64px" inputmode="decimal"> g</label><span class="tk-mut">→</span><b id="mrN"></b></div>
    <div class="tk-mut">Uses the Ar values from the data booklet. Write water of crystallisation after a dot.</div>`;
  const F=b.querySelector('#mrF'),R=b.querySelector('#mrR'),M=b.querySelector('#mrM'),N=b.querySelector('#mrN');
  const go=()=>{const r=parseMr(F.value);if(!r){R.innerHTML='<span class="tk-mut">Type a formula (capital letter for each element).</span>';N.textContent='';return;}
    if(r.err){R.innerHTML=`<span style="color:#b4461a">${esc(r.err)}</span>`;N.textContent='';return;}
    R.innerHTML=`<b style="font-size:15px">Mr = ${r.Mr.toFixed(1)}</b><br>`+Object.entries(r.n).map(([el,k])=>`${el}: ${k} × ${AR[el]} = ${(k*AR[el]).toFixed(1)}`).join('<br>');
    const m=num(M.value);N.textContent=m!=null?`${fmt(m/r.Mr)} mol`:'';};
  F.oninput=go;M.oninput=go;go();}),

units:()=>win('units','🔁 Unit converter',290,api=>{const b=api.body;
  const U={Temperature:{'°C':[v=>v,v=>v],'K':[v=>v-273.15,v=>v+273.15],'°F':[v=>(v-32)*5/9,v=>v*9/5+32]},
    Pressure:{atm:1,kPa:1/101.325,Pa:1/101325,bar:1/1.01325,mmHg:1/760},Volume:{'cm³':1,'dm³':1000,'m³':1e6,mL:1,L:1000},Mass:{mg:1e-3,g:1,kg:1e3,tonne:1e6},
    Energy:{J:1,kJ:1000,MJ:1e6,cal:4.184,kcal:4184},'Amount of gas (RTP)':{mol:1,'dm³ at RTP':1/24,'cm³ at RTP':1/24000},Time:{s:1,min:60,h:3600}};
  b.innerHTML=`<select class="tk-in" id="uK">${Object.keys(U).map(k=>`<option>${k}</option>`).join('')}</select>
    <div class="tk-row"><input class="tk-in" id="uV" value="25" style="width:90px" inputmode="decimal"><select class="tk-in" id="uA"></select><span>=</span></div><div id="uO" class="tk-res"></div>`;
  const K=b.querySelector('#uK'),V=b.querySelector('#uV'),A=b.querySelector('#uA'),O=b.querySelector('#uO');
  const fill=()=>{A.innerHTML=Object.keys(U[K.value]).map(u=>`<option>${u}</option>`).join('');go();};
  const go=()=>{const T=U[K.value],v=num(V.value);if(v==null){O.textContent='';return;}
    const base=typeof T[A.value]==='number'?v*T[A.value]:T[A.value][0](v);
    O.innerHTML=Object.keys(T).filter(u=>u!==A.value).map(u=>`<b>${fmt(typeof T[u]==='number'?base/T[u]:T[u][1](base),6)}</b> ${u}`).join('<br>');};
  K.onchange=fill;V.oninput=go;A.onchange=go;fill();}),

notes:()=>win('notes','📓 Lab notebook',320,api=>{const b=api.body;
  b.innerHTML=`<textarea class="tk-note" placeholder="Method changes, observations, anomalies, safety notes…"></textarea><div class="tk-row"><button class="tk-b sm" data-a="ts">+ Time stamp</button><button class="tk-b sm" data-a="obs">+ What I see now</button><button class="tk-b sm" data-a="cp">Copy all</button><span class="tk-mut" id="nS">saved</span></div>`;
  const T=b.querySelector('textarea'),S=b.querySelector('#nS');T.value=LS.get('notes','');let tm=0;
  T.oninput=()=>{S.textContent='…';clearTimeout(tm);tm=setTimeout(()=>{LS.set('notes',T.value);S.textContent='saved';},400);};
  const add=s=>{T.value+=(T.value&&!T.value.endsWith('\n')?'\n':'')+s;T.oninput();T.scrollTop=1e9;};
  b.addEventListener('click',e=>{const a=e.target.closest('[data-a]')?.dataset.a;
    if(a==='ts')add(`[${new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',second:'2-digit'})}] `);
    if(a==='obs'){const it=window.Lab?.selected;const lg=it?.state?.log;const m=lg&&lg.length?lg[lg.length-1].m:null;add(it?`${window.Lab.REG?.[it.type]?.name||it.type} (${Math.round(it.state.temp??20)} °C): ${m||'nothing changing yet'}`:'(select a vessel first)');}
    if(a==='cp')navigator.clipboard?.writeText(T.value);});}),

consts:()=>win('consts','📖 Data sheet',360,api=>{const rows=[['Avogadro constant','Nᴀ = 6.02 × 10²³ mol⁻¹'],['Molar gas volume','24.0 dm³ mol⁻¹ at RTP (20 °C, 1 atm)'],['Gas constant','R = 8.31 J K⁻¹ mol⁻¹'],['Faraday constant','F = 96 500 C mol⁻¹'],
    ['Charge on electron','e = 1.60 × 10⁻¹⁹ C'],['Specific heat capacity of water','c = 4.18 J g⁻¹ K⁻¹'],['Density of water','1.00 g cm⁻³'],['Ionic product of water','Kw = 1.00 × 10⁻¹⁴ mol² dm⁻⁶ (25 °C)'],
    ['Absolute zero','0 K = −273 °C'],['1 atm','101 kPa = 760 mmHg'],['Water','m.p. 0 °C, b.p. 100 °C at 1 atm; critical point 374 °C, 218 atm'],
    ['pV = nRT','p in Pa, V in m³, T in K'],['Q = mcΔT','ΔH = −Q / n'],['Moles','n = m / Mr = c × V(dm³)']];
  api.body.innerHTML=`<dl style="margin:0;display:grid;grid-template-columns:auto 1fr;gap:5px 10px;font-size:12px">${rows.map(([a,b])=>`<dt style="color:var(--muted)">${a}</dt><dd style="margin:0;font-family:var(--f-num)">${b}</dd>`).join('')}</dl>`;})
};

/* ---------------- on-screen ruler and protractor (over everything, so you can measure graphs too) ---------------- */
const PX_CM=37.8;
function overlay(key,build){const el=document.createElement('div');el.className='tk-ov';stage.appendChild(el);let x=Math.max(30,stage.clientWidth/2-(key==='ruler'?290:0)),y=Math.max(90,stage.clientHeight*0.42),a=0;const S=()=>{el.style.left=x+'px';el.style.top=y+'px';el.style.transform=`rotate(${a}deg)`;const t=el.querySelector('.ang');if(t)t.textContent=`${Math.round(((a%360)+360)%360)}°`;};
  build(el);S();el.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation();a+=e.deltaY>0?1:-1;S();},{passive:false});
  let d=null;el.addEventListener('pointerdown',e=>{e.stopPropagation();if(e.target.closest('.cls'))return;const R=stage.getBoundingClientRect();
    if(e.target.closest('.rot')){const r=el.getBoundingClientRect();const ox=R.left+x,oy=R.top+y;d={rot:1,ox,oy,a0:a,s:Math.atan2(e.clientY-oy,e.clientX-ox)};}else d={mx:e.clientX,my:e.clientY,x0:x,y0:y};
    el.setPointerCapture(e.pointerId);});
  el.addEventListener('pointermove',e=>{if(!d)return;if(d.rot){let na=d.a0+(Math.atan2(e.clientY-d.oy,e.clientX-d.ox)-d.s)*180/Math.PI;if(e.shiftKey)na=Math.round(na/15)*15;a=na;}else{x=d.x0+e.clientX-d.mx;y=d.y0+e.clientY-d.my;}S();});
  el.addEventListener('pointerup',()=>{d=null;});['click','dblclick'].forEach(ev=>el.addEventListener(ev,e=>e.stopPropagation()));
  const api={close(){el.remove();delete open[key];sync();}};el.querySelector('.cls').onclick=api.close;return api;}
const OVER={
ruler:()=>overlay('ruler',el=>{const L=15,W=L*PX_CM+24;let t='';for(let mm=0;mm<=L*10;mm++){const x=12+mm*PX_CM/10,h=mm%10===0?16:mm%5===0?11:7;t+=`<line x1="${x}" y1="0" x2="${x}" y2="${h}" style="stroke:#333;stroke-width:${mm%10===0?1:.7}"/>`;if(mm%10===0)t+=`<text x="${x}" y="28" text-anchor="middle" style="font:600 10px var(--f-num);fill:#333">${mm/10}</text>`;}
  el.style.width=W+'px';el.style.height='44px';el.style.marginTop='-22px';
  el.innerHTML=`<svg width="${W}" height="44" style="display:block;border-radius:4px;background:rgba(255,236,150,.88);box-shadow:0 3px 10px rgba(0,0,0,.25);border:1px solid rgba(0,0,0,.25)">${t}<text x="${W-14}" y="38" text-anchor="end" style="font:600 8px var(--f-ui);fill:#666">cm · drag to move · blue dot rotates · wheel = fine turn</text></svg>
    <span class="rot" style="right:-11px;top:11px" title="Rotate (Shift snaps to 15°)">⟳</span><button class="cls" type="button" style="left:-10px;top:-10px" aria-label="Close ruler">×</button><span class="ang" style="left:12px;top:-18px">0°</span>`;}),
protractor:()=>overlay('protractor',el=>{const R=110;let t='';for(let d=0;d<=180;d++){const r1=R,r2=R-(d%10===0?14:d%5===0?9:5),ang=Math.PI-d*Math.PI/180,c=Math.cos(ang),s=Math.sin(ang);
    t+=`<line x1="${R+c*r1+6}" y1="${R-s*r1+6}" x2="${R+c*r2+6}" y2="${R-s*r2+6}" style="stroke:#1d3c6e;stroke-width:${d%10===0?1:.6}"/>`;if(d%10===0)t+=`<text x="${R+c*(R-24)+6}" y="${R-s*(R-24)+9}" text-anchor="middle" style="font:600 8.5px var(--f-num);fill:#1d3c6e">${d}</text>`;}
  el.style.width=(2*R+12)+'px';el.style.height=(R+14)+'px';el.style.transformOrigin=`${R+6}px ${R+6}px`;el.style.marginLeft=-(R+6)+'px';el.style.marginTop=-(R+6)+'px';
  el.innerHTML=`<svg width="${2*R+12}" height="${R+14}" style="display:block"><path d="M6,${R+6} A${R},${R} 0 0 1 ${2*R+6},${R+6} Z" style="fill:rgba(170,210,255,.55);stroke:#1d3c6e;stroke-width:1"/>${t}<line x1="${R+6}" y1="${R+6}" x2="${R+6}" y2="${R-4}" style="stroke:#c0392b;stroke-width:1"/><circle cx="${R+6}" cy="${R+6}" r="2.5" style="fill:#c0392b"/></svg>
    <span class="rot" style="right:-8px;top:${R-6}px" title="Rotate">⟳</span><button class="cls" type="button" style="left:-8px;top:${R-8}px" aria-label="Close protractor">×</button><span class="ang" style="left:${R-6}px;top:${R+16}px">0°</span>`;})};
/* the ruler/protractor use a different origin: the left end / centre point */
/* ---------------- Mr ---------------- */
const AR={H:1.0,He:4.0,Li:6.9,Be:9.0,B:10.8,C:12.0,N:14.0,O:16.0,F:19.0,Ne:20.2,Na:23.0,Mg:24.3,Al:27.0,Si:28.1,P:31.0,S:32.1,Cl:35.5,Ar:39.9,K:39.1,Ca:40.1,Sc:45.0,Ti:47.9,V:50.9,Cr:52.0,Mn:54.9,Fe:55.8,Co:58.9,Ni:58.7,Cu:63.5,Zn:65.4,Ga:69.7,Ge:72.6,As:74.9,Se:79.0,Br:79.9,Kr:83.8,Rb:85.5,Sr:87.6,Y:88.9,Zr:91.2,Mo:95.9,Ag:107.9,Cd:112.4,Sn:118.7,Sb:121.8,I:126.9,Xe:131.3,Cs:132.9,Ba:137.3,W:183.8,Pt:195.1,Au:197.0,Hg:200.6,Pb:207.2,Bi:209.0,U:238.0};
function parseMr(f){f=String(f).replace(/\s/g,'').replace(/[·•*]/g,'.').replace(/[₀-₉]/g,c=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(c));if(!f)return null;
  const tot={};let err=null;
  const part=(s,mul)=>{let i=0;const st=[{}];
    while(i<s.length){const ch=s[i];
      if(ch==='('||ch==='['){st.push({});i++;}
      else if(ch===')'||ch===']'){i++;let n='';while(/\d/.test(s[i]||''))n+=s[i++];const top=st.pop();if(!st.length){err='Brackets don\'t match.';return;}for(const k in top)st[st.length-1][k]=(st[st.length-1][k]||0)+top[k]*(+n||1);}
      else if(/[A-Z]/.test(ch)){let el=ch;i++;while(/[a-z]/.test(s[i]||''))el+=s[i++];let n='';while(/\d/.test(s[i]||''))n+=s[i++];if(!AR[el]){err=`Unknown element: ${el}`;return;}st[st.length-1][el]=(st[st.length-1][el]||0)+(+n||1);}
      else{err=`Can't read "${ch}"`;return;}}
    if(st.length!==1){err='Brackets don\'t match.';return;}for(const k in st[0])tot[k]=(tot[k]||0)+st[0][k]*mul;};
  f.split('.').forEach(seg=>{if(err||!seg)return;const m=/^(\d+)(.*)$/.exec(seg);part(m?m[2]:seg,m?+m[1]:1);});
  if(err)return {err};let Mr=0;for(const k in tot)Mr+=tot[k]*AR[k];return {n:tot,Mr};}
function confirmInline(b){if(b.dataset.sure){delete b.dataset.sure;return true;}b.dataset.sure=1;const t=b.textContent;b.textContent='Sure? tap again';setTimeout(()=>{delete b.dataset.sure;b.textContent=t;},2200);return false;}
window.LabToolkit={open:toggle,parseMr,table:TB};
}catch(e){console.error('Toolkit failed',e);}
})();
