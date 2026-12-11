// Score Room's sound and notation kit, shared by the hub, the ear gym, the theory desk and the guides.
// Notes are recorded samples (University of Iowa and TimGM6mb, see audio/credits.txt) from the fresh-media repo,
// pitched to the nearest sample. If a sample cannot load, a soft synthesised tone plays instead, so every button sounds.
const SR=(()=>{
 const MEDIA='https://junyi-chai.github.io/fresh-media/subjects/music/audio/';
 const anchors={piano:[36,48,60,72,84],harpsichord:[48,60,72],violin:[48,60,72],viola:[48,60,72],cello:[48,60,72],flute:[48,60,72],clarinet:[48,60,72],trumpet:[48,60,72],guitar:[48,60,72],sitar:[48,60,72]};
 const range={piano:[21,108],harpsichord:[41,89],violin:[55,100],viola:[48,88],cello:[36,76],flute:[60,96],clarinet:[50,91],trumpet:[54,84],guitar:[40,84],sitar:[48,84]};
 const names={piano:'Piano',harpsichord:'Harpsichord',violin:'Violin',viola:'Viola',cello:'Cello',flute:'Flute',clarinet:'Clarinet',trumpet:'Trumpet',guitar:'Guitar',sitar:'Sitar'};
 const buffers=new Map(),ready=new Map();
 let an=null,ctx=null,master=null,live=[],token=0,timers=[];
 function context(){
  if(!ctx){
   const A=window.AudioContext||window.webkitAudioContext;
   if(!A)return null;
   ctx=new A({latencyHint:'interactive'});
   master=ctx.createGain();master.gain.value=.9;
   const comp=ctx.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=4;
   master.connect(comp).connect(ctx.destination);
  }
  if(ctx.state==='suspended')ctx.resume().catch(()=>{});
  return ctx;
 }
 function anchor(inst,midi){
  const list=anchors[inst]||anchors.piano;
  return list.reduce((a,b)=>Math.abs(b-midi)<Math.abs(a-midi)?b:a);
 }
 function sampleId(inst,midi){return inst==='clave'||inst==='woodblock'?inst:inst+'-'+anchor(inst,midi);}
 // Some recordings (the piano, woodblock and clave) start with up to half a second of near-silence before the
 // attack. Find where the sound really starts, so a key sounds the moment it is pressed.
 const onsets=new WeakMap();
 function onset(buf){
  const d=buf.getChannelData(0),n=d.length;let peak=0;
  for(let i=0;i<n;i++){const a=Math.abs(d[i]);if(a>peak)peak=a;}
  const lim=peak*.08;let i=0;while(i<n&&Math.abs(d[i])<lim)i++;
  return Math.max(0,i/buf.sampleRate-.004);
 }
 // seconds of silence to skip at the start of a decoded buffer (cached)
 const skipOf=buf=>{if(!onsets.has(buf))onsets.set(buf,onset(buf));return onsets.get(buf);};
 function load(id){
  if(!buffers.has(id)){
   const c=context();
   const p=fetch(MEDIA+'sample-'+id+'.mp3').then(r=>{if(!r.ok)throw Error('missing');return r.arrayBuffer();})
    
    .then(b=>new Promise((ok,no)=>c.decodeAudioData(b,ok,no))).then(buf=>{onsets.set(buf,onset(buf));ready.set(id,buf);return buf;}).catch(e=>{buffers.delete(id);throw e;});
   buffers.set(id,p);
  }
  return buffers.get(id);
 }
 // Get every sample a list of events needs. Failed ones fall back to the synth.
 async function prepare(events){
  const ids=[...new Set(events.flatMap(e=>(Array.isArray(e.midi)?e.midi:[e.midi]).map(m=>sampleId(e.inst||'piano',m))))];
  const got=await Promise.all(ids.map(id=>load(id).then(b=>[id,b]).catch(()=>[id,null])));
  return new Map(got);
 }
 function voice(c,buf,inst,midi,at,dur,vol,cents=0){
  const g=c.createGain();
  const perc=inst==='clave'||inst==='woodblock';
  let src,skip=0;
  if(buf){
   src=c.createBufferSource();src.buffer=buf;
   const rate=perc?2**(cents/1200):2**((midi-anchor(inst,midi)+cents/100)/12);
   src.playbackRate.value=rate;
   skip=onsets.get(buf)||0;
   dur=Math.min(dur,(buf.duration-skip)/rate);
  }else{
   src=c.createOscillator();src.type=perc?'square':'triangle';
   src.frequency.value=perc?(midi>70?1800:1100):440*2**((midi-69+cents/100)/12);
   if(perc)dur=.05;
  }
  const attack=perc?.003:Math.min(.02,dur*.1),release=perc?.03:Math.min(.18,dur*.35);
  g.gain.setValueAtTime(0,at);
  g.gain.linearRampToValueAtTime(vol,at+attack);
  g.gain.setValueAtTime(vol,at+Math.max(attack,dur-release));
  g.gain.linearRampToValueAtTime(0,at+dur);
  src.connect(g).connect(master);
  if(buf)src.start(at,skip);else src.start(at);src.stop(at+dur+.02);
  live.push(src);
  src.onended=()=>{live=live.filter(s=>s!==src);try{src.disconnect();g.disconnect();}catch{}};
 }
 // events: {t (seconds from start), midi (number or array), dur, inst, vol, cents, on (callback when it sounds)}
 async function play(events,{onEnd,keep}={}){
  const c=context();
  if(!c)return false;
  if(!keep)stop();
  const mine=token;
  const bufs=await prepare(events);
  if(mine!==token)return false;
  const start=c.currentTime+.06;
  let end=0;
  for(const e of events){
   const inst=e.inst||'piano',list=Array.isArray(e.midi)?e.midi:[e.midi];
   const vol=(e.vol??.55)/Math.sqrt(list.length);
   list.forEach(m=>voice(c,bufs.get(sampleId(inst,m)),inst,m,start+e.t,e.dur??.5,vol,e.cents||0));
   end=Math.max(end,e.t+(e.dur??.5));
   if(e.on)timers.push(setTimeout(()=>{if(mine===token)e.on(e);},(e.t+.06)*1000));
  }
  if(onEnd)timers.push(setTimeout(()=>{if(mine===token)onEnd();},(end+.1)*1000));
  return true;
 }
 function stop(){
  token++;
  timers.forEach(clearTimeout);timers=[];
  live.forEach(s=>{try{s.stop();}catch{}});live=[];
 }
 // A single note sounds at once: decoded samples are kept, so nothing is awaited.
 // A sample still loading plays the moment it arrives; one that fails plays as a soft synth tone.
 function note(midi,inst='piano',dur=1.2,vol=.6){
  const c=context();if(!c)return;
  const id=sampleId(inst,midi),buf=ready.get(id);
  if(buf){voice(c,buf,inst,midi,c.currentTime+.003,dur,vol);return;}
  const asked=performance.now();
  load(id).then(b=>{if(performance.now()-asked<400)voice(c,b,inst,midi,c.currentTime+.003,dur,vol);})
   .catch(()=>voice(c,null,inst,midi,c.currentTime+.003,dur,vol*.6));
 }
 // Fetch and decode the samples an instrument needs before anyone presses a key.
 function warm(inst='piano'){if(!context())return;(anchors[inst]||[]).forEach(m=>load(sampleId(inst,m)).catch(()=>{}));}
 // Wake the audio on the first touch anywhere, so the first note is not late either.
 ['pointerdown','keydown'].forEach(t=>addEventListener(t,()=>{if(ctx&&ctx.state==='suspended')ctx.resume().catch(()=>{});},{capture:true,passive:true}));
 // For loops and sequencers: schedule one sound at an exact audio time (seconds, from now()).
 function hit(midi,inst,when,dur=.4,vol=.55,cents=0){const c=context();if(!c)return;const id=sampleId(inst,midi);voice(c,ready.get(id)||null,inst,midi,Math.max(when,c.currentTime),dur,vol,cents);if(!ready.has(id))load(id).catch(()=>{});}
 const now=()=>ctx?ctx.currentTime:0;
 // The shared output, for sounds a page builds itself (drums, oscillators): they then share the limiter and the analyser.
 const out=()=>(context(),master);
 // Track sources a page starts itself, so stop() silences them too.
 const track=src=>{live.push(src);src.addEventListener('ended',()=>{live=live.filter(s=>s!==src);});};
 function analyser(){const c=context();if(!c)return null;if(!an){an=c.createAnalyser();an.fftSize=2048;master.connect(an);}return an;}

 // ---------- pitch names and the staff
 const SHARP=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];
 const FLAT=['C','D♭','D','E♭','E','F','G♭','G','A♭','A','B♭','B'];
 const LET='CDEFGAB',PCS=[0,2,4,5,7,9,11];
 function spell(midi,flats=false){
  const pc=((midi%12)+12)%12,oct=Math.floor(midi/12)-1;
  const name=(flats?FLAT:SHARP)[pc];
  let li=LET.indexOf(name[0]);
  return {name,letter:name[0],acc:name.slice(1),oct,step:oct*7+li,label:name+oct};
 }
 // spell the note `semis` above `root` using the letter `letters` steps higher (a 3rd is 2 letters up)
 function spellUp(root,semis,letters,flats=false){
  const r=spell(root,flats),step=r.step+letters,li=((step%7)+7)%7,oct=Math.floor(step/7),nat=(oct+1)*12+PCS[li],d=root+semis-nat;
  const acc={'-2':'𝄫','-1':'♭','0':'','1':'♯','2':'𝄪'}[d]??'';
  return {midi:root+semis,step,acc,label:LET[li]+acc+oct};
 }
 const clefs={treble:{glyph:'\u{1D11E}',bottom:30,gy:4.17,size:4.42},bass:{glyph:'\u{1D122}',bottom:18,gy:2.08,size:4.42},alto:{glyph:'\u{1D121}',bottom:24,gy:3.42,size:4.42}};
 // Draw one staff. notes: [{midi, flats, color, label}] or [{step, acc}] ; chord: notes at the same x
 function staff({clef='treble',notes=[],chord=false,key=0,width=420,gap=10,showNames=false,highlight=-1,lead=0,slots=0}={}){
  const c=clefs[clef],top=gap*5,bottomY=top+gap*4,h=bottomY+gap*5;
  const y=step=>bottomY-(step-c.bottom)*gap/2;
  const ln=(x1,y1,x2,y2,w=1)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="currentColor" stroke-width="'+w+'"/>';
  let s='<svg class="sr-staff" viewBox="0 0 '+width+' '+h+'" role="img" aria-label="'+(notes.some(n=>!n.skip)?notes.filter(n=>!n.skip).map(n=>n.label||spell(n.midi,n.flats).label).join(', '):'Empty staff')+' on a '+clef+' clef staff">';
  for(let i=0;i<5;i++)s+=ln(8,top+i*gap,width-8,top+i*gap,.9);
  s+='<text class="clef" x="12" y="'+(top+gap*c.gy)+'" font-size="'+(gap*c.size)+'" fill="currentColor">'+c.glyph+'</text>';
  // key signature: positive = sharps, negative = flats
  const sharpSteps={treble:[38,35,39,36,33,37,34],bass:[24,21,25,22,19,23,20],alto:[31,28,32,29,26,30,27]};
  const flatSteps={treble:[34,37,33,36,32,35,31],bass:[20,23,19,22,18,21,17],alto:[27,30,26,29,25,28,24]};
  const ks=Math.abs(key);
  for(let i=0;i<ks;i++){
   const st=(key>0?sharpSteps:flatSteps)[clef][i];
   s+='<text x="'+(gap*4.6+i*gap*1.05)+'" y="'+(y(st)+gap*.45)+'" font-size="'+(gap*1.9)+'" fill="currentColor" class="acc">'+(key>0?'♯':'♭')+'</text>';
  }
  const x0=gap*5.2+ks*gap*1.05+lead,span=width-x0-gap*2.5;
  notes.forEach((n,i)=>{
   if(n.skip)return;
   const sp=n.step!=null?n:spell(n.midi,n.flats);
   const x=chord?x0+span/2:slots?x0+gap+i*(span-gap)/Math.max(1,slots-1):x0+(notes.length===1?span/2:i*span/Math.max(1,notes.length-1));
   const ny=y(sp.step),col=n.color||(i===highlight?'var(--sr-hi,#c48a12)':'currentColor');
   // ledger lines
   for(let st=c.bottom-2;st>=sp.step;st-=2)s+=ln(x-gap*1.1,y(st),x+gap*1.1,y(st),1);
   for(let st=c.bottom+10;st<=sp.step;st+=2)s+=ln(x-gap*1.1,y(st),x+gap*1.1,y(st),1);
   const acc=n.acc!==undefined?n.acc:(n.hideAcc?'':sp.acc);
   if(acc)s+='<text x="'+(x-gap*2.1-(chord&&i%2?gap*1.1:0))+'" y="'+(ny+gap*.45)+'" font-size="'+(gap*1.9)+'" fill="'+col+'" class="acc">'+acc+'</text>';
   s+='<ellipse cx="'+x+'" cy="'+ny+'" rx="'+(gap*.68)+'" ry="'+(gap*.48)+'" transform="rotate(-18 '+x+' '+ny+')" fill="'+col+'"/>';
   if(!chord){const up=sp.step<c.bottom+4;s+=ln(x+(up?gap*.62:-gap*.62),ny,x+(up?gap*.62:-gap*.62),ny+(up?-gap*3.4:gap*3.4),1.2);}
   if(showNames)s+='<text x="'+x+'" y="'+(h-gap*.6)+'" font-size="'+(gap*1.25)+'" text-anchor="middle" fill="currentColor" class="nm">'+(n.label||sp.label)+'</text>';
  });
  return s+'</svg>';
 }
 // ---------- a playable keyboard. Returns {el, light(midi,on)}
 function keyboard(el,{from=48,to=72,onPlay,inst=()=> 'piano',keysFor=null,labels=true}={}){
  const whites=[],blacks=[];
  for(let m=from;m<=to;m++)(SHARP[m%12].length>1?blacks:whites).push(m);
  const wW=100/whites.length;
  warm(inst());
  let html='<div class="sr-kb" role="group" aria-label="Piano keyboard">';
  whites.forEach((m,i)=>{
   const sp=spell(m),comp=keysFor?.[m];
   html+='<button type="button" class="w" data-midi="'+m+'" style="left:'+(i*wW)+'%;width:'+wW+'%" aria-label="'+sp.label+(m===60?', middle C':'')+'">'+(labels?'<span>'+(m%12===0?sp.label:sp.letter)+'</span>':'')+(comp?'<kbd>'+comp+'</kbd>':'')+'</button>';
  });
  blacks.forEach(m=>{
   const i=whites.indexOf(m-1),comp=keysFor?.[m];
   html+='<button type="button" class="b" data-midi="'+m+'" style="left:'+((i+1)*wW-wW*.3)+'%;width:'+(wW*.6)+'%" aria-label="'+spell(m).label+' or '+spell(m,true).label+'">'+(comp?'<kbd>'+comp+'</kbd>':'')+'</button>';
  });
  el.innerHTML=html+'</div>';
  const light=(m,on)=>{const k=el.querySelector('[data-midi="'+m+'"]');if(k)k.classList.toggle('on',on);};
  const press=m=>{light(m,true);note(m,inst(),1.6,.62);onPlay?.(m);setTimeout(()=>light(m,false),260);};
  el.addEventListener('pointerdown',e=>{const k=e.target.closest('[data-midi]');if(!k)return;e.preventDefault();press(+k.dataset.midi);});
  el.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.dataset.midi){e.preventDefault();press(+e.target.dataset.midi);}});
  return {el,light,press};
 }
 // computer keys for one octave and a bit, from a C
 function computerKeys(c){
  const row='awsedftgyhujkolp;';
  return Object.fromEntries([...row].map((k,i)=>[c+i,k.toUpperCase()]));
 }
 const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
 const pick=a=>a[Math.floor(Math.random()*a.length)];
 const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 return {context,skip:skipOf,play,stop,note,warm,analyser,hit,now,out,track,spell,spellUp,staff,keyboard,computerKeys,shuffle,pick,esc,names,range,SHARP,FLAT,PCS,LET,MEDIA};
})();
