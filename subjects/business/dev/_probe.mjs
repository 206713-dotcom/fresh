const FILE='file:///C:/Users/jayde/Documents/GitHub/fresh/subjects/business/videos/1.5.2-role-of-stakeholder-groups.html';
const PEER='file:///C:/Users/jayde/Documents/GitHub/fresh/subjects/business/videos/1.4.1-different-types-of-business-organisation.html';
const HOST='http://127.0.0.1:9223';
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));
const r0=await fetch(HOST+'/json/new?'+encodeURIComponent('about:blank'),{method:'PUT'});
const tg=await r0.json();
const ws=new WebSocket(tg.webSocketDebuggerUrl);
let msgId=0;const pend=new Map();
ws.addEventListener('message',ev=>{const m=JSON.parse(ev.data);if(m.id&&pend.has(m.id)){const{res,rej}=pend.get(m.id);pend.delete(m.id);m.error?rej(new Error('x')):res(m.result);}});
await new Promise(r=>ws.addEventListener('open',r));
const send=(method,params={})=>new Promise((res,rej)=>{const n=++msgId;pend.set(n,{res,rej});ws.send(JSON.stringify({id:n,method,params}));});
const evl=async(e)=>{const r=await send('Runtime.evaluate',{expression:e,returnByValue:true});if(r.exceptionDetails)throw new Error('EVAL '+(r.exceptionDetails.exception||{}).description);return r.result.value;};
await send('Runtime.enable');await send('Page.enable');
async function probe(url,label){
  await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:false});
  await send('Page.navigate',{url});await sleep(2000);await send('Page.bringToFront');await sleep(600);
  // navigate to example scene (index with kind example)
  const idx=await evl('VIDEO.scenes.findIndex(s=>s.kind==="example")');
  await evl('document.querySelectorAll(".mlabel")['+idx+'].click()');await sleep(300);
  await evl('VIDEO.scenes['+idx+']._el.querySelectorAll("[data-delay]").forEach(e=>e.classList.add("shown"))');
  const snap0=await evl(`(()=>{var ar=document.getElementById('app').getBoundingClientRect();var sc=VIDEO.scenes[${idx}]._el;
    function R(e){if(!e)return null;var r=e.getBoundingClientRect();return {t:Math.round(r.top-ar.top),b:Math.round(r.bottom-ar.top),l:Math.round(r.left-ar.left),r:Math.round(r.right-ar.left),h:Math.round(r.height)};}
    return {title:R(sc.querySelector('.scene-title')),body:R(sc.querySelector('.body')),textcol:R(sc.querySelector('.textcol')),diag:R(sc.querySelector('.diag')),svg:R(sc.querySelector('svg.diagram')),expanel:R(sc.querySelector('.expanel')),lines:[...sc.querySelectorAll('.line')].map(R)};})()`);
  const nSteps=await evl('VIDEO.scenes['+idx+'].example.steps.length');
  for(let k=0;k<nSteps;k++){await evl('VIDEO.scenes['+idx+']._p.querySelector(".rev").click()');await sleep(80);}
  await sleep(300);
  const snap4=await evl(`(()=>{var ar=document.getElementById('app').getBoundingClientRect();var sc=VIDEO.scenes[${idx}]._el;
    function R(e){if(!e)return null;var r=e.getBoundingClientRect();return {t:Math.round(r.top-ar.top),b:Math.round(r.bottom-ar.top),l:Math.round(r.left-ar.left),r:Math.round(r.right-ar.left),h:Math.round(r.height)};}
    return {expanel:R(sc.querySelector('.expanel')),steps:R(sc.querySelector('.steps')),body:R(sc.querySelector('.body')),diag:R(sc.querySelector('.diag')),svg:R(sc.querySelector('svg.diagram')),appH:Math.round(ar.height)};})()`);
  console.log('=== '+label+' (example scene idx '+idx+') ===');
  console.log('initial', JSON.stringify(snap0));
  console.log('after-all-steps', JSON.stringify(snap4));
}
await probe(FILE,'MY FILE 1.5.2');
await probe(PEER,'PEER 1.4.1 (existing accepted file)');
ws.close();process.exit(0);
