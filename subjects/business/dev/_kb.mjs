const FILE='file:///C:/Users/jayde/Documents/GitHub/fresh/subjects/business/videos/1.5.2-role-of-stakeholder-groups.html';
const HOST='http://127.0.0.1:9223';
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));
const r0=await fetch(HOST+'/json/new?'+encodeURIComponent('about:blank'),{method:'PUT'});
const tg=await r0.json();
const ws=new WebSocket(tg.webSocketDebuggerUrl);
let msgId=0;const pend=new Map();
ws.addEventListener('message',ev=>{const m=JSON.parse(ev.data);if(m.id&&pend.has(m.id)){const{res,rej}=pend.get(m.id);pend.delete(m.id);m.error?rej(new Error('e')):res(m.result);}});
await new Promise(r=>ws.addEventListener('open',r));
const send=(method,params={})=>new Promise((res,rej)=>{const n=++msgId;pend.set(n,{res,rej});ws.send(JSON.stringify({id:n,method,params}));});
const evl=async(e)=>{const r=await send('Runtime.evaluate',{expression:e,returnByValue:true});if(r.exceptionDetails)throw new Error('EVAL');return r.result.value;};
await send('Runtime.enable');await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride',{width:1280,height:720,deviceScaleFactor:1,mobile:false});
await send('Page.navigate',{url:FILE});await sleep(1800);
await send('Page.bringToFront');await send('Emulation.setFocusEmulationEnabled',{enabled:true});
await send('Page.setWebLifecycleState',{state:'active'}).catch(()=>{});
await sleep(400);
await evl('window.__ev=[];document.addEventListener("keydown",function(e){window.__ev.push([e.key,e.code,e.target&&e.target.tagName]);},true);');
// tick probe
await evl('window.__tk=0;(function tk(){window.__tk++;requestAnimationFrame(tk);})();');
const tkA=await evl('window.__tk');await sleep(1000);const tkB=await evl('window.__tk');
console.log('rAF ticks over 1s:',tkB-tkA);
// go to recap
await evl('document.querySelectorAll(".mlabel")[9].click()');await sleep(400);
console.log('active scene:',await evl('document.getElementById("sceneName").textContent'),await evl('document.getElementById("counter").textContent'));
async function key(k,code,vk){await send('Input.dispatchKeyEvent',{type:'keyDown',key:k,code:code,windowsVirtualKeyCode:vk,nativeVirtualKeyCode:vk,text:k});
  await send('Input.dispatchKeyEvent',{type:'keyUp',key:k,code:code,windowsVirtualKeyCode:vk,nativeVirtualKeyCode:vk});}
await key('2','Digit2',50);await sleep(400);
console.log('captured events:',await evl('JSON.stringify(window.__ev)'));
console.log('qfb class:',await evl('(()=>{var f=document.querySelector("#scenes .scene:last-child .qfb");return f?f.className:"none";})()'));
console.log('score now:',await evl('(()=>{var h=document.querySelector("#scenes .scene:last-child .qhead");return h?h.textContent:"none";})()'));
// also test checkpoint digit path
await evl('document.querySelectorAll(".mlabel")[7].click()');await sleep(200);
await evl('VIDEO.scenes[7]._cp.hidden=false;VIDEO.scenes[7]._cpShown=true;');
await sleep(200);
await key('3','Digit3',51);await sleep(400);
console.log('cp after key3 fb:',await evl('VIDEO.scenes[7]._cp.querySelector(".fb").className'));
console.log('cp _cpAns:',await evl('!!VIDEO.scenes[7]._cpAns'));
ws.close();process.exit(0);
