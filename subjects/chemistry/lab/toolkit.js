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
.tt-win{resize:both;overflow:hidden;min-height:220px}
.tt-tabs{display:flex;gap:4px;overflow-x:auto;padding-bottom:2px}
.tt-tab{flex:none;padding:4px 10px;border:1px solid var(--line);border-radius:8px 8px 3px 3px;background:transparent;color:var(--muted);font:600 11.5px var(--f-ui);cursor:pointer;white-space:nowrap}
.tt-tab[aria-pressed=true]{background:var(--accent-soft);color:var(--ink);border-color:var(--accent)}.tt-tab.add{border-style:dashed}
.tt-pick{display:flex;gap:12px;flex-wrap:wrap;padding:8px;border:1px dashed var(--line);border-radius:10px}
.tt-grid{display:grid;grid-template-columns:repeat(8,15px);gap:3px;margin:5px 0}.tt-grid i{width:15px;height:15px;border:1px solid var(--line);border-radius:3px;cursor:pointer}.tt-grid i.on{background:var(--accent-soft);border-color:var(--accent)}
.tt-tpl{display:flex;flex-direction:column;gap:4px;align-items:flex-start;flex:1;min-width:170px}
.tt-bar{display:flex;flex-wrap:wrap;gap:3px;align-items:center}
.tt-bar button{min-width:28px;height:26px;padding:0 6px;border:1px solid var(--line);border-radius:7px;background:var(--panel);color:var(--ink);font:600 11.5px var(--f-ui);cursor:pointer}
.tt-bar button:hover{border-color:var(--accent);color:var(--accent)}.tt-bar .sep{width:1px;height:18px;background:var(--line);margin:0 2px}
.tt-wrap{position:relative;overflow:auto;max-height:min(340px,46vh);border-radius:6px;padding:2px;flex-shrink:1!important;background:repeating-linear-gradient(0deg,transparent 0 21px,color-mix(in srgb,var(--accent) 6%,transparent) 21px 22px)}
.tt{border-collapse:collapse;table-layout:fixed;font:12.5px var(--f-num);background:var(--panel)}
.tt td,.tt th{border:1.3px solid color-mix(in srgb,var(--ink) 62%,transparent);padding:0;vertical-align:middle}
.tt th{background:color-mix(in srgb,var(--accent) 9%,var(--panel));font-weight:700}
.tt td.sec{background:color-mix(in srgb,#d98a00 10%,var(--panel))}.tt td.sec .ce{text-align:left;font:700 italic 12px var(--f-ui)}
.tt .ce{min-height:22px;padding:4px 6px;outline:none;text-align:center;white-space:pre-wrap;word-break:break-word;cursor:text}
.tt .ce:focus{box-shadow:inset 0 0 0 2px var(--accent);background:var(--panel)}
.tt .on{background:color-mix(in srgb,var(--accent) 20%,var(--panel))!important}
.tt-rzs{position:absolute;left:2px;top:2px;height:0}.tt-rz{position:absolute;top:0;width:8px;cursor:col-resize;z-index:2;touch-action:none}.tt-rz:hover{background:color-mix(in srgb,var(--accent) 35%,transparent)}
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
/* ---------------- results tables: a real grid you shape yourself (merge, split, sections, multi-level headings) ---------------- */
const bus=new Set();
const cell=(t='')=>({t:String(t),cs:1,rs:1});
/* build a table from rows of cells: a cell is 'text' or ['text', colspan, rowspan]; k = 'h' heading, 'b' data, 's' section */
function build(name,nc,spec,w){const nr=spec.length,g=[...Array(nr)].map(()=>Array(nc).fill(undefined));
  spec.forEach((row,r)=>{let c=0;row.c.forEach(x=>{while(c<nc&&g[r][c]!==undefined)c++;if(c>=nc)return;let [t,cs,rs]=Array.isArray(x)?x:[x,1,1];cs=Math.min(cs||1,nc-c);rs=Math.min(rs||1,nr-r);
    g[r][c]={t:String(t),cs,rs};for(let i=0;i<rs;i++)for(let j=0;j<cs;j++)if(i||j)g[r+i][c+j]=null;c+=cs;});});
  for(let r=0;r<nr;r++)for(let c=0;c<nc;c++)if(g[r][c]===undefined)g[r][c]=cell();
  return {name,g,rt:spec.map(x=>x.k),w:Array.isArray(w)?w.slice():Array(nc).fill(w||88)};}
const rep=(n,f)=>[...Array(n)].map((_,i)=>f(i));
const TPL={
  blank:(nr,nc)=>build('Table',nc,[{k:'h',c:rep(nc,i=>i===0?'Time / s':'Column '+(i+1))},...rep(nr-1,()=>({k:'b',c:[]}))]),
  rate:()=>build('Rate',2,[{k:'h',c:['Time / s','Volume of gas / cm³']},...rep(11,i=>({k:'b',c:[String(i*10)]}))],[90,130]),
  runs:()=>build('Two runs',3,[{k:'h',c:['Time / s','Volume of gas / cm³','Observations']},{k:'s',c:[['Run 1 · 20 °C',3,1]]},...rep(6,i=>({k:'b',c:[String(i*20)]})),{k:'s',c:[['Run 2 · 40 °C',3,1]]},...rep(6,i=>({k:'b',c:[String(i*20)]}))],[80,120,130]),
  titration:()=>build('Titration',5,[{k:'h',c:['','Rough','1','2','3']},{k:'b',c:['Final burette reading / cm³']},{k:'b',c:['Initial burette reading / cm³']},{k:'b',c:['Titre / cm³']},{k:'b',c:['Mean of concordant titres / cm³',['',4,1]]}],[170,64,64,64,64]),
  energy:()=>build('Temperature change',4,[{k:'h',c:[['Experiment',1,2],['Temperature / °C',3,1]]},{k:'h',c:['Initial','Final','Change, ΔT']},...rep(4,i=>({k:'b',c:[String(i+1)]}))],[90,76,76,90]),
  mass:()=>build('Mass change',3,[{k:'h',c:['','Mass / g',['',1,1]]},{k:'b',c:['Crucible + lid']},{k:'b',c:['Crucible + lid + solid before heating']},{k:'b',c:['Crucible + lid + solid after heating']},{k:'s',c:[['Results',3,1]]},{k:'b',c:['Mass of solid used']},{k:'b',c:['Mass lost']}],[220,90,90])};
const TL=(()=>{let s=LS.get('tables2',null);if(s&&s.list&&s.list.length)return s;s={act:0,list:[TPL.rate()]};
  const old=LS.get('table',null);if(old&&old.cols&&old.rows&&old.rows.some(r=>r.some(v=>v!==''))){s.list.unshift(build('Results',old.cols.length,[{k:'h',c:old.cols.map(c=>c.u?`${c.n} / ${c.u}`:c.n)},...old.rows.map(r=>({k:'b',c:r.map(String)}))]));}
  return s;})();
const curT=()=>TL.list[Math.min(TL.act,TL.list.length-1)];
let saveT=0;const tbSave=(now)=>{clearTimeout(saveT);const f=()=>{LS.set('tables2',TL);bus.forEach(fn=>fn());};if(now)f();else saveT=setTimeout(f,250);};
const NR=T=>T.g.length,NC=T=>T.w.length;
function anc(T,r,c){if(T.g[r][c])return [r,c];for(let rr=r;rr>=0;rr--)for(let cc=c;cc>=0;cc--){const x=T.g[rr][cc];if(x&&rr+x.rs>r&&cc+x.cs>c)return [rr,cc];}return [r,c];}
/* columns for the graph: names come from the heading rows above each column (units after “/”) */
function tCols(T){const out=[];for(let c=0;c<NC(T);c++){const parts=[];let unit='';
    T.rt.forEach((k,r)=>{if(k!=='h')return;const [ar,ac]=anc(T,r,c),x=T.g[ar][ac];if(!x||!x.t.trim()||(parts.length&&parts[parts.length-1]._r===ar+'_'+ac))return;
      let t=x.t.trim(),m=/^(.*?)\s*\/\s*([^/]+)$/.exec(t)||/^(.*?)\s*\(([^()]+)\)\s*$/.exec(t);if(m){t=m[1];unit=m[2].trim();}const p=new String(t);p._r=ar+'_'+ac;parts.push(p);});
    out.push({n:parts.map(String).filter(Boolean).join(' – ')||'Column '+(c+1),u:unit});}return out;}
function tSections(T){return T.rt.map((k,r)=>k==='s'?{r,t:(T.g[r][0]?.t||'Section').trim()}:null).filter(Boolean);}
function tRows(T,sec){const out=[];let inSec=sec==null||sec==='';T.rt.forEach((k,r)=>{if(k==='s'){inSec=sec==null||sec===''||String(r)===String(sec);return;}if(k!=='b'||!inSec)return;
    out.push(rep(NC(T),c=>{const [ar,ac]=anc(T,r,c);return T.g[ar][ac]?.t??'';}));});return out;}
/* the graph and the other tools read the active table through this */
const TB={get cols(){return tCols(curT());},get rows(){return tRows(curT());},rowsIn:s=>tRows(curT(),s),get sections(){return tSections(curT());},get name(){return curT().name;}};
function tbAppend(vals){const T=curT();let r=T.rt.findIndex((k,i)=>k==='b'&&T.g[i].every(x=>!x||!x.t.trim()));if(r<0){T.g.push(rep(NC(T),()=>cell()));T.rt.push('b');r=NR(T)-1;}
  vals.forEach((v,c)=>{if(c<NC(T)&&v!=null){const [ar,ac]=anc(T,r,c);T.g[ar][ac].t=String(v);}});tbSave(true);}
function tbLoad(name,heads,rows){const t=build(name,heads.length,[{k:'h',c:heads},...rows.map(r=>({k:'b',c:r.map(String)}))],100);TL.list.push(t);TL.act=TL.list.length-1;tbSave(true);}
/* structural edits */
const OPS={
  insRow(T,at,k='b'){const nc=NC(T),nr=NR(T);
    if(k==='s'){while(at<nr&&at>0&&rep(nc,c=>anc(T,at,c)[0]<at).some(Boolean))at++;const row=[{t:'New section',cs:nc,rs:1},...rep(nc-1,()=>null)];T.g.splice(at,0,row);T.rt.splice(at,0,'s');return at;}
    const row=[],seen=new Set();for(let c=0;c<nc;c++){if(at<nr&&at>0){const [ar,ac]=anc(T,at,c);if(ar<at){const key=ar+'_'+ac;if(!seen.has(key)){seen.add(key);T.g[ar][ac].rs++;}row.push(null);continue;}}row.push(cell());}
    T.g.splice(at,0,row);T.rt.splice(at,0,k);return at;},
  delRow(T,r){if(NR(T)<=1)return;for(let c=0;c<NC(T);c++){const x=T.g[r][c];if(x&&x.rs>1){T.g[r+1][c]={t:x.t,cs:x.cs,rs:x.rs-1};}else if(!x){const [ar,ac]=anc(T,r,c);if(ar<r&&ac===c)T.g[ar][ac].rs--;}}T.g.splice(r,1);T.rt.splice(r,1);},
  insCol(T,at){const nc=NC(T);for(let r=0;r<NR(T);r++){if(T.rt[r]==='s'){T.g[r][0].cs++;T.g[r].push(null);continue;}
      if(at<nc&&at>0){const [ar,ac]=anc(T,r,at);if(ac<at){if(ar===r)T.g[ar][ac].cs++;T.g[r].splice(at,0,null);continue;}}T.g[r].splice(at,0,cell());}T.w.splice(at,0,88);},
  delCol(T,c){if(NC(T)<=1)return;for(let r=0;r<NR(T);r++){const x=T.g[r][c];if(x&&x.cs>1){T.g[r][c+1]={t:x.t,cs:x.cs-1,rs:x.rs};}else if(!x){const [ar,ac]=anc(T,r,c);if(ac<c&&ar===r)T.g[ar][ac].cs--;}T.g[r].splice(c,1);}T.w.splice(c,1);},
  merge(T,s){let {r0,c0,r1,c1}=s,ch=true;while(ch){ch=false;for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++){const [ar,ac]=anc(T,r,c),x=T.g[ar][ac];
      const R0=Math.min(r0,ar),C0=Math.min(c0,ac),R1=Math.max(r1,ar+x.rs-1),C1=Math.max(c1,ac+x.cs-1);if(R0!==r0||C0!==c0||R1!==r1||C1!==c1){r0=R0;c0=C0;r1=R1;c1=C1;ch=true;}}}
    const txt=[];for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++){const x=T.g[r][c];if(x&&x.t.trim())txt.push(x.t.trim());T.g[r][c]=null;}
    T.g[r0][c0]={t:txt.join(' '),cs:c1-c0+1,rs:r1-r0+1};return {r0,c0,r1:r0,c1:c0};},
  split(T,r,c){const [ar,ac]=anc(T,r,c),x=T.g[ar][ac];for(let i=0;i<x.rs;i++)for(let j=0;j<x.cs;j++)T.g[ar+i][ac+j]=i||j?cell():{t:x.t,cs:1,rs:1};
    if(T.rt[ar]==='s'&&x.cs>1)T.rt[ar]='b';}};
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

table:()=>win('table','📋 Results table',470,api=>{const b=api.body;api.el.classList.add('tt-win');
  let sel=null,foc=null,undo=[],picker=false,editing=null;
  const snap=()=>{undo.push(JSON.stringify(curT()));if(undo.length>40)undo.shift();};
  const norm=s=>({r0:Math.min(s.r0,s.r1),c0:Math.min(s.c0,s.c1),r1:Math.max(s.r0,s.r1),c1:Math.max(s.c0,s.c1)});
  const inSel=(T,r,c)=>{if(!sel)return false;const s=norm(sel),x=T.g[r][c];return r<=s.r1&&r+x.rs-1>=s.r0&&c<=s.c1&&c+x.cs-1>=s.c0;};
  const BAR=[['rowU','⤒','Insert row above'],['rowD','⤓','Insert row below'],['rowX','⊖ row','Delete row'],['|'],['colL','⇤','Insert column left'],['colR','⇥','Insert column right'],['colX','⊖ col','Delete column'],['|'],
    ['merge','⊞ Merge','Merge the selected cells into one'],['split','⊟ Split','Split a merged cell back into single cells'],['|'],['head','H','Make the row a heading row (or back to data)'],['sec','§','Add a section row (e.g. Run 1, Run 2)'],['|'],
    ['fill','1,2,3…','Fill a series down the selected column from its first two numbers'],['mean','x̄','Put the mean of the selected numbers in the next empty cell to the right'],['clear','⌫','Clear the selected cells'],['undo','↶','Undo']];
  function paint(){const T=curT(),nc=NC(T);
    let h=`<div class="tt-tabs">${TL.list.map((t,i)=>`<button type="button" class="tt-tab" data-tab="${i}" aria-pressed="${i===TL.act}" title="Double-click to rename">${esc(t.name)}</button>`).join('')}<button type="button" class="tt-tab add" data-a="new" aria-expanded="${picker}">＋ New</button></div>`;
    if(picker)h+=`<div class="tt-pick"><div><div class="tk-mut">Draw a blank table: hover, then click</div><div class="tt-grid">${rep(10,r=>rep(8,c=>`<i data-gr="${r}" data-gc="${c}"></i>`).join('')).join('')}</div><div class="tk-mut" id="ttSz">rows × columns</div></div>
      <div class="tt-tpl"><div class="tk-mut">…or start from a layout</div>${[['rate','⏱️ Rate: time vs gas volume'],['runs','🔀 Two runs with sections'],['titration','🧪 Titration (rough, 1, 2, 3)'],['energy','🌡️ Temperature change (2-level heading)'],['mass','⚖️ Mass change (crucible)']].map(([k,n])=>`<button type="button" class="tk-b sm" data-tpl="${k}">${n}</button>`).join('')}</div></div>`;
    h+=`<div class="tt-bar">${BAR.map(x=>x[0]==='|'?'<span class="sep"></span>':`<button type="button" data-op="${x[0]}" title="${x[2]}">${x[1]}</button>`).join('')}</div>`;
    h+=`<div class="tt-wrap"><table class="tt" style="width:${T.w.reduce((a,b)=>a+b,0)}px"><colgroup>${T.w.map(w=>`<col style="width:${w}px">`).join('')}</colgroup><tbody>`;
    T.g.forEach((row,r)=>{const k=T.rt[r];h+=`<tr class="k-${k}">`;row.forEach((x,c)=>{if(!x)return;const tag=k==='h'?'th':'td';
      h+=`<${tag} data-r="${r}" data-c="${c}"${x.cs>1?` colspan="${x.cs}"`:''}${x.rs>1?` rowspan="${x.rs}"`:''} class="${k==='s'?'sec ':''}${inSel(T,r,c)?'on':''}"><div class="ce" contenteditable="true" spellcheck="false" data-r="${r}" data-c="${c}" inputmode="${k==='b'&&c>0?'decimal':'text'}">${esc(x.t)}</div></${tag}>`;});h+='</tr>';});
    h+=`</tbody></table><div class="tt-rzs"></div></div>
      <div class="tk-row"><button class="tk-b sm" data-a="graph">📈 Graph it</button><button class="tk-b sm" data-a="csv">Copy (for Excel)</button><button class="tk-b sm" data-a="del">🗑 Delete table</button></div>
      <div class="tk-mut">Tap a cell and type. Drag across cells (or Shift-click) to select several, then Merge to make a heading that spans them. Drag a column edge to resize. Enter = down, Tab = across; pasting from Excel fills the grid.</div>`;
    b.innerHTML=h;placeRz();
    if(foc){const el=b.querySelector(`.ce[data-r="${foc[0]}"][data-c="${foc[1]}"]`);if(el){el.focus();const rg=document.createRange();rg.selectNodeContents(el);rg.collapse(false);const s=getSelection();s.removeAllRanges();s.addRange(rg);}foc=null;}}
  function placeRz(){const T=curT(),box=b.querySelector('.tt-rzs'),tb=b.querySelector('.tt');if(!box||!tb)return;let x=0;box.innerHTML=T.w.map((w,i)=>{x+=w;return `<span class="tt-rz" data-rz="${i}" style="left:${x-4}px;height:${tb.offsetHeight}px"></span>`;}).join('');}
  const mutate=(f)=>{snap();f(curT());tbSave(true);paint();};
  paint();
  const re=()=>{if(!b.contains(document.activeElement))paint();};bus.add(re);api.cleanup.push(()=>bus.delete(re));
  /* typing */
  b.addEventListener('focusin',e=>{const ce=e.target.closest('.ce');if(ce&&editing!==ce){editing=ce;snap();}});
  b.addEventListener('input',e=>{const ce=e.target.closest('.ce');if(!ce)return;const T=curT(),x=T.g[+ce.dataset.r][+ce.dataset.c];if(x){x.t=ce.innerText.replace(/\n+$/,'');tbSave();}});
  const next=(T,r,c,dr,dc)=>{if(dc){let cc=c;const x=T.g[r][c];cc=dc>0?c+x.cs:c-1;let rr=r;if(cc>=NC(T)){cc=0;rr=r+1;}if(cc<0){rr=r-1;cc=NC(T)-1;}if(rr<0||rr>=NR(T))return null;return anc(T,rr,cc);}
    const x=T.g[r][c];let rr=dr>0?r+x.rs:r-1;if(rr<0)return null;if(rr>=NR(T)){OPS.insRow(T,NR(T),'b');tbSave(true);}return anc(T,rr,c);};
  b.addEventListener('keydown',e=>{const ce=e.target.closest('.ce');if(!ce)return;const T=curT(),r=+ce.dataset.r,c=+ce.dataset.c;
    if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();const n=next(T,r,c,1,0);if(n){foc=n;sel=null;paint();}}
    else if(e.key==='Tab'){e.preventDefault();const n=next(T,r,c,0,e.shiftKey?-1:1);if(n){foc=n;sel=null;paint();}}
    else if(e.key==='Escape'){ce.blur();}});
  b.addEventListener('paste',e=>{const ce=e.target.closest('.ce');if(!ce)return;e.preventDefault();const txt=(e.clipboardData||window.clipboardData).getData('text/plain')||'';
    const lines=txt.replace(/\r/g,'').replace(/\n$/,'').split('\n').map(l=>l.split('\t'));if(lines.length===1&&lines[0].length===1){document.execCommand('insertText',false,lines[0][0]);return;}
    snap();const T=curT();let r0=+ce.dataset.r,c0=+ce.dataset.c;while(NR(T)<r0+lines.length)OPS.insRow(T,NR(T),'b');while(NC(T)<c0+Math.max(...lines.map(l=>l.length)))OPS.insCol(T,NC(T));
    lines.forEach((l,i)=>l.forEach((v,j)=>{const [ar,ac]=anc(T,r0+i,c0+j);T.g[ar][ac].t=v;}));tbSave(true);paint();});
  /* selecting by dragging across cells */
  let drag=null;
  b.addEventListener('pointerdown',e=>{const rz=e.target.closest('[data-rz]');const T=curT();
    if(rz){e.preventDefault();const i=+rz.dataset.rz;drag={rz:i,x:e.clientX,w:T.w[i]};rz.setPointerCapture(e.pointerId);return;}
    const td=e.target.closest('td[data-r],th[data-r]');if(!td)return;const r=+td.dataset.r,c=+td.dataset.c;
    if(e.shiftKey&&sel){e.preventDefault();sel.r1=r;sel.c1=c;paint();return;}
    sel={r0:r,c0:c,r1:r,c1:c};drag={sel:1,id:e.pointerId,moved:false};
    b.querySelectorAll('.tt .on').forEach(n=>n.classList.remove('on'));td.classList.add('on');});
  b.addEventListener('pointermove',e=>{if(!drag)return;const T=curT();
    if(drag.rz!=null){T.w[drag.rz]=Math.max(36,Math.round(drag.w+e.clientX-drag.x));const tb=b.querySelector('.tt');tb.querySelectorAll('col')[drag.rz].style.width=T.w[drag.rz]+'px';tb.style.width=T.w.reduce((a,b)=>a+b,0)+'px';placeRz();return;}
    const el=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('td[data-r],th[data-r]');if(!el||!b.contains(el))return;const r=+el.dataset.r,c=+el.dataset.c;
    if(r!==sel.r1||c!==sel.c1){sel.r1=r;sel.c1=c;if(!drag.moved){drag.moved=true;document.activeElement?.blur?.();}
      b.querySelectorAll('.tt td[data-r],.tt th[data-r]').forEach(n=>n.classList.toggle('on',inSel(T,+n.dataset.r,+n.dataset.c)));}});
  b.addEventListener('pointerup',()=>{if(drag?.rz!=null)tbSave(true);drag=null;});
  /* toolbar and buttons */
  b.addEventListener('mouseover',e=>{const i=e.target.closest('[data-gr]');if(!i)return;const R=+i.dataset.gr,C=+i.dataset.gc;b.querySelectorAll('[data-gr]').forEach(n=>n.classList.toggle('on',+n.dataset.gr<=R&&+n.dataset.gc<=C));const z=b.querySelector('#ttSz');if(z)z.textContent=`${R+1} rows × ${C+1} columns`;});
  b.addEventListener('dblclick',e=>{const t=e.target.closest('[data-tab]');if(!t)return;const i=+t.dataset.tab;t.contentEditable='true';t.focus();document.execCommand('selectAll',false,null);
    const done=()=>{t.contentEditable='false';TL.list[i].name=t.textContent.trim()||TL.list[i].name;tbSave(true);paint();};t.addEventListener('blur',done,{once:true});t.addEventListener('keydown',k=>{if(k.key==='Enter'){k.preventDefault();t.blur();}});});
  b.addEventListener('click',e=>{const T=curT();
    const tab=e.target.closest('[data-tab]');if(tab&&tab.contentEditable!=='true'){TL.act=+tab.dataset.tab;sel=null;undo=[];tbSave(true);paint();return;}
    const gr=e.target.closest('[data-gr]');if(gr){const t=TPL.blank(+gr.dataset.gr+1,+gr.dataset.gc+1);t.name='Table '+(TL.list.length+1);TL.list.push(t);TL.act=TL.list.length-1;picker=false;sel=null;tbSave(true);paint();return;}
    const tp=e.target.closest('[data-tpl]');if(tp){TL.list.push(TPL[tp.dataset.tpl]());TL.act=TL.list.length-1;picker=false;sel=null;tbSave(true);paint();return;}
    const a=e.target.closest('[data-a]')?.dataset.a;
    if(a==='new'){picker=!picker;paint();return;}
    if(a==='graph'){if(!open.graph)toggle('graph');return;}
    if(a==='del'){if(!confirmInline(e.target.closest('button')))return;TL.list.splice(TL.act,1);if(!TL.list.length)TL.list.push(TPL.blank(6,2));TL.act=Math.max(0,TL.act-1);tbSave(true);paint();return;}
    if(a==='csv'){const txt=T.g.map((row,r)=>row.map((x,c)=>x?x.t:'').join('\t')).join('\n');navigator.clipboard?.writeText(txt).then(()=>{e.target.textContent='Copied ✓';setTimeout(()=>{e.target.textContent='Copy (for Excel)';},1400);});return;}
    const op=e.target.closest('[data-op]')?.dataset.op;if(!op)return;
    if(op==='undo'){const u=undo.pop();if(u){TL.list[TL.act]=JSON.parse(u);tbSave(true);paint();}return;}
    const s=sel?norm(sel):{r0:NR(T)-1,c0:0,r1:NR(T)-1,c1:0};
    if(op==='rowU')mutate(T=>{const at=OPS.insRow(T,s.r0,T.rt[s.r0]==='h'?'h':'b');sel={r0:at,c0:s.c0,r1:at,c1:s.c0};});
    else if(op==='rowD')mutate(T=>{const x=T.g[s.r1][s.c1]||T.g[anc(T,s.r1,s.c1)[0]][anc(T,s.r1,s.c1)[1]];const [ar]=anc(T,s.r1,s.c1);const at=OPS.insRow(T,Math.max(s.r1,ar+x.rs-1)+1,'b');sel={r0:at,c0:s.c0,r1:at,c1:s.c0};});
    else if(op==='rowX')mutate(T=>{for(let r=s.r1;r>=s.r0;r--)OPS.delRow(T,Math.min(r,NR(T)-1));sel=null;});
    else if(op==='colL')mutate(T=>{OPS.insCol(T,s.c0);sel={r0:s.r0,c0:s.c0,r1:s.r0,c1:s.c0};});
    else if(op==='colR')mutate(T=>{const [ar,ac]=anc(T,s.r1,s.c1);const at=Math.max(s.c1,ac+T.g[ar][ac].cs-1)+1;OPS.insCol(T,at);sel={r0:s.r0,c0:at,r1:s.r0,c1:at};});
    else if(op==='colX')mutate(T=>{for(let c=s.c1;c>=s.c0;c--)OPS.delCol(T,Math.min(c,NC(T)-1));sel=null;});
    else if(op==='merge'){if(!sel||(s.r0===s.r1&&s.c0===s.c1)){flash(e.target,'Drag across cells first');return;}mutate(T=>{sel=OPS.merge(T,s);});}
    else if(op==='split')mutate(T=>{for(let r=s.r0;r<=s.r1;r++)for(let c=s.c0;c<=s.c1;c++){const [ar,ac]=anc(T,r,c);const x=T.g[ar][ac];if(x.cs>1||x.rs>1)OPS.split(T,ar,ac);}});
    else if(op==='head')mutate(T=>{for(let r=s.r0;r<=s.r1;r++)if(T.rt[r]!=='s')T.rt[r]=T.rt[r]==='h'?'b':'h';});
    else if(op==='sec')mutate(T=>{const at=OPS.insRow(T,Math.min(NR(T),s.r0),'s');foc=[at,0];sel=null;});
    else if(op==='clear')mutate(T=>{for(let r=s.r0;r<=s.r1;r++)for(let c=s.c0;c<=s.c1;c++){const x=T.g[r][c];if(x)x.t='';}});
    else if(op==='fill')mutate(T=>{for(let c=s.c0;c<=s.c1;c++){const rows=[];for(let r=(s.r0===s.r1?0:s.r0);r<=(s.r0===s.r1?NR(T)-1:s.r1);r++)if(T.rt[r]==='b'&&T.g[r][c])rows.push(r);
        const v=rows.map(r=>num(T.g[r][c].t)),i0=v.findIndex(x=>x!=null),i1=v.findIndex((x,i)=>i>i0&&x!=null);if(i0<0||i1<0)continue;const st=(v[i1]-v[i0])/(i1-i0);
        rows.forEach((r,i)=>{if(i>i1)T.g[r][c].t=String(+(v[i0]+st*(i-i0)).toPrecision(8));});}});
    else if(op==='mean')mutate(T=>{const vals=[];for(let r=s.r0;r<=s.r1;r++)for(let c=s.c0;c<=s.c1;c++){const x=T.g[r][c];const n=x?num(x.t):null;if(n!=null)vals.push(n);}
        if(!vals.length)return;const m=vals.reduce((a,b)=>a+b,0)/vals.length,dp=Math.max(...vals.map(v=>(String(v).split('.')[1]||'').length));
        let r=s.r0,c=s.c1+1;if(c>=NC(T)||!T.g[r][c]||T.g[r][c].t.trim()){c=s.c0;r=s.r1+1;if(r>=NR(T))OPS.insRow(T,NR(T),'b');}const [ar,ac]=anc(T,r,c);T.g[ar][ac].t=m.toFixed(Math.min(4,dp));});});
  function flash(btn,msg){const t=btn.textContent;btn.textContent=msg;setTimeout(()=>{btn.textContent=t;},1300);}}),

graph:()=>win('graph','📈 Graph',420,api=>{const b=api.body;const G=LS.get('graph',{x:0,y:1,fit:'line',tx:'',sec:''});let usr=null,drawing=false;
  b.classList.add('tk-graph');
  b.innerHTML=`<div class="tk-row"><label class="tk-mut">x <select class="tk-in" data-g="x"></select></label><label class="tk-mut">y <select class="tk-in" data-g="y"></select></label>
    <select class="tk-in" data-g="fit" aria-label="Line"><option value="none">Points only</option><option value="line">Best-fit straight line</option><option value="origin">Line through origin</option><option value="curve">Smooth curve</option></select><select class="tk-in" data-g="sec" aria-label="Which rows" hidden></select></div>
    <svg viewBox="0 0 400 270" role="img" aria-label="Graph"></svg>
    <div class="tk-row"><button class="tk-b sm" data-a="draw">✏️ Draw my own line</button><label class="tk-mut">Tangent at x = <input class="tk-in" data-g="tx" style="width:64px" inputmode="decimal"></label><button class="tk-b sm" data-a="png">Save picture</button></div>
    <div class="tk-res"></div>`;
  const ssec=b.querySelector('[data-g=sec]'),svg=b.querySelector('svg'),res=b.querySelector('.tk-res'),sx=b.querySelector('[data-g=x]'),sy=b.querySelector('[data-g=y]'),sf=b.querySelector('[data-g=fit]'),tx=b.querySelector('[data-g=tx]');
  const X0=48,X1=388,Y0=14,Y1=232;let sc=null;
  const nice=(lo,hi)=>{if(lo===hi){lo-=1;hi+=1;}const span=hi-lo,st0=Math.pow(10,Math.floor(Math.log10(span/5))),st=[1,2,5,10].map(k=>k*st0).find(s=>span/s<=6)||st0*10;return {lo:Math.floor(lo/st)*st,hi:Math.ceil(hi/st)*st,st};};
  const lab=c=>c?(c.u?`${c.n} / ${c.u}`:c.n):'';
  function paint(){const opts=TB.cols.map((c,i)=>`<option value="${i}">${esc(lab(c))}</option>`).join('');sx.innerHTML=opts;sy.innerHTML=opts;
    G.x=Math.min(G.x,TB.cols.length-1);G.y=Math.min(G.y,TB.cols.length-1);sx.value=G.x;sy.value=G.y;sf.value=G.fit;if(document.activeElement!==tx)tx.value=G.tx;
    const secs=TB.sections;ssec.hidden=!secs.length;ssec.innerHTML=`<option value="">All rows</option>`+secs.map(x=>`<option value="${x.r}">${esc(x.t)}</option>`).join('');if(!secs.some(x=>String(x.r)===String(G.sec)))G.sec='';ssec.value=G.sec;
    const P=TB.rowsIn(G.sec).map(r=>[num(r[G.x]),num(r[G.y])]).filter(p=>p[0]!=null&&p[1]!=null).sort((a,b)=>a[0]-b[0]);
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
  [sx,sy,sf,ssec].forEach(s=>s.onchange=()=>{G[s.dataset.g]=s.dataset.g==='fit'||s.dataset.g==='sec'?s.value:+s.value;LS.set('graph',G);paint();});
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
      tbLoad('Logger: '+n,['Time / s',u?`${n} / ${u}`:n],data.map(d=>[d[0],d[1]]));if(!open.table)toggle('table');if(!open.graph)toggle('graph');}});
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
window.LabToolkit={open:toggle,parseMr,table:TB,tables:TL,ops:OPS,load:tbLoad};
}catch(e){console.error('Toolkit failed',e);}
})();
