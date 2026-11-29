const FILE = 'file:///C:/Users/jayde/Documents/GitHub/fresh/subjects/business/videos/6.4.1-ethical-issues.html';
const HOST = 'http://127.0.0.1:9223';
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const results = [];
function log(name, ok, extra) {
  results.push({ name, ok });
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (extra ? ' :: ' + extra : ''));
}

async function newPage() {
  const r = await fetch(HOST + '/json/new?' + encodeURIComponent('about:blank'), { method: 'PUT' });
  return await r.json();
}
function connect(url) {
  const ws = new WebSocket(url);
  let id = 0; const pend = new Map(); const events = [];
  ws.addEventListener('message', ev => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pend.has(msg.id)) { const { res, rej } = pend.get(msg.id); pend.delete(msg.id); msg.error ? rej(new Error(JSON.stringify(msg.error))) : res(msg.result); }
    else if (msg.method) events.push(msg);
  });
  return new Promise(resolve => {
    ws.addEventListener('open', () => {
      resolve({
        send(method, params = {}) { return new Promise((res, rej) => { const n = ++id; pend.set(n, { res, rej }); ws.send(JSON.stringify({ id: n, method, params })); }); },
        events, close() { ws.close(); }
      });
    });
  });
}
const target = await newPage();
const cdp = await connect(target.webSocketDebuggerUrl);
await cdp.send('Runtime.enable');
await cdp.send('Page.enable');
await cdp.send('Log.enable');

async function setSize(w, h) { await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false }); }
async function load() { await cdp.send('Page.navigate', { url: FILE }); await sleep(2200); }
async function val(expr) {
  const r = await cdp.send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error('eval error: ' + JSON.stringify(r.exceptionDetails).slice(0, 300));
  return r.result.value;
}
function badMessages() {
  const bad = cdp.events.filter(e =>
    (e.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(e.params.type)) ||
    e.method === 'Runtime.exceptionThrown' ||
    (e.method === 'Log.entryAdded' && ['error', 'warning'].includes(e.params.entry.level)));
  return bad.map(e => {
    if (e.method === 'Runtime.consoleAPICalled') return e.params.type + ': ' + (e.params.args || []).map(a => a.value !== undefined ? a.value : a.description).join(' ');
    if (e.method === 'Runtime.exceptionThrown') return 'exception: ' + JSON.stringify(e.params.exceptionDetails).slice(0, 240);
    return e.params.entry.level + ': ' + e.params.entry.text + ' ' + (e.params.entry.url || '');
  });
}

const AUDIT = `(async () => {
  const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));
  const app=document.getElementById('app'), ar=app.getBoundingClientRect();
  const ctrlTop=document.getElementById('controls').getBoundingClientRect().top-ar.top;
  const tight=(el)=>{const r=document.createRange();r.selectNodeContents(el);
    const list=[...r.getClientRects()].filter(x=>x.width>1&&x.height>1);
    if(!list.length)return null;let l=1e9,t=1e9,rr=-1e9,b=-1e9;
    list.forEach(x=>{l=Math.min(l,x.left);t=Math.min(t,x.top);rr=Math.max(rr,x.right);b=Math.max(b,x.bottom);});
    return {l:l-ar.left,t:t-ar.top,r:rr-ar.left,b:b-ar.top};};
  const ink=(svg)=>{try{const bb=svg.getBBox();const m=svg.getScreenCTM();if(!m)return null;
    const pts=[[bb.x,bb.y],[bb.x+bb.width,bb.y],[bb.x,bb.y+bb.height],[bb.x+bb.width,bb.y+bb.height]]
      .map(p=>({x:m.a*p[0]+m.c*p[1]+m.e,y:m.b*p[0]+m.d*p[1]+m.f}));
    const xs=pts.map(p=>p.x),ys=pts.map(p=>p.y);
    return {l:Math.min.apply(null,xs)-ar.left,t:Math.min.apply(null,ys)-ar.top,r:Math.max.apply(null,xs)-ar.left,b:Math.max.apply(null,ys)-ar.top};}catch(e){return null;}};
  const scenes=[...VIDEO.scenes];
  const out=[];
  for(let i=0;i<scenes.length;i++){
    scenes.forEach(s=>s._el.classList.remove('active')); scenes[i]._el.classList.add('active');
    const el=scenes[i]._el;
    el.querySelectorAll('[data-delay]').forEach(e=>e.classList.add('shown'));
    const rev=el.querySelector('.rev');
    if(rev){rev.disabled=false;for(let k=0;k<4;k++){rev.click();await sleep(30);}}
    if(scenes[i].slider){const inp=el.querySelector('input[type=range]');
      if(inp){for(const v of [inp.max,inp.min,'40']){inp.value=v;inp.dispatchEvent(new Event('input',{bubbles:true}));await sleep(30);}}}
    if(scenes[i].kind==='recap'){const o=el.querySelectorAll('.qopt');if(o[0])o[0].click();await sleep(50);}
    await sleep(60);
    const rects=[];
    const addT=(e,tag)=>{if(!e)return;const q=tight(e);if(q&&q.r-q.l>2)rects.push({tag:tag,l:q.l,t:q.t,r:q.r,b:q.b});};
    const addB=(e,tag)=>{if(!e)return;const cs=getComputedStyle(e);if(cs.display==='none')return;
      const r=e.getBoundingClientRect();if(r.width<2||r.height<2)return;
      rects.push({tag:tag,l:r.left-ar.left,t:r.top-ar.top,r:r.right-ar.left,b:r.bottom-ar.top});};
    addT(el.querySelector('.chip'),'chip');
    addT(el.querySelector('.scene-title'),'title');
    addT(el.querySelector('.subtitle'),'subtitle');
    el.querySelectorAll('.line').forEach((e,k)=>addT(e,'line'+k));
    const svg=el.querySelector('svg.diagram');
    if(svg){const q=ink(svg);if(q)rects.push({tag:'svgink',l:q.l,t:q.t,r:q.r,b:q.b});addB(svg,'svgbox');}
    addB(el.querySelector('.sliderbox'),'slider');
    addB(el.querySelector('.expanel'),'expanel');
    addT(el.querySelector('.exq'),'exq');
    el.querySelectorAll('.step').forEach((e,k)=>addT(e,'step'+k));
    addB(el.querySelector('.cpcard'),'cpcard');
    addB(el.querySelector('.quizroot'),'quiz');
    addB(el.querySelector('.result'),'result');
    const pairs=[];
    for(let a=0;a<rects.length;a++)for(let b=a+1;b<rects.length;b++){
      const A=rects[a],B=rects[b];
      if(A.tag==='svgbox'||B.tag==='svgbox')continue;
      if((A.tag==='cpcard'||B.tag==='cpcard'))continue;
      const x=Math.min(A.r,B.r)-Math.max(A.l,B.l), y=Math.min(A.b,B.b)-Math.max(A.t,B.t);
      if(x>2&&y>2)pairs.push(A.tag+'~'+B.tag+' '+Math.round(x)+'x'+Math.round(y));
    }
    const bad=rects.filter(r=>r.tag!=='svgbox'&&(r.r>ar.width+1||r.b>ctrlTop+1||r.l<-1||r.t<-1))
      .map(r=>r.tag+'['+Math.round(r.l)+','+Math.round(r.t)+','+Math.round(r.r)+','+Math.round(r.b)+']');
    const txts=[...el.querySelectorAll('svg text')].filter(t=>{const r=t.getBoundingClientRect();return r.width>1&&r.height>1;})
      .map(t=>{const r=t.getBoundingClientRect();return {s:(t.textContent||'').slice(0,20),l:r.left,t:r.top,r:r.right,b:r.bottom};});
    const tp=[];
    for(let a=0;a<txts.length;a++)for(let b=a+1;b<txts.length;b++){
      const A=txts[a],B=txts[b];
      const x=Math.min(A.r,B.r)-Math.max(A.l,B.l), y=Math.min(A.b,B.b)-Math.max(A.t,B.t);
      if(x>1.5&&y>1.5)tp.push(A.s+'/'+B.s+' '+Math.round(x)+'x'+Math.round(y));
    }
    out.push({n:i+1,name:scenes[i].name,hits:pairs,bad:bad,svgText:tp,
      geo:rects.map(r=>r.tag+':'+Math.round(r.t)+'-'+Math.round(r.b)+'/'+Math.round(r.l)+'-'+Math.round(r.r)).join(' ')});
  }
  return {vp:Math.round(ar.width)+'x'+Math.round(ar.height),ctrl:Math.round(ctrlTop),out:out};
})()`;

// ---------- DESKTOP 1280x720 ----------
await setSize(1280, 720);
await load();
const meta = await val(`({scenes:VIDEO.scenes.length,dom:document.querySelectorAll('#scenes .scene').length,narr:NARRATION.length,marks:document.querySelectorAll('.mark').length,labels:document.querySelectorAll('.mlabel').length,title:document.title,ids:[...document.querySelectorAll('[id]')].map(e=>e.id)})`);
log('11 scenes rendered', meta.scenes === 11 && meta.dom === 11, 'scenes=' + meta.scenes + ' dom=' + meta.dom);
log('NARRATION one per scene, all non-empty', meta.narr === meta.scenes, 'narr=' + meta.narr);
log('unique ids, no duplicates', new Set(meta.ids).size === meta.ids.length, 'ids=' + meta.ids.length + ' unique=' + new Set(meta.ids).size);
log('timeline marks + labels', meta.marks === meta.scenes && meta.labels === meta.scenes);
log('title text correct', /^6\.4\.1 Ethical issues/.test(meta.title), meta.title);
log('NARRATION hidden from DOM', !(await val(`document.body.innerText.includes('The syllabus names four examples: child labour, paying employees a fair wage')`)));

const audit = await val(AUDIT);
let clean = true;
for (const s of audit.out) {
  const ok = s.hits.length === 0 && s.bad.length === 0 && s.svgText.length === 0;
  if (!ok) clean = false;
  log('layout scene ' + s.n + ' ' + s.name, ok, 'hits[' + s.hits.join(';') + '] bad[' + s.bad.join(';') + '] svgText[' + s.svgText.join(';') + ']');
}
log('all desktop layouts clean', clean);

// touch targets
const targets = await val(`(()=>{const bad=[];document.querySelectorAll('button:not(.mlabel),input[type=range]').forEach(b=>{const r=b.getBoundingClientRect();if(r.height>0&&r.height<44)bad.push((b.id||b.className)+' h='+Math.round(r.height));});return bad;})()`);
log('desktop touch targets >=44px', targets.length === 0, targets.join(';'));

let bad = badMessages();
log('no console errors (desktop load+audit)', bad.length === 0, bad.slice(0, 4).join(' | '));

// ---------- BEHAVIOUR ----------
await val(`document.querySelectorAll('.mlabel')[7].click()`);
await sleep(200);
await val(`document.querySelectorAll('#scenes .scene')[7].querySelector('.rev').click()`);
await val(`document.querySelectorAll('#scenes .scene')[7].querySelector('.rev').click()`);
await val(`document.querySelectorAll('#scenes .scene')[7].querySelector('.rev').click()`);
await sleep(150);
const step3 = await val(`(()=>{const s=VIDEO.scenes[7]._el;return{a:(s.querySelector('#e641-d3a')||{}).textContent,b:(s.querySelector('#e641-d3b')||{}).textContent,v3:(s.querySelector('#e641-v3')||{}).textContent};})()`);
log('step 3 computed Â£2.50 and Â£130,000', step3.a === 'Â£2.50' && step3.b === 'Â£130,000', JSON.stringify(step3));
await val(`document.querySelectorAll('#scenes .scene')[7].querySelector('.rev').click()`);
await sleep(150);
const step4 = await val(`(()=>{const s=VIDEO.scenes[7]._el;return{a:(s.querySelector('#e641-d4a')||{}).textContent,b:(s.querySelector('#e641-d4b')||{}).textContent,c:(s.querySelector('#e641-d4c')||{}).textContent,v4:(s.querySelector('#e641-v4')||{}).textContent,btn:s.querySelector('.rev').textContent,dis:s.querySelector('.rev').disabled};})()`);
log('step 4 final answer Â£3.25 / Â£24.00 / Â£27.25', step4.a === 'Â£3.25' && step4.b === 'Â£24.00' && step4.c === 'Â£27.25', JSON.stringify(step4));
log('reveal button locks after last step', step4.dis === true && /All steps revealed/.test(step4.btn), step4.btn);

// slider maths at min/mid/max
await val(`document.querySelectorAll('.mlabel')[6].click()`);
await sleep(250);
const sliderCheck = await val(`(async()=>{
  const el=VIDEO.scenes[6]._el;const ins=[...el.querySelectorAll('input[type=range]')];
  const set=(vals)=>{vals.forEach((v,k)=>{ins[k].value=v;ins[k].dispatchEvent(new Event('input',{bubbles:true}));});};
  const read=()=>({extra:el.querySelector('#e641-extra').textContent,pa:el.querySelector('#e641-pafter').textContent,ta:el.querySelector('#e641-tafter').textContent,vd:el.querySelector('#e641-verdict').textContent,rot:el.querySelector('#e641-beam').getAttribute('transform'),outs:el.querySelectorAll('output[data-o]')});
  set(['10','0.5','12']);const mn=read();
  set(['40','2.5','6']);const mid=read();
  set(['100','6','1']);const mx=read();
  return {mn:{extra:mn.extra,pa:mn.pa,ta:mn.ta,vd:mn.vd,rot:mn.rot},mid:{extra:mid.extra,pa:mid.pa,ta:mid.ta,vd:mid.vd,rot:mid.rot},mx:{extra:mx.extra,pa:mx.pa,ta:mx.ta,vd:mx.vd,rot:mx.rot}};
})()`);
log('slider min: 10k x Â£0.50 = Â£5,000, per Â£11.50, total Â£115,000',
  sliderCheck.mn.extra === 'Â£5,000' && sliderCheck.mn.pa === 'Â£11.50' && sliderCheck.mn.ta === 'Â£115,000', JSON.stringify(sliderCheck.mn));
log('slider mid: Â£100,000 / Â£3.50 / Â£140,000',
  sliderCheck.mid.extra === 'Â£100,000' && sliderCheck.mid.pa === 'Â£3.50' && sliderCheck.mid.ta === 'Â£140,000', JSON.stringify(sliderCheck.mid));
log('slider max: Â£600,000 / -Â£5.00 / -Â£500,000 loss verdict',
  sliderCheck.mx.extra === 'Â£600,000' && sliderCheck.mx.pa === '-Â£5.00' && sliderCheck.mx.ta === '-Â£500,000' && /Loss on every garment/.test(sliderCheck.mx.vd), JSON.stringify(sliderCheck.mx));
log('beam rotates with cost ratio', /rotate\(-?[\d.]+ 310 70\)/.test(sliderCheck.mid.rot) && sliderCheck.mn.rot !== sliderCheck.mx.rot, sliderCheck.mn.rot + ' | ' + sliderCheck.mx.rot);

// checkpoints halt playback
for (const idx of [8, 9]) {
  await val(`document.querySelectorAll('.mlabel')[${idx}].click()`);
  await sleep(5600);
  const st = await val(`(()=>{const s=VIDEO.scenes[${idx}];return {shown:s._cpShown,hidden:s._cp.hidden,paused:document.getElementById('app').classList.contains('paused'),opts:s._cp.querySelectorAll('.opt').length};})()`);
  log('checkpoint ' + (idx - 7) + ' halts playback and shows card', st.shown === true && st.hidden === false && st.paused === true && st.opts === 4, JSON.stringify(st));
  await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key: '1', code: 'Digit1', windowsVirtualKeyCode: 49 });
  await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: '1', code: 'Digit1', windowsVirtualKeyCode: 49 });
  await sleep(200);
  const fb = await val(`(()=>{const s=VIDEO.scenes[${idx}];const f=s._cp.querySelector('.fb');return {cls:f.className,txt:f.textContent.slice(0,40),cont:!s._cp.querySelector('.cont').hidden};})()`);
  log('checkpoint ' + (idx - 7) + ' wrong answer feedback (keyboard 1)', /notxt/.test(fb.cls) && fb.cont, JSON.stringify(fb));
  await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
  await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
  await sleep(200);
  const resumed = await val(`(()=>{const s=VIDEO.scenes[${idx}];return {hidden:s._cp.hidden,paused:document.getElementById('app').classList.contains('paused')};})()`);
  log('checkpoint ' + (idx - 7) + ' continue resumes (Enter)', resumed.hidden === true && resumed.paused === false, JSON.stringify(resumed));
}

// recap full run by keyboard + clicks
await val(`document.querySelectorAll('.mlabel')[10].click()`);
await sleep(200);
await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key: '1', code: 'Digit1', windowsVirtualKeyCode: 49 });
await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: '1', code: 'Digit1', windowsVirtualKeyCode: 49 });
await sleep(150);
const q1 = await val(`(()=>{const r=VIDEO.scenes[10]._root;return {head:r.querySelector('.qhead').textContent,cls:r.querySelector('.qfb').className};})()`);
log('recap q1 keyboard answer correct (A)', /Question 1 of 3/.test(q1.head) && /oktxt/.test(q1.cls), JSON.stringify(q1));
await val(`document.querySelector('.qnext').click()`);
await sleep(120);
await val(`VIDEO.scenes[10]._root.querySelectorAll('.qopt')[0].click()`);
await sleep(120);
await val(`document.querySelector('.qnext').click()`);
await sleep(120);
await val(`VIDEO.scenes[10]._root.querySelectorAll('.qopt')[1].click()`);
await sleep(120);
await val(`document.querySelector('.qnext').click()`);
await sleep(200);
const res = await val(`(()=>{const r=document.querySelector('.result');return r?{score:r.querySelector('.rscore').textContent,sug:r.querySelector('.rsug').textContent,btn:!!r.querySelector('#qreplay')}:null;})()`);
log('results panel score 2/3 + suggestion + replay', !!res && /You got 2\/3/.test(res.score) && res.btn, JSON.stringify(res));
log('suggestion asks to rewatch scenes', /rewatch/i.test(res && res.sug || ''), res && res.sug);
await val(`document.querySelector('#qreplay').click()`);
await sleep(200);
const back = await val(`({name:document.getElementById('sceneName').textContent,counter:document.getElementById('counter').textContent})`);
log('replay button returns to scene 1', back.name === 'Title' && /1 \/ 11/.test(back.counter), JSON.stringify(back));

// prev/next + seek
await val(`document.getElementById('next').click();document.getElementById('next').click();`);
await sleep(150);
const afterNext = await val(`document.getElementById('counter').textContent`);
await val(`document.getElementById('prev').click()`);
await sleep(150);
const afterPrev = await val(`document.getElementById('counter').textContent`);
log('prev/next buttons navigate', /3 \/ 11/.test(afterNext) && /2 \/ 11/.test(afterPrev), afterNext + ' then ' + afterPrev);
await val("(()=>{const t=document.getElementById('track').getBoundingClientRect();const x=Math.round(t.width*0.62);const el=document.getElementById('track');el.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:t.left+x,clientY:t.top+t.height/2}));})()");
await sleep(200);
const scrub = await val(`({name:document.getElementById('sceneName').textContent,fill:document.getElementById('fill').style.width})`);
log('timeline scrub works', scrub.name.length > 0 && parseFloat(scrub.fill) > 40, JSON.stringify(scrub));
bad = badMessages();
log('no console errors after desktop interaction', bad.length === 0, bad.slice(0, 5).join(' | '));

// ---------- PORTRAIT 390x844 ----------
await setSize(390, 844);
await load();
const vp = await val(`(()=>{const r=document.getElementById('app').getBoundingClientRect();return Math.round(r.width)+'x'+Math.round(r.height);})()`);
log('portrait canvas fills viewport', vp === '390x844', vp);
const pAudit = await val(AUDIT);
let pClean = true;
for (const s of pAudit.out) {
  const ok = s.hits.length === 0 && s.bad.length === 0 && s.svgText.length === 0;
  if (!ok) { pClean = false; log('portrait layout scene ' + s.n + ' ' + s.name, ok, 'hits[' + s.hits.join(';') + '] bad[' + s.bad.join(';') + '] svgText[' + s.svgText.join(';') + '] geo ' + s.geo); }
}
log('portrait layouts clean (390x844)', pClean);
const pTargets = await val(`(()=>{const bad=[];document.querySelectorAll('button:not(.mlabel),input[type=range]').forEach(b=>{const r=b.getBoundingClientRect();if(r.height>0&&r.height<44)bad.push((b.id||b.className)+' h='+Math.round(r.height));});return bad;})()`);
log('portrait touch targets >=44px', pTargets.length === 0, pTargets.join(';'));
bad = badMessages();
log('no console errors in portrait', bad.length === 0, bad.slice(0, 4).join(' | '));

// ---------- 1920x1080 ----------
await setSize(1920, 1080);
await load();
const wAudit = await val(AUDIT);
let wClean = true;
for (const s of wAudit.out) {
  const ok = s.hits.length === 0 && s.bad.length === 0 && s.svgText.length === 0;
  if (!ok) { wClean = false; log('1920 layout scene ' + s.n + ' ' + s.name, ok, 'hits[' + s.hits.join(';') + '] bad[' + s.bad.join(';') + '] svg[' + s.svgText.join(';') + ']'); }
}
log('1920x1080 layouts clean', wClean);

const passed = results.filter(r => r.ok).length;
console.log('\nSUMMARY: ' + passed + '/' + results.length + ' checks passed');
console.log('FAILED: ' + (results.filter(r => !r.ok).map(r => r.name).join(' | ') || 'none'));
cdp.close();
process.exit(0);
