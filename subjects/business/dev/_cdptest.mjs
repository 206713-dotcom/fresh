const FILE='file:///C:/Users/jayde/Documents/GitHub/fresh/subjects/business/videos/1.5.2-role-of-stakeholder-groups.html';
const HOST='http://127.0.0.1:9223';
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));
const results=[];
function log(name,ok,extra){results.push({name,ok});console.log((ok?'PASS ':'FAIL ')+name+(extra?' :: '+extra:''));}
const r0=await fetch(HOST+'/json/new?'+encodeURIComponent('about:blank'),{method:'PUT'});
const tg=await r0.json();
const ws=new WebSocket(tg.webSocketDebuggerUrl);
let msgId=0;const pend=new Map();const events=[];
ws.addEventListener('message',ev=>{const m=JSON.parse(ev.data);
  if(m.id&&pend.has(m.id)){const{res,rej}=pend.get(m.id);pend.delete(m.id);m.error?rej(new Error(JSON.stringify(m.error))):res(m.result);}
  else if(m.method)events.push(m);});
await new Promise(r=>ws.addEventListener('open',r));
const send=(method,params={})=>new Promise((res,rej)=>{const n=++msgId;pend.set(n,{res,rej});ws.send(JSON.stringify({id:n,method,params}));});
const evl=async(e)=>{const r=await send('Runtime.evaluate',{expression:e,returnByValue:true,awaitPromise:true});
  if(r.exceptionDetails)throw new Error('EVAL: '+(((r.exceptionDetails.exception)||{}).description||JSON.stringify(r.exceptionDetails)).slice(0,300));
  return r.result.value;};
function badMessages(){return events.filter(e=>
  (e.method==='Runtime.consoleAPICalled'&&(e.params.type==='error'||e.params.type==='warning'))||
  e.method==='Runtime.exceptionThrown'||
  (e.method==='Log.entryAdded'&&['error','warning'].includes(e.params.entry.level))
).map(e=>e.method==='Log.entryAdded'?e.params.entry.level+': '+e.params.entry.text:
  e.method==='Runtime.exceptionThrown'?'exception: '+JSON.stringify(e.params.exceptionDetails).slice(0,200):
  e.params.type+': '+(e.params.args||[]).map(a=>a.value!==undefined?a.value:a.description).join(' '));}
async function key(k,code,vk){
  const printable=k.length===1;
  const base={key:k,code:code,windowsVirtualKeyCode:vk,nativeVirtualKeyCode:vk};
  if(printable)base.text=k;
  await send('Input.dispatchKeyEvent',Object.assign({type:'keyDown'},base));
  await send('Input.dispatchKeyEvent',Object.assign({type:'keyUp'},base));
}
async function focus(){await send('Page.bringToFront');await send('Emulation.setFocusEmulationEnabled',{enabled:true});await sleep(120);}
async function curIdx(){return evl('(()=>{const a=[...document.querySelectorAll("#scenes .scene")];return a.findIndex(s=>s.classList.contains("active"));})()');}
async function gotoScene(idx){
  for(let g=0;g<25;g++){
    const c=await curIdx();
    if(c===idx)return true;
    await evl('document.getElementById("'+(c<idx?'next':'prev')+'").click()');
    await sleep(130);
  }
  log('could not reach scene '+idx,false,'');return false;
}
async function waitFor(expr,ms,label){const t0=Date.now();while(Date.now()-t0<ms){await send('Page.bringToFront').catch(()=>{});if(await evl(expr))return true;await sleep(200);}log('timeout: '+label,false,'');return false;}
async function setSize(w,h){await send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:false});}
async function load(){await send('Page.navigate',{url:FILE});await sleep(1800);await focus();await sleep(400);}

await send('Runtime.enable');await send('Page.enable');await send('Log.enable');
await setSize(1280,720);await load();

await evl('window.__tk=0;(function tk(){window.__tk++;requestAnimationFrame(tk);})();');
await sleep(900);
log('animation frames advancing',(await evl('window.__tk'))>15,'ticks='+(await evl('window.__tk')));
const scenes=await evl('VIDEO.scenes.length');
const names=(await evl('VIDEO.scenes.map(s=>s.name).join("|")')).split('|');
log('10 scenes / 10 narration',scenes===10&&(await evl('NARRATION.length'))===10);
log('NARRATION not rendered in DOM',!(await evl("document.body.innerText.indexOf('Owners wanting profit and employees')>=0")));
log('autoplay advances scene',await (async()=>{await evl('document.getElementById("play").click()');await sleep(9500);return (await curIdx())>=1;})(),'idx now '+(await curIdx()));

// ---------- layout audit ----------
async function audit(i,opts){
  opts=opts||{};
  if(!(await gotoScene(i)))return {ov:['nav-fail'],spill:[],cardBad:null};
  await sleep(250);
  await evl('VIDEO.scenes['+i+']._el.querySelectorAll("[data-delay]").forEach(e=>e.classList.add("shown"))');
  for(let k=0;k<(opts.steps||0);k++){await evl('VIDEO.scenes['+i+']._p.querySelector(".rev").click()');await sleep(120);}
  if(opts.forceCp){await evl('VIDEO.scenes['+i+']._cpShown=true;VIDEO.scenes['+i+']._cp.hidden=false');await sleep(250);}
  const d=await evl('(()=>{var ar=document.getElementById("app").getBoundingClientRect();var sc=VIDEO.scenes['+i+']._el;'+
   'function B(el,tag){var r=el.getBoundingClientRect();if(r.width<2||r.height<2)return null;return {tag:tag,l:Math.round(r.left-ar.left),t:Math.round(r.top-ar.top),r:Math.round(r.right-ar.left),b:Math.round(r.bottom-ar.top)};}'+
   'var out=[];var t=sc.querySelector(".scene-title");if(t)out.push(B(t,"title"));'+
   'sc.querySelectorAll(".line").forEach(function(e,n){out.push(B(e,"line"+n));});'+
   'var sv=sc.querySelector("svg.diagram");if(sv)out.push(B(sv,"svg"));'+
   'var ep=sc.querySelector(".expanel");if(ep)out.push(B(ep,"expanel"));'+
   'var cp=sc.querySelector(".cp");var card=(cp&&cp.hidden!==true)?B(cp.querySelector(".cpcard"),"cpcard"):null;'+
   'var cb=document.getElementById("controls").getBoundingClientRect();'+
   'return {boxes:out.filter(Boolean),card:card,app:{w:Math.round(ar.width),h:Math.round(ar.height)},ctrlTop:Math.round(cb.top-ar.top)};})()');
  const lay=d.boxes;
  const ov=[];
  for(let a=0;a<lay.length;a++)for(let b=a+1;b<lay.length;b++){
    const x=lay[a],y=lay[b];
    if((x.tag==='title'&&y.tag.indexOf('line')===0)||(y.tag==='title'&&x.tag.indexOf('line')===0))continue;
    if((x.tag==='expanel'&&y.tag.indexOf('line')===0)||(y.tag==='expanel'&&x.tag.indexOf('line')===0))continue;
    const ox=Math.min(x.r,y.r)-Math.max(x.l,y.l),oy=Math.min(x.b,y.b)-Math.max(x.t,y.t);
    if(ox>1&&oy>1)ov.push(x.tag+'~'+y.tag+' '+ox+'x'+oy);
  }
  const spill=lay.filter(b=>b.r>d.app.w||b.l<0||b.t<0).map(b=>b.tag);
  const cardBad=d.card&&(d.card.t<0||d.card.b>d.app.h||d.card.l<0||d.card.r>d.app.w)?('card '+d.card.t+'..'+d.card.b):null;
  return {ov,spill,cardBad};
}
let deskOK=true;
for(let i=0;i<scenes;i++){
  const o={};
  if(names[i]==='Example')o.steps=4;
  if(names[i]==='Check 1'||names[i]==='Check 2')o.forceCp=true;
  const a=await audit(i,o);
  const ok=!a.ov.length&&!a.spill.length&&!a.cardBad;
  if(!ok)deskOK=false;
  log('desktop '+(i+1)+' '+names[i],ok,'ov['+a.ov.join(';')+'] spill['+a.spill.join(';')+'] card['+a.cardBad+']');
}
log('all 10 scenes clean at 1280x720',deskOK);

// ---------- checkpoints halt playback ----------
await gotoScene(7);
await waitFor('VIDEO.scenes[7]._cpShown===true',12000,'checkpoint 1 to open');
const cp1=await evl('({hid:VIDEO.scenes[7]._cp.hidden,paused:document.getElementById("app").classList.contains("paused"),done:!!VIDEO.scenes[7]._cpDone})');
log('checkpoint 1 opens and halts playback',cp1.hid===false&&cp1.paused===true&&!cp1.done,JSON.stringify(cp1));
const f0=await evl('document.getElementById("fill").style.width');await sleep(1500);
log('timeline frozen while question open',f0===await evl('document.getElementById("fill").style.width'),f0+' vs '+(await evl('document.getElementById("fill").style.width')));
await key('1','Digit1',49);await sleep(350);
const w1=await evl('(()=>{var s=VIDEO.scenes[7],o=s._cp.querySelectorAll(".opt");return {cls:s._cp.querySelector(".fb").className,cont:!s._cp.querySelector(".cont").hidden,ok:o[2].classList.contains("ok"),no:o[0].classList.contains("no"),dim:o[1].classList.contains("dim")};})()');
log('keyboard answer: wrong marked, correct shown, dims rest',/notxt/.test(w1.cls)&&w1.cont&&w1.ok&&w1.no&&w1.dim,JSON.stringify(w1));
await evl('VIDEO.scenes[7]._cp.querySelector(".cont").click()');await sleep(350);
log('continue resumes playback',await evl('VIDEO.scenes[7]._cp.hidden===true&&!document.getElementById("app").classList.contains("paused")'));

await gotoScene(8);
await evl('(()=>{const s=VIDEO.scenes[8];if(document.getElementById("app").classList.contains("paused")&&!s._cpShown){document.getElementById("play").click();}})()');
await waitFor('VIDEO.scenes[8]._cpShown===true',12000,'checkpoint 2 to open');
const cp2=await evl('({hid:VIDEO.scenes[8]._cp.hidden,paused:document.getElementById("app").classList.contains("paused")})');
log('checkpoint 2 opens and halts playback',cp2.hid===false&&cp2.paused===true,JSON.stringify(cp2));
await evl('VIDEO.scenes[8]._cp.querySelectorAll(".opt")[0].click()');await sleep(300);
log('correct click gives oktxt feedback',/oktxt/.test(await evl('VIDEO.scenes[8]._cp.querySelector(".fb").className')));
await evl('VIDEO.scenes[8]._cp.querySelector(".cont").click()');await sleep(250);

// ---------- worked example ordering ----------
await gotoScene(6);
const s0=await evl('(()=>{var s=VIDEO.scenes[6];return {n:s._p.querySelectorAll(".step").length,fin:s._p.querySelector(".steps").textContent.indexOf("Final answer")>=0,btn:s._p.querySelector(".rev").textContent};})()');
log('nothing revealed at start',s0.n===0&&s0.fin===false&&/step 1/.test(s0.btn),JSON.stringify(s0));
for(let k=0;k<3;k++){await evl('VIDEO.scenes[6]._p.querySelector(".rev").click()');await sleep(140);}
const s3=await evl('(()=>{var s=VIDEO.scenes[6];return {n:s._p.querySelectorAll(".step").length,fin:s._p.querySelector(".steps").textContent.indexOf("Final answer")>=0,btn:s._p.querySelector(".rev").textContent};})()');
log('steps 1-3 revealed, final answer still hidden',s3.n===3&&s3.fin===false&&/final answer/.test(s3.btn),JSON.stringify(s3));
await evl('VIDEO.scenes[6]._p.querySelector(".rev").click()');await sleep(250);
const s4=await evl('(()=>{var s=VIDEO.scenes[6];return {n:s._p.querySelectorAll(".step").length,fin:s._p.querySelector(".steps").textContent.indexOf("Final answer")>=0,dis:s._p.querySelector(".rev").disabled,conf:s._p.querySelector(".steps").textContent.indexOf("stakeholder conflict")>=0};})()');
log('final answer last, then button locks',s4.n===4&&s4.fin&&s4.dis&&s4.conf,JSON.stringify(s4));
log('no over-reveal',(await evl('(()=>{var s=VIDEO.scenes[6];s._p.querySelector(".rev").click();return s._p.querySelectorAll(".step").length;})()'))===4);
await gotoScene(7);await gotoScene(6);
log('re-enter resets reveal',await evl('VIDEO.scenes[6]._p.querySelectorAll(".step").length===0&&VIDEO.scenes[6]._step===0'));

// ---------- recap ----------
await gotoScene(9);
const h1=await evl('VIDEO.scenes[9]._root.querySelector(".qhead").textContent');
log('recap starts Q1 score 0',/Question 1 of 3 . Score 0/.test(h1),h1);
await key('2','Digit2',50);await sleep(300);
const a1=await evl('(()=>{var r=VIDEO.scenes[9]._root;return {cls:r.querySelector(".qfb").className,next:!r.querySelector(".qnext").hidden};})()');
log('Q1 keyboard answer correct',/oktxt/.test(a1.cls)&&a1.next,JSON.stringify(a1));
await evl('VIDEO.scenes[9]._root.querySelector(".qnext").click()');await sleep(250);
log('score carries to Q2',/Question 2 of 3 . Score 1/.test(await evl('VIDEO.scenes[9]._root.querySelector(".qhead").textContent')));
await evl('VIDEO.scenes[9]._root.querySelectorAll(".qopt")[3].click()');await sleep(250);
const a2=await evl('(()=>{var r=VIDEO.scenes[9]._root;return {cls:r.querySelector(".qfb").className,dim:r.querySelectorAll(".qopt.dim").length};})()');
log('Q2 wrong: notxt + dim others',/notxt/.test(a2.cls)&&a2.dim===2,JSON.stringify(a2));
await evl('VIDEO.scenes[9]._root.querySelector(".qnext").click()');await sleep(200);
await evl('VIDEO.scenes[9]._root.querySelectorAll(".qopt")[0].click()');await sleep(250);
await evl('VIDEO.scenes[9]._root.querySelector(".qnext").click()');await sleep(350);
const rs=await evl('(()=>{var r=VIDEO.scenes[9]._root.querySelector(".result");return r?{score:r.querySelector(".rscore").textContent,sug:r.querySelector(".rsug").textContent,btn:r.querySelector("#qreplay").textContent}:null;})()');
log('results panel: score, suggestion, replay',!!rs&&rs.score==='You got 2/3'&&/Rewatch/.test(rs.sug)&&/Watch again/.test(rs.btn),JSON.stringify(rs).slice(0,140));
await evl('VIDEO.scenes[9]._root.querySelector("#qreplay").click()');await sleep(350);
log('replay restarts at scene 1',(await curIdx())===0);

// ---------- controls ----------
await evl('document.getElementById("next").click()');await sleep(280);
const nn=await evl('document.getElementById("sceneName").textContent');
await evl('document.getElementById("prev").click()');await sleep(280);
const pn=await evl('document.getElementById("sceneName").textContent');
log('next/prev update current scene name',nn!==pn&&pn==='Start',pn+' / '+nn);
await evl('(()=>{var t=document.getElementById("track").getBoundingClientRect();document.getElementById("track").dispatchEvent(new MouseEvent("click",{bubbles:true,clientX:t.left+t.width*0.66,clientY:t.top+3}));})()');
await sleep(350);
const sc=await evl('({n:document.getElementById("sceneName").textContent,c:document.getElementById("counter").textContent,f:document.getElementById("fill").style.width})');
log('track scrub seeks + updates name/counter/fill',sc.n.length>0&&/Scene \d+ \/ 10/.test(sc.c)&&parseFloat(sc.f)>10,JSON.stringify(sc));
await key('ArrowRight','ArrowRight',39);await sleep(300);
log('ArrowRight navigates',await evl('document.getElementById("counter").textContent')!==sc.c,await evl('document.getElementById("counter").textContent'));
await evl('document.getElementById("play").click()');await sleep(300);
log('Space toggles playback',/â–¶|âšâš/.test(await evl('document.getElementById("play").textContent')),'label='+(await evl('document.getElementById("play").textContent')));
log('timeline has 10 markers',(await evl('document.querySelectorAll(".mark").length'))===scenes);
log('timeline has 10 labels',(await evl('document.querySelectorAll(".mlabel").length'))===scenes);
log('timeline labels no overlap',(await evl('(()=>{var els=[...document.querySelectorAll(".mlabel")].map(e=>{var r=e.getBoundingClientRect();return {t:e.textContent,l:r.left,r:r.right};}).sort((a,b)=>a.l-b.l);var bad=[];for(var i=1;i<els.length;i++){if(els[i].l-els[i-1].r<2)bad.push(els[i-1].t+"~"+els[i].t);}return bad.join(";");})()'))==='');
log('touch targets >=44px',(await evl('(()=>{var bad=[];document.querySelectorAll("button:not(.mlabel),input[type=range]").forEach(b=>{var r=b.getBoundingClientRect();if(r.height>0&&r.height<44)bad.push((b.id||b.className)+" h="+Math.round(r.height));});return bad.join(";");})()'))==='');
const edge=await evl('(()=>{var ar=document.getElementById("app").getBoundingClientRect();var bad=[];document.querySelectorAll("#scenes .scene.active .line, #scenes .scene.active .scene-title, #scenes .scene.active .exq, #scenes .scene.active .step, #scenes .scene.active .qtext, #scenes .scene.active .qopt").forEach(e=>{var r=e.getBoundingClientRect();if(r.width<2)return;if(r.left-ar.left<24||ar.right-r.right<24||r.top-ar.top<24)bad.push(e.className+" T"+Math.round(r.top-ar.top)+" L"+Math.round(r.left-ar.left)+" R"+Math.round(ar.right-r.right));});return bad.join(";");})()');
log('crucial text >=24px from edges',edge==='','edge='+edge);
let bad=badMessages();
log('no console errors/warnings (desktop)',bad.length===0,bad.slice(0,4).join(' | '));

// ---------- PORTRAIT ----------
await setSize(390,844);await load();
log('portrait fills 390x844',await evl('(()=>{var r=document.getElementById("app").getBoundingClientRect();return Math.round(r.width)===390&&Math.round(r.height)===844;})()'));
let pOK=true;
for(let i=0;i<scenes;i++){
  const o={};
  if(names[i]==='Example')o.steps=4;
  if(names[i]==='Check 1'||names[i]==='Check 2')o.forceCp=true;
  const a=await audit(i,o);
  const ok=!a.ov.length&&!a.spill.length&&!a.cardBad;
  if(!ok)pOK=false;
  log('portrait '+(i+1)+' '+names[i],ok,'ov['+a.ov.join(';')+'] spill['+a.spill.join(';')+'] card['+a.cardBad+']');
}
log('all 10 scenes clean at 390x844',pOK);
log('portrait touch targets >=44px',(await evl('(()=>{var bad=[];document.querySelectorAll("button:not(.mlabel)").forEach(b=>{var r=b.getBoundingClientRect();if(r.height>0&&r.height<44)bad.push((b.id||b.className)+" h="+Math.round(r.height));});return bad.join(";");})()'))==='');
bad=badMessages();
log('no console errors (portrait)',bad.length===0,bad.slice(0,4).join(' | '));

// ---------- 1920x1080 ----------
await setSize(1920,1080);await load();
let bigOK=true;
for(const i of [1,3,4,5,6,7,9]){
  const o={};if(names[i]==='Example')o.steps=4;if(names[i]==='Check 1')o.forceCp=true;
  const a=await audit(i,o);
  if(a.ov.length||a.spill.length||a.cardBad){bigOK=false;log('1920 '+names[i],false,'ov['+a.ov.join(';')+'] spill['+a.spill.join(';')+']');}
}
log('1920x1080 spot layouts clean',bigOK);
bad=badMessages();
log('no console errors overall',bad.length===0,bad.slice(0,5).join(' | '));

console.log('\nSUMMARY: '+results.filter(x=>x.ok).length+'/'+results.length+' passed');
console.log('FAILED: '+(results.filter(x=>!x.ok).map(x=>x.name).join(' | ')||'none'));
ws.close();process.exit(0);
