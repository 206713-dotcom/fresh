# MASTER SPEC — Cambridge IGCSE Business 0264 animated lesson videos

Every video is ONE self-contained `.html` file. No external files, libraries, fonts or images.
All agents: read this file completely before writing. Copy the ENGINE block verbatim. Only change
`<title>`, the `VIDEO` config, the `NARRATION` array and the SVG artwork inside scenes.

## File naming / location
`C:\Users\jayde\Documents\GitHub\fresh\videos\<number>-<slug>.html`
Example: `videos\1.2.1-types-of-economic-sector.html`

## CONTENT RULES (unchanged from main brief)
- One syllabus point per file, in official 0264 (2027-2029) order.
- Title scene: point number + name + one-line "what you'll learn".
- 8-15 teaching scenes in sequence with timeline. Text animates in a few words at a time with
  `data-delay` in ms. Never a wall of text.
- At least 3 scenes where the SVG diagram carries the explanation (labelled axes/titles/captions
  for graphs; labelled boxes/arrows for flow diagrams).
- At least one fully worked numerical example with real syllabus-appropriate numbers, revealed
  step by step behind "Tap to reveal" prompts. Final answer only after last step.
- At least TWO pause-and-predict checkpoints per video. Playback must stop until answered.
- Any numeric relationship must have a working slider; all displayed numbers computed by code.
- Recap: 3 tappable multiple-choice questions with correct/wrong feedback, running score and a
  final results panel with a suggestion.
- Hidden `const NARRATION = [...]` with exactly one spoken-string entry per scene. British
  spelling, conversational, short sentences, no filler, no "in this video", no "as mentioned".
- Formulas must match the 0264 formulas list exactly. No invented theories. No em dashes.
- Title scene and recap scene each count as a scene in NARRATION.

## DESIGN SYSTEM (identical in every file)
- Background `#0A0F1E`, panels `#151D33` / `#1C2742`, ink `#EAF1FF`, muted `#A9B8D6`.
- Exactly 4 accent colours: `--pos:#7BD88F` (correct), `--neg:#FF7A90` (wrong),
  `--hi:#FFC63D` (highlight), `--neutral:#6CB4FF` (supporting). Use these consistently.
- Typeface: `"Segoe UI", Arial, Helvetica, sans-serif`.
- Type scale via container units: title 5.8cqw, scene title 3.4cqw, body 2.05cqw,
  diagram label 1.7cqw, small 1.45cqw, question 2.0cqw. Portrait phone overrides in px below.
- 16:9 on desktop; on portrait phones the canvas fills the viewport with a vertical stacked layout.
- All fades/slides use ease-out / ease-in-out. No linear motion except dash marching on arrows.
- Every button and range input >= 44px touch target. No hover-dependent interactions.
- Crucial text stays >= 24px from screen edges.

## ENGINE (copy verbatim between the markers)
This is the HTML skeleton + CSS + JS engine. Scenes are declared in `VIDEO.scenes`.

```html
<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>__TITLE__</title>
<style>
:root{--bg:#0A0F1E;--panel:#151D33;--panel2:#1C2742;--ink:#EAF1FF;--muted:#A9B8D6;--pos:#7BD88F;--neg:#FF7A90;--hi:#FFC63D;--neutral:#6CB4FF}
*{box-sizing:border-box}
html,body{margin:0;height:100%;background:#050812;overflow:hidden;font-family:"Segoe UI",Arial,Helvetica,sans-serif;color:var(--ink)}
body{display:grid;place-items:center}
[hidden]{display:none!important}
#app{position:relative;width:min(100vw,177.7778vh);aspect-ratio:16/9;background:radial-gradient(circle at 78% 18%,#182445 0%,var(--bg) 55%);container-type:inline-size;overflow:hidden;box-shadow:0 0 60px rgba(0,0,0,.6)}
#scenes{position:absolute;inset:0}
.scene{position:absolute;inset:0;opacity:0;visibility:hidden;transition:opacity .5s ease; padding:3cqw 4cqw 10.5cqw;font-size:2.05cqw}
.scene.active{opacity:1;visibility:visible}
.chip{display:inline-block;font-size:1.2cqw;letter-spacing:.1em;text-transform:uppercase;color:var(--hi);border:1px solid rgba(255,198,61,.45);border-radius:2cqw;padding:.4cqw 1.2cqw;background:rgba(255,198,61,.07)}
.bigtitle{font-size:5.8cqw;line-height:1.02;margin-top:1.6cqw;font-weight:800;letter-spacing:-.02em}
.bigtitle .num{color:var(--hi);display:block;font-size:4.8cqw;margin-bottom:.5cqw}
.subtitle{font-size:2.3cqw;color:var(--muted);margin-top:1.8cqw;max-width:74%;line-height:1.35}
.scene-title{font-size:3.4cqw;line-height:1.1;margin-top:1.1cqw;font-weight:750}
.body{position:absolute;top:15.5%;left:4%;right:4%;bottom:12.5%;display:flex;gap:3%;align-items:stretch}
.textcol{flex:0 0 43%;display:flex;flex-direction:column;justify-content:center;gap:1.35cqw;min-width:0}
.diag{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.2cqw}
svg.diagram{width:100%;max-height:82%;overflow:visible}
.line{font-size:2.05cqw;line-height:1.32;color:var(--ink)}
.line.key{color:var(--hi);font-weight:700}
.small{font-size:1.5cqw;color:var(--muted);line-height:1.35}
.anim{opacity:0;transform:translateY(1cqw);transition:opacity .45s ease-out,transform .45s ease-out}
.anim.shown{opacity:1;transform:translateY(0)}
.sv{opacity:0;transition:opacity .55s ease-out}
.sv.shown{opacity:1}
.st{fill:var(--ink);font-family:inherit;font-weight:700}
.sm{fill:var(--muted);font-family:inherit}
.dk{fill:#0A0F1E;font-family:inherit;font-weight:700}
.flowline{stroke:var(--hi);stroke-width:4;fill:none;marker-end:url(#ah)}
.flow{stroke-dasharray:11 9;animation:march 1.2s ease-in-out infinite}
@keyframes march{to{stroke-dashoffset:-40}}
#app.paused .flow{animation-play-state:paused}
.btn{background:var(--panel2);color:var(--ink);border:1px solid rgba(255,255,255,.18);border-radius:.8cqw;font:inherit;min-height:44px;cursor:pointer;padding:.6cqw 1.2cqw;font-size:1.6cqw;transition:background .25s ease,border-color .25s ease,transform .25s ease}
.btn:hover{border-color:var(--hi)}
.btn:active{transform:scale(.97)}
.expanel{position:absolute;right:4%;bottom:13%;width:40%;background:rgba(21,29,51,.96);border:1px solid rgba(255,198,61,.35);border-radius:1.1cqw;padding:1.4cqw;display:flex;flex-direction:column;gap:.9cqw;z-index:5}
.exq{font-size:1.65cqw;color:var(--hi);font-weight:700}
.expanel .rev{align-self:flex-start;background:var(--hi);color:#0A0F1E;border-color:var(--hi);font-weight:700}
.steps{display:flex;flex-direction:column;gap:.6cqw;font-size:1.55cqw;line-height:1.3}
.step{border-left:3px solid var(--neutral);padding-left:.8cqw;animation:fadeIn .45s ease-out}
@keyframes fadeIn{from{opacity:0;transform:translateY(.8cqw)}to{opacity:1;transform:none}}
.sliderbox{width:100%;display:flex;flex-direction:column;gap:.7cqw;background:rgba(21,29,51,.9);border:1px solid rgba(108,180,255,.35);border-radius:1cqw;padding:1cqw 1.2cqw}
.slrow{display:grid;grid-template-columns:1fr 2fr auto;align-items:center;gap:1cqw;font-size:1.5cqw}
input[type=range]{width:100%;height:44px;accent-color:var(--hi);touch-action:pan-y}
output{font-weight:800;color:var(--hi);min-width:4cqw;text-align:right}
.cp{position:absolute;inset:0;background:rgba(5,8,18,.9);display:grid;place-items:center;z-index:20;padding:4%}
.cpcard{background:var(--panel);border:2px solid var(--hi);border-radius:1.4cqw;padding:2.4cqw;width:min(72%,780px);display:flex;flex-direction:column;gap:1.4cqw;box-shadow:0 12px 40px rgba(0,0,0,.5)}
.cpq{font-size:2.4cqw;font-weight:750;line-height:1.25}
.opts{display:flex;flex-direction:column;gap:.8cqw}
.opt{background:var(--panel2);color:var(--ink);border:2px solid rgba(255,255,255,.18);border-radius:.8cqw;min-height:44px;padding:.9cqw 1.2cqw;font:inherit;font-size:1.8cqw;text-align:left;cursor:pointer;transition:background .3s ease,border-color .3s ease}
.opt.ok{border-color:var(--pos);background:rgba(123,216,143,.2)}
.opt.no{border-color:var(--neg);background:rgba(255,122,144,.18)}
.opt.dim{opacity:.45}
.fb,.qfb{font-size:1.7cqw;line-height:1.35;padding:.9cqw 1.1cqw;border-radius:.7cqw;background:rgba(255,255,255,.06)}
.oktxt{color:var(--pos);border-left:4px solid var(--pos)}
.notxt{color:var(--neg);border-left:4px solid var(--neg)}
.cont{align-self:flex-end;background:var(--hi);color:#0A0F1E;border-color:var(--hi);font-weight:800}
.quizroot{margin-top:2cqw;display:flex;flex-direction:column;gap:1.3cqw;font-size:1.8cqw;max-width:68%}
.qhead{color:var(--hi);font-size:1.5cqw;font-weight:700;letter-spacing:.05em}
.qtext{font-size:2.15cqw;font-weight:750;line-height:1.3}
.qopts{display:flex;flex-direction:column;gap:.7cqw}
.qopt{text-align:left}
.qnext{align-self:flex-start;background:var(--hi);color:#0A0F1E;border-color:var(--hi);font-weight:800}
.result{background:var(--panel);border:2px solid var(--pos);border-radius:1.2cqw;padding:2cqw}
.rscore{font-size:3cqw;color:var(--hi);font-weight:800}
.rsug{font-size:1.8cqw;color:var(--muted);margin:.8cqw 0 1.4cqw}
.hint{font-size:1.5cqw;color:var(--muted);margin-top:1cqw}
#controls{position:absolute;left:0;right:0;bottom:0;height:8.5%;min-height:56px;background:rgba(7,11,24,.97);border-top:1px solid rgba(255,255,255,.12);display:flex;align-items:center;gap:1.1cqw;padding:0 2.2cqw;z-index:30}
#controls .btn{min-width:44px;min-height:44px;width:4.4cqw;height:4.4cqw;display:grid;place-items:center;padding:0;font-size:1.7cqw}
#play{background:var(--hi);color:#0A0F1E;border-color:var(--hi);font-weight:800}
#track{position:relative;flex:1;height:1cqw;min-height:8px;background:#27314c;border-radius:1cqw;cursor:pointer}
#fill{height:100%;width:0;background:var(--hi);border-radius:1cqw;transition:width .12s linear}
#marks{position:absolute;inset:0;pointer-events:none}
.mark{position:absolute;top:-.45cqw;width:2px;height:1.9cqw;background:rgba(255,255,255,.55)}
#labels{position:absolute;left:0;right:0;bottom:calc(100% + .5cqw);height:2.2cqw;pointer-events:none}
.mlabel{position:absolute;transform:translateX(-50%);background:none;border:0;color:var(--muted);font:inherit;font-size:1.05cqw;white-space:nowrap;pointer-events:auto;cursor:pointer;padding:0 .3cqw;min-height:0}
.mlabel:hover{color:var(--hi)}
#sceneName{font-size:1.3cqw;color:var(--hi);white-space:nowrap;max-width:16cqw;overflow:hidden;text-overflow:ellipsis}
#counter{font-size:1.25cqw;color:var(--muted);white-space:nowrap;min-width:10cqw;text-align:right}
@media (max-width:700px) and (orientation:portrait){
 #app{width:100vw;height:100dvh;aspect-ratio:auto}
 .scene{padding:14px 16px 78px;font-size:16px}
 .chip{font-size:11px;padding:6px 10px}
 .bigtitle{font-size:38px}
 .subtitle{font-size:17px;max-width:100%}
 .scene-title{font-size:25px;margin-top:12px}
 .body{top:88px;left:16px;right:16px;bottom:86px;flex-direction:column;gap:12px}
 .textcol{flex:0 0 auto;gap:8px}
 .diag{flex:1;min-height:150px;gap:8px}
 svg.diagram{max-height:100%}
 .line{font-size:16px}
 .small{font-size:14px}
 .btn{font-size:14px;border-radius:10px}
 .expanel{position:relative;right:auto;bottom:auto;width:100%;max-height:44%;font-size:14px;padding:10px}
 .exq{font-size:14px}.steps{font-size:14px}
 .sliderbox{font-size:13px;padding:8px}
 .slrow{grid-template-columns:1fr 1.6fr auto;gap:6px;font-size:13px}
 .cpcard{width:100%;padding:18px;gap:12px}
 .cpq{font-size:19px}
 .opt{font-size:15px;padding:12px}
 .fb,.qfb{font-size:14px}
 .quizroot{max-width:100%;font-size:15px;gap:10px;margin-top:16px}
 .qtext{font-size:18px}
 .rscore{font-size:28px}.rsug{font-size:15px}
 .hint{font-size:14px}
 #controls{height:74px;padding:0 8px;gap:6px}
 #controls .btn{width:44px;height:44px;min-width:44px;font-size:15px}
 #track{height:10px}
 #labels{display:none}
 #sceneName{font-size:11px;max-width:80px}
 #counter{font-size:11px;min-width:54px}
}
</style>
</head>
<body>
<div id="app" class="paused">
 <div id="scenes"></div>
 <div id="controls">
  <button class="btn" id="prev" type="button" aria-label="Previous scene">◀◀</button>
  <button class="btn" id="play" type="button" aria-label="Play or pause">▶</button>
  <button class="btn" id="next" type="button" aria-label="Next scene">▶▶</button>
  <div id="track" aria-label="Timeline"><div id="labels"></div><div id="fill"></div><div id="marks"></div></div>
  <span id="sceneName"></span><span id="counter"></span>
 </div>
</div>
<script>
const VIDEO = { /* FILL: id, scenes array */ };
const NARRATION = [ /* FILL: one string per scene */ ];

(function(){
  const app=document.getElementById('app'), root=document.getElementById('scenes');
  const fill=document.getElementById('fill'), nameEl=document.getElementById('sceneName');
  const counter=document.getElementById('counter'), playBtn=document.getElementById('play');
  const track=document.getElementById('track'), marks=document.getElementById('marks');
  const labelsEl=document.getElementById('labels'), scenes=VIDEO.scenes;
  const durs=scenes.map(s=>s.dur||12000), start=[]; let total=0, cur=0, t=0, playing=false, last=performance.now();
  durs.forEach(d=>{start.push(total); total+=d;});

  function sliderHTML(s,i){
    return '<div class="sliderbox">'+s.slider.controls.map(c=>
      '<div class="slrow"><label for="sl'+i+'_'+c.id+'">'+c.label+'</label>'+
      '<input id="sl'+i+'_'+c.id+'" data-cid="'+c.id+'" type="range" min="'+c.min+'" max="'+c.max+'" step="'+(c.step||1)+'" value="'+c.value+'">'+
      '<output data-o="'+c.id+'">'+c.value+'</output></div>').join('')+'</div>';
  }
  scenes.forEach((s,i)=>{
    const el=document.createElement('section'); el.className='scene';
    if(s.kind==='title') el.innerHTML=s.html;
    else if(s.kind==='recap'){
      el.innerHTML='<div class="chip">'+VIDEO.id+' · Recap</div><h2 class="scene-title">Quick recap</h2>'+
        '<div class="hint">Tap an answer, or press 1-4. Your score updates as you go.</div><div class="quizroot"></div>';
    } else {
      el.innerHTML='<div class="chip">'+VIDEO.id+' · '+s.name+'</div><h2 class="scene-title">'+(s.title||s.name)+'</h2>'+
        '<div class="body"><div class="textcol">'+ (s.lines||[]).map(l=>
          '<div class="line'+(l[2]?' key':'')+' anim" data-delay="'+l[0]+'">'+l[1]+'</div>').join('')+'</div>'+
        '<div class="diag">'+(s.svg||'')+(s.slider?sliderHTML(s,i):'')+'</div></div>';
    }
    if(s.example){
      const p=document.createElement('div'); p.className='expanel';
      p.innerHTML='<div class="exq">'+(s.example.q||'What happens next?')+'</div>'+
        '<button class="btn rev" type="button">Tap to reveal step 1</button><div class="steps"></div>';
      p.querySelector('.rev').addEventListener('click',()=>revealStep(s,p));
      s._p=p; el.appendChild(p);
    }
    if(s.checkpoint){
      const c=s.checkpoint, ov=document.createElement('div'); ov.className='cp'; ov.hidden=true;
      ov.innerHTML='<div class="cpcard"><div class="chip">Pause and predict</div>'+
        '<div class="cpq">'+c.q+'</div><div class="opts">'+ c.opts.map((o,k)=>
          '<button class="opt" type="button" data-k="'+k+'">'+(k+1)+'. '+o+'</button>').join('')+'</div>'+
        '<div class="fb" hidden></div><button class="btn cont" type="button" hidden>Continue ▶</button></div>';
      ov.querySelectorAll('.opt').forEach(b=>b.addEventListener('click',()=>answerCp(s,+b.dataset.k)));
      ov.querySelector('.cont').addEventListener('click',()=>continueCp(s));
      s._cp=ov; el.appendChild(ov);
    }
    root.appendChild(el); s._el=el;
    if(s.kind==='recap') buildQuiz(s,el);
  });
  start.forEach((v,i)=>{
    const mk=document.createElement('div'); mk.className='mark'; mk.style.left=(v/total*100)+'%'; marks.appendChild(mk);
    const lb=document.createElement('button'); lb.className='mlabel'; lb.type='button';
    lb.style.left=(v/total*100)+'%'; lb.textContent=scenes[i].name; lb.title=scenes[i].name;
    lb.addEventListener('click',()=>go(i)); labelsEl.appendChild(lb);
  });
  scenes.forEach(s=>{
    if(!s.slider) return;
    s._el.querySelectorAll('input[type=range]').forEach(inp=>inp.addEventListener('input',()=>drawSliders(s)));
  });
  function drawSliders(s){
    const v={}; s._el.querySelectorAll('input[type=range]').forEach(inp=>v[inp.dataset.cid]=+inp.value);
    s._el.querySelectorAll('output[data-o]').forEach(o=>o.textContent=v[o.dataset.o]);
    s.slider.draw(v,s._el);
  }
  function revealStep(s,p){
    const st=s.example.steps, n=s._step||0; if(n>=st.length) return;
    const step=st[n], d=document.createElement('div'); d.className='step'; d.innerHTML=step.html;
    p.querySelector('.steps').appendChild(d);
    if(step.draw) step.draw(s._el);
    s._step=n+1;
    const btn=p.querySelector('.rev');
    btn.textContent = s._step<st.length ? (st[s._step].q||'Tap to reveal next step') : 'All steps revealed';
    if(s._step>=st.length) btn.disabled=true;
  }
  function answerCp(s,k){
    if(s._cpAns) return; s._cpAns=true;
    const c=s.checkpoint, ok=k===c.correct;
    s._cp.querySelectorAll('.opt').forEach((b,j)=>b.classList.add(j===c.correct?'ok':(j===k?'no':'dim')));
    const fb=s._cp.querySelector('.fb'); fb.hidden=false; fb.className='fb '+(ok?'oktxt':'notxt');
    fb.textContent=ok?c.right:c.wrong;
    s._cp.querySelector('.cont').hidden=false;
  }
  function continueCp(s){ s._cp.hidden=true; s._cpDone=true; playing=true; app.classList.remove('paused'); playBtn.textContent='▶'; }
  function buildQuiz(s,el){
    s._qi=0; s._score=0; s._ans=false; s._root=el.querySelector('.quizroot'); renderQuiz(s);
  }
  function renderQuiz(s){
    const q=s.quiz[s._qi], r=s._root;
    if(!q){
      r.innerHTML='<div class="result"><div class="rscore">You got '+s._score+'/'+s.quiz.length+'</div>'+
        '<div class="rsug">'+(s.suggestion||'')+'</div><button class="btn" id="qreplay" type="button">Watch again from the start</button></div>';
      r.querySelector('#qreplay').addEventListener('click',()=>go(0)); return;
    }
    r.innerHTML='<div class="qhead">Question '+(s._qi+1)+' of '+s.quiz.length+' · Score '+s._score+'</div>'+
      '<div class="qtext">'+q.q+'</div><div class="qopts">'+ q.opts.map((o,k)=>
        '<button class="btn qopt" type="button" data-k="'+k+'">'+String.fromCharCode(65+k)+'. '+o+'</button>').join('')+'</div>'+
      '<div class="qfb" hidden></div><button class="btn qnext" type="button" hidden>Next question ▶</button>';
    r.querySelectorAll('.qopt').forEach(b=>b.addEventListener('click',()=>answerQuiz(s,+b.dataset.k)));
    r.querySelector('.qnext').addEventListener('click',()=>{s._qi++;s._ans=false;renderQuiz(s);});
    s._ans=false;
  }
  function answerQuiz(s,k){
    if(s._ans) return; s._ans=true;
    const q=s.quiz[s._qi], ok=k===q.correct; if(ok) s._score++;
    s._root.querySelectorAll('.qopt').forEach((b,j)=>b.classList.add(j===q.correct?'ok':(j===k?'no':'dim')));
    const fb=s._root.querySelector('.qfb'); fb.hidden=false; fb.className='qfb '+(ok?'oktxt':'notxt');
    fb.textContent=ok?q.right:q.wrong;
    s._root.querySelector('.qnext').hidden=false;
  }
  function resetScene(s){
    s._el.querySelectorAll('.shown').forEach(el=>el.classList.remove('shown'));
    if(s.example){ s._step=0; const p=s._p; p.querySelector('.steps').innerHTML='';
      const btn=p.querySelector('.rev'); btn.disabled=false; btn.textContent=(s.example.steps[0]&&s.example.steps[0].q)||'Tap to reveal step 1'; }
    if(s.checkpoint){ s._cp.hidden=true; s._cpShown=false; s._cpDone=false; s._cpAns=false;
      s._cp.querySelectorAll('.opt').forEach(b=>b.classList.remove('ok','no','dim'));
      const fb=s._cp.querySelector('.fb'); fb.hidden=true; fb.textContent='';
      s._cp.querySelector('.cont').hidden=true; }
  }
  function activate(i){
    scenes.forEach(s=>s._el.classList.remove('active')); scenes[i]._el.classList.add('active');
    resetScene(scenes[i]);
    if(scenes[i].slider) drawSliders(scenes[i]);
  }
  function go(i){
    cur=Math.max(0,Math.min(scenes.length-1,i)); t=0; playing=true;
    app.classList.remove('paused'); playBtn.textContent='▶'; activate(cur);
  }
  function toggle(){
    const s=scenes[cur];
    if(s.checkpoint && s._cpShown && !s._cpDone) return;
    if(!playing && t>=durs[cur] && cur===scenes.length-1){ go(0); return; }
    playing=!playing; app.classList.toggle('paused',!playing); playBtn.textContent=playing?'▶':'❚❚';
  }
  function seek(frac){
    const target=Math.max(0,Math.min(total-1,frac*total)); let i=scenes.length-1;
    for(let k=0;k<start.length;k++){ if(target>=start[k] && target<start[k]+durs[k]){i=k;break;} }
    cur=i; t=target-start[i]; activate(cur);
  }
  document.getElementById('prev').addEventListener('click',()=>go(cur-1));
  document.getElementById('next').addEventListener('click',()=>go(cur+1));
  playBtn.addEventListener('click',toggle);
  track.addEventListener('click',e=>{const r=track.getBoundingClientRect();seek((e.clientX-r.left)/r.width);});
  document.addEventListener('keydown',e=>{
    const s=scenes[cur];
    if(e.code==='Space'){e.preventDefault();toggle();}
    else if(e.code==='ArrowRight'){e.preventDefault();go(cur+1);}
    else if(e.code==='ArrowLeft'){e.preventDefault();go(cur-1);}
    else if(/^[1-4]$/.test(e.key)){
      const k=+e.key-1;
      if(s.checkpoint && s._cpShown && !s._cpAns) answerCp(s,k);
      else if(s.kind==='recap' && s._ans===false && s.quiz[s._qi]) answerQuiz(s,k);
    } else if(e.code==='Enter'){
      if(s.checkpoint && s._cpAns && !s._cpDone) continueCp(s);
      else if(s.example && (s._step||0)<s.example.steps.length) revealStep(s,s._p);
      else if(s.kind==='recap' && s._ans){s._qi++;s._ans=false;renderQuiz(s);}
    }
  });
  function loop(now){
    const dt=Math.min(now-last,120); last=now; const s=scenes[cur];
    if(playing){
      if(!(s.checkpoint && s._cpShown && !s._cpDone)) t+=dt;
      if(s.checkpoint && !s._cpDone && t>=s.checkpoint.at){
        s._cpShown=true; s._cp.hidden=false; playing=false; app.classList.add('paused'); playBtn.textContent='▶';
      }
      if(t>=durs[cur]){
        if(cur===scenes.length-1){t=durs[cur];playing=false;app.classList.add('paused');playBtn.textContent='▶';}
        else {t=0;cur+=1;activate(cur);}
      }
    }
    s._el.querySelectorAll('[data-delay]').forEach(el=>{
      if(!el.classList.contains('shown') && t>=+el.dataset.delay) el.classList.add('shown');
    });
    fill.style.width=((start[cur]+t)/total*100).toFixed(2)+'%';
    nameEl.textContent=s.name; counter.textContent='Scene '+(cur+1)+' / '+scenes.length;
    requestAnimationFrame(loop);
  }
  activate(0); requestAnimationFrame(loop);
})();
</script>
</body>
</html>
```

## VIDEO config schema
```js
const VIDEO = {
  id:'1.1.1',
  scenes:[
    {kind:'title', name:'Title', dur:9000, html:`<div class="chip">Cambridge IGCSE Business 0264 · 1.1.1</div>
      <div class="bigtitle"><span class="num">1.1.1</span>The nature of business activity</div>
      <div class="subtitle">What you'll learn: ...</div>
      <div class="diag" style="position:absolute;right:4%;top:18%;width:42%;height:68%">...SVG...</div>`},
    {kind:'teach', name:'Short name', title:'Scene heading', dur:12000,
      lines:[[0,'First line'],[1400,'Second line'],[2600,'Key line',1]],
      svg:`<svg class="diagram" viewBox="0 0 620 500">...</svg>`},
    {kind:'teach', name:'Checkpoint A', ..., checkpoint:{at:5000,q:'...',opts:['...','...','...','...'],correct:0,right:'...',wrong:'...'}},
    {kind:'example', name:'Worked example', ..., example:{q:'What happens next?',steps:[
      {q:'Calculate total inputs',html:'...'},
      {q:'Tap to reveal the answer',html:'...',draw:(el)=>{}}
    ]}},
    {kind:'teach', name:'Interactive', ..., slider:{controls:[{id:'price',label:'Selling price ($)',min:50,max:120,step:5,value:80}],
      draw:(v,el)=>{el.querySelector('#v-av').textContent='$'+(v.price-50);}}},
    {kind:'recap', name:'Recap', dur:30000, quiz:[{q:'...',opts:['a','b','c','d'],correct:1,right:'...',wrong:'...'}, ...],
      suggestion:'Rewatch the scene about ...'}
  ]
};
```
- `lines` entries: `[delay_ms, html, optionalKeyFlag]`.
- Add `class="sv" data-delay="..."` to SVG groups for timed diagram animation.
- Graph scenes MUST include title, labelled x and y axes, and a caption text inside the SVG.
- Slider SVG must use id-bearing placeholders (e.g. `<text id="v-av">...</text>`) filled by `draw`.
- Example step `draw(el)` optionally updates SVG ids when that step is revealed.

## VERIFICATION (do silently, never report)
1. Every fact and formula on-syllabus; British spelling; no invented content.
2. Redo all arithmetic. For each slider, test min / mid / max by hand and confirm every displayed
   value matches the formula.
3. Diagrams: labels present, axes labelled, no overlapping text.
4. Trace click, touch and keyboard handlers for every interactive element.
5. Check layout mentally at 1280x720, 1920x1080 and 390x844.
6. `NARRATION.length === scenes.length`, all strings non-empty.
7. Validate the file with a JS syntax check if possible.
