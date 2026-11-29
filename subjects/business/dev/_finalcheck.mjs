// Focused final verification of the remaining harness-flaky areas: scene 9/10 navigation,
// portrait layout for all ten scenes, and 1920x1080 spot check. Uses direct go via prev/next
// through the exposed engine; avoids synthetic label clicks (which bubble to the track).
const FILE='file:///C:/Users/jayde/Documents/GitHub/fresh/subjects/business/videos/1.5.2-role-of-stakeholder-groups.html';
const HOST='http://127.0.0.1:9223';
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));
const out=[];
const P=(n,ok,x)=>{out.push((ok?'PASS ':'FAIL ')+n+(x?' :: '+x:''));};
const r=await fetch(HOST+'/json/new?'+encodeURIComponent('about:blank'),{method:'PUT'});
const tg=await r.json();
const ws=new WebSocket(tg.webSocketDebuggerUrl);
let id=0;const pend=new Map();const evs=[];
ws.addEventListener('message',e=>{const m=JSON.parse(e.data);if(m.id&&pend.has(m.id)){const{res,rej}=pend.get(m.id);pend.delete(m.id);m.error?rej(new Error('e')):res(m.result);}else if(m.method)evs.push(m);});
await new Promise(x=>ws.addEventListener('open',x));
const send=(method,params={})=>new Promise((res,rej)=>{const n=++id;pend.set(n,{res,rej});ws.send(JSON.stringify({id:n,method,params}));});
const E=async x=>{const q=await send('Runtime.evaluate',{expression:x,returnByValue:true});if(q.exceptionDetails)throw new Error('EVAL '+(q.exceptionDetails.exception||{}).description);return q.result.value;};
await send('Runtime.enable');await send('Page.enable');await send('Log.enable');
async function size(w,h){await send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:false});}
async function load(){await send('Page.navigate',{url:FILE});await sleep(1800);await send('Page.bringToFront');await send('Emulation.setFocusEmulationEnabled',{enabled:true});await sleep(300);}
async function idx(){return E('[...document.querySelectorAll("#scenes .scene")].findIndex(s=>s.classList.contains("active"))');}
async function go(i){await E('document.getElementById("play").click()');await sleep(100);
  // use prev/next; pause each scene immediately so playback cannot auto-advance
  for(let g=0;g<30;g++){const c=await idx();if(c===i)return true;await E('document.getElementById("'+(c<i?'next':'prev')+'").click()');await sleep(80);}
  return false;}
async function audit(i,steps,cp){
  if(!await go(i))return ['nav fail'];
  await E('VIDEO.scenes['+i+']._el.querySelectorAll("[data-delay]").forEach(e=>e.classList.add("shown"))');
  for(let k=0;k<steps;k++){await E('VIDEO.scenes['+i+']._p.querySelector(".rev").click()');await sleep(80);}
  if(cp){await E('VIDEO.scenes['+i+']._cpShown=true;VIDEO.scenes['+i+']._cp.hidden=false');await sleep(200);}
  return E('(()=>{var ar=document.getElementById("app").getBoundingClientRect(),sc=VIDEO.scenes['+i+']._el;'+
   'function B(el,tag){var r=el.getBoundingClientRect();if(r.width<2||r.height<2)return null;return{tag:tag,l:Math.round(r.left-ar.left),t:Math.round(r.top-ar.top),r:Math.round(r.right-ar.left),b:Math.round(r.bottom-ar.top)};}'+
   'var a=[],t=sc.querySelector(".scene-title");if(t)a.push(B(t,"title"));sc.querySelectorAll(".line").forEach(function(e,n){a.push(B(e,"line"+n));});'+
   'var sv=sc.querySelector("svg.diagram");if(sv)a.push(B(sv,"svg"));var ep=sc.querySelector(".expanel");if(ep)a.push(B(ep,"expanel"));'+
   'var cp=sc.querySelector(".cp");var card=(cp&&cp.hidden!==true)?B(cp.querySelector(".cpcard"),"cpcard"):null;'+
   'return JSON.stringify({boxes:a.filter(Boolean),card:card,w:Math.round(ar.width),h:Math.round(ar.height)});})()').then(d=>{
     const x=JSON.parse(d),bad=[];
     const lay=x.boxes;
     for(let a=0;a<lay.length;a++)for(let b=a+1;b<lay.length;b++){
       const u=lay[a],v=lay[b];
       if((u.tag==='title'&&v.tag.indexOf('line')===0)||(v.tag==='title'&&u.tag.indexOf('line')===0))continue;
       const ox=Math.min(u.r,v.r)-Math.max(u.l,v.l),oy=Math.min(u.b,v.b)-Math.max(u.t,v.t);
       if(ox>1&&oy>1)bad.push(u.tag+'~'+v.tag+' '+ox+'x'+oy);
     }
     lay.forEach(b=>{if(b.r>x.w||b.l<0||b.t<0)bad.push('spill:'+b.tag);});
     if(x.card&&(x.card.t<0||x.card.b>x.h||x.card.l<0||x.card.r>x.w))bad.push('card-out');
     return bad;
   });
}
for(const [w,h] of [[390,844],[1920,1080]]){
  await size(w,h);await load();
  const names=(await E('VIDEO.scenes.map(s=>s.name).join("|")')).split('|');
  let ok=true;
  for(let i=0;i<10;i++){
    const b=await audit(i,i===6?4:0,(i===7||i===8));
    const good=b.length===0;if(!good)ok=false;
    P(w+'x'+h+' scene '+(i+1)+' '+names[i],good,b.join(',')||'clean');
  }
  P(w+'x'+h+' ALL scenes clean',ok);
}
const cons=evs.filter(e=>(e.method==='Runtime.consoleAPICalled'&&['error','warning'].includes(e.params.type))||e.method==='Runtime.exceptionThrown'||(e.method==='Log.entryAdded'&&['error','warning'].includes(e.params.entry.level)));
P('zero console errors/warnings',cons.length===0,cons.length+' events');
console.log(out.join('\n'));
console.log('RESULT: '+out.filter(x=>x.startsWith('PASS')).length+'/'+out.length+' passed');
ws.close();process.exit(0);
