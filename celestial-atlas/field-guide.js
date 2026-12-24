import {FEATURES} from './world-features.js';
const icons={
 surface:'M3 15q4-6 8-1t10-4M6 8h.1M13 6h.1M16 17h.1',
 loops:'M2 18Q12-10 22 18M6 18Q12 1 18 18M9 18Q12 11 15 18',
 halo:'M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2M18 12a6 6 0 1 1-12 0 6 6 0 0 1 12 0',
 axis:'M7 22 17 2M4 9l16 6M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
 polar:'M12 3v18M4 7l16 10M4 17 20 7M9 5l3 3 3-3M9 19l3-3 3 3',
 hex:'M12 2 21 7v10l-9 5-9-5V7Z',
 jets:'M3 8h11q5-1 2-5M3 12h16q4 0 2-4M3 16h10q5 0 2 5',
 bare:'m2 18 7-13 5 8 3-4 5 9Zm5-8 3 2 2-2',
 dusk:'M2 16h20M6 20h12M5 16a7 7 0 0 1 14 0M12 2v3M4 5l2 2M20 5l-2 2',
 ring:'M19 12a7 7 0 1 1-14 0 7 7 0 0 1 14 0M6 11C-12 31 38-5 18 12'
};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"><path d="'+icons[k]+'"/></svg>';
export function guideHeader(b){
 const img=FEATURES[b.id]?'<img src="./assets/worlds/'+b.id+'-mini.png" alt="">':'';
 return '<div class="guide-head"><div><span>'+b.type+'</span><h2>'+b.name+'</h2></div>'+img+'</div>';
}
export function discover(c,b,interior,source,index,choose){
 const rows=FEATURES[b.id];
 const parts=rows?'<div class="region-picks">'+rows.map(([name,,,k],i)=>'<button aria-pressed="false" data-region="'+i+'">'+icon(k)+name+'</button>').join('')+'</div><section class="region-note" aria-live="polite"></section>':'';
 c.innerHTML=`<div class="discovery">${parts}
 <button class="open-cut" data-solar-depth="inside"><i style="background:radial-gradient(circle,${interior.layers.map((l,i)=>l.color+' '+(i?interior.layers[i-1].edge*100:0)+'% '+l.edge*100+'%').join(',')})"></i>Explore ${interior.layers.length} interior layers</button>
 <details ${rows?'':'open'}><summary>What shapes ${['sun','moon'].includes(b.id)?'the ':''}${b.name}?</summary><p>${b.science}</p><p>${b.inside}</p></details>
 <details><summary>How do we know?</summary><p>${interior.evidence}</p>${source}</details>
 <details><summary>${interior.question}</summary><p>${interior.answer}</p></details>
 <a class="solar-source" target="_blank" rel="noopener" href="${b.source}">NASA · ${b.name} science</a></div>`;
 if(!rows)return;
 const buttons=[...c.querySelectorAll('[data-region]')];
 function select(i,animate){
  const [,title,text,mode]=rows[i];
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  c.querySelector('.region-note').innerHTML='<h3>'+title+'</h3><p>'+text+'</p>';
  choose(i,mode,animate);
 }
 buttons.forEach((b,i)=>b.onclick=()=>select(i,true));select(index,false);
}
