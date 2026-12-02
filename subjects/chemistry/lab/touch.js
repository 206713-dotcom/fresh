/* =====================================================================
   TOUCH LAYOUT: iPad and phones only (coarse pointer, or a narrow
   screen). The bench fills the screen and the shelf and inspector sit
   in a fixed dock underneath that scrolls on its own, so the page
   itself never scrolls. On phones the dock shows one panel at a time.
   ===================================================================== */
(function(){'use strict';
const css=document.createElement('style');css.textContent=`
.dockbar{display:none}
@media (pointer:coarse) and (min-width:900px){
  .app{grid-template-columns:212px minmax(0,1fr) 260px;gap:8px;padding-block:8px}
  .brand span{display:none}
  .tb{min-height:38px;min-width:38px}
  .cards{grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}
  .card{padding:6px 4px}.card svg{height:40px}
  .hint{display:none}
  .tabs .tab{font-size:11px;padding:6px 2px}
}
@media (pointer:coarse) and (max-width:899px),(max-width:620px){
  html,body{height:100%;overflow:hidden;overscroll-behavior:none}
  .app{flex:1 1 auto;height:auto;min-height:0;gap:8px;padding-block:8px;
    grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) 38%;grid-template-areas:"head head" "stage stage" "pal insp"}
  .stage{height:auto;min-height:0}
  .shelf{max-height:none}
  header{flex-wrap:nowrap;gap:8px}
  .brand{gap:8px;flex:none}.brand span{display:none}.brand h1{font-size:15.5px;white-space:nowrap}
  .tools{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;min-width:0}
  .tools::-webkit-scrollbar{display:none}
  .tb{min-height:38px;min-width:38px;flex:none}
  .cards{grid-template-columns:repeat(auto-fill,minmax(80px,1fr));gap:5px}
  .card{padding:6px 4px}.card svg{height:38px}.card span{font-size:11px}
  .bin{width:52px;height:52px;right:8px;bottom:8px}
  .hint{display:none}
  #insp{padding:12px;gap:12px}
}
@media (max-width:620px){
  .app{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto 44%;grid-template-areas:"head" "stage" "dockbar" "dock"}
  .pal,.insp{grid-area:dock}
  html:not(.dock-insp) .insp{display:none}
  html.dock-insp .pal{display:none}
  .dockbar{display:flex;grid-area:dockbar;gap:4px;padding:3px;border:1px solid var(--line);border-radius:12px;background:var(--panel)}
  .dockbar button{all:unset;box-sizing:border-box;flex:1;text-align:center;padding:9px 6px;border-radius:9px;font-size:13px;font-weight:700;color:var(--muted);cursor:pointer;position:relative}
  .dockbar button[aria-selected="true"]{background:var(--accent-soft);color:var(--accent)}
  .dockbar button i{position:absolute;top:7px;margin-left:4px;width:7px;height:7px;border-radius:50%;background:var(--accent)}
  .dockbar button i[hidden]{display:none}
  .brand h1,#zoomv,header .tsep{display:none}
  .brand .back{padding:0 10px}
}`;
document.head.appendChild(css);

const bar=document.createElement('div');bar.className='dockbar';bar.setAttribute('role','tablist');bar.setAttribute('aria-label','Panels');
bar.innerHTML='<button type="button" role="tab" data-d="pal" aria-selected="true">Shelf &amp; conditions</button><button type="button" role="tab" data-d="insp" aria-selected="false">Experiments &amp; details<i hidden></i></button>';
document.querySelector('.app').appendChild(bar);
const dot=bar.querySelector('i');
function show(d){document.documentElement.classList.toggle('dock-insp',d==='insp');bar.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b.dataset.d===d));if(d==='insp')dot.hidden=true;}
bar.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(b.dataset.d);});
/* a dot on the other tab when something new is selected while it is hidden */
let lastSel=null;setInterval(()=>{const s=typeof selId!=='undefined'?selId:null;if(s!==lastSel){lastSel=s;if(s&&!document.documentElement.classList.contains('dock-insp'))dot.hidden=false;}},400);
/* the bench resizes with the dock, so keep the view right */
let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{try{applyView();}catch(e){}},120);});
})();
