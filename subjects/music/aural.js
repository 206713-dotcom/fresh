// Score Room's Listening workshop (#aural). Loaded only when the page opens (see auralSetup in app.js).
// Every piece is new music written here from a seed, so an extract can be heard again and there is always another.
// It plays through sound.js (recorded notes from the media repo, or a soft synthesised tone if they cannot load)
// and is engraved here as SVG. Questions are in the manner of Cambridge IGCSE Music 0410 Paper 1, and original.
// Question types: mc (choose one), text (short written answer, marked by key words), rhythm (complete the rhythm
// of a gap from note-value cells), notes (fill in missing notes from the keyboard), bar (tap the bar that differs).
// Saved in the browser only: score-room-aural = {x: [{n, got, max, at}] (last 40 extracts), d: {drill: {r, a, best}}}.
const AURAL=(()=>{
'use strict';
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// ------------------------------------------------------------------ chance, from a seed
function rng(seed){let a=seed>>>0;return ()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function dice(seed){
 const r=rng(seed);
 const D={r,pick:a=>a[Math.floor(r()*a.length)],int:(a,b)=>a+Math.floor(r()*(b-a+1)),chance:p=>r()<p};
 D.shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
 return D;
}

// ------------------------------------------------------------------ keys, scales and chords
const LET='CDEFGAB',NAT=[0,2,4,5,7,9,11],MAJ=[0,2,4,5,7,9,11],HMIN=[0,2,3,5,7,8,11];
const ACC={'-2':'𝄫','-1':'♭','0':'','1':'♯','2':'𝄪'};
// [letter, tonic accidental, key signature (+ sharps, − flats)]
const KEYDEF={C:[0,0,0],G:[4,0,1],D:[1,0,2],A:[5,0,3],F:[3,0,-1],Bb:[6,-1,-2],Eb:[2,-1,-3],a:[5,0,0],e:[2,0,1],b:[6,0,2],'f#':[3,1,3],d:[1,0,-1],g:[4,0,-2],c:[0,0,-3]};
const KEY={};
for(const [id,[l,a,sig]] of Object.entries(KEYDEF)){
 const minor=id[0]!==id[0].toUpperCase(),pc=(NAT[l]+a+12)%12;
 // t: the tonic's MIDI number and ts its staff step, in the octave from middle C
 KEY[id]={id,l,a,sig,minor,pc,t:60+pc,ts:28+l,name:LET[l]+ACC[a]+' '+(minor?'minor':'major')};
}
const keyBy=(l,pc,minor)=>Object.values(KEY).find(k=>k.l===((l%7)+7)%7&&k.pc===((pc%12)+12)%12&&k.minor===minor)||null;
const RELS={dominant:k=>keyBy(k.l+4,k.pc+7,k.minor),subdominant:k=>keyBy(k.l+3,k.pc+5,k.minor),relative:k=>k.minor?keyBy(k.l+2,k.pc+3,false):keyBy(k.l+5,k.pc+9,true)};
// a note from a scale degree (0 = the tonic from middle C's octave); minor keys use the harmonic minor
function pitch(k,deg,alt=0){
 const o=Math.floor(deg/7),d=deg-o*7,midi=k.t+12*o+(k.minor?HMIN:MAJ)[d]+alt,step=k.ts+deg;
 const li=((step%7)+7)%7,nat=(Math.floor(step/7)+1)*12+NAT[li];
 return {midi,step,acc:midi-nat};
}
const CH={I:[0,2,4],ii:[1,3,5],iii:[2,4,6],IV:[3,5,7],V:[4,6,8],V7:[4,6,8,10],vi:[5,7,9],i:[0,2,4],iv:[3,5,7],VI:[5,7,9]};
const isTone=(deg,r)=>CH[r].some(c=>(((deg-c)%7)+7)%7===0);
const MINOR_OF={I:'i',IV:'iv',vi:'VI',ii:'iv',iii:'VI'};
const roman=(r,k)=>k.minor?(MINOR_OF[r]||r):r;
function letterName(p){const li=((p.step%7)+7)%7;return LET[li]+(ACC[p.acc]??'');}
function spellIn(k,midi){
 for(let deg=-16;deg<=24;deg++){const p=pitch(k,deg);if(p.midi===midi)return p;}
 if(k.minor)for(let deg=-16;deg<=24;deg++){const m=((deg%7)+7)%7;if(m===6||m===5){const p=pitch(k,deg,m===6?-1:1);if(p.midi===midi)return p;}}
 // chromatic: sharpen the letter below in sharp keys, flatten the one above in flat keys
 const flats=k.sig<0,pc=((midi%12)+12)%12,oct=Math.floor(midi/12)-1;
 const li=flats?NAT.findIndex(n=>n===(pc+1)%12):NAT.findIndex(n=>n===(pc+11)%12);
 const o=flats&&pc===11?oct+1:!flats&&pc===0?oct-1:oct;
 return {midi,step:o*7+li,acc:flats?-1:1};
}
const ORD={1:'unison',2:'2nd',3:'3rd',4:'4th',5:'5th',6:'6th',7:'7th',8:'octave'};
function intervalOf(a,b){
 const n=Math.abs(b.step-a.step)+1,s=Math.abs(b.midi-a.midi);
 if(n>8)return null;
 const base={1:0,2:2,3:4,4:5,5:7,6:9,7:11,8:12}[n],d=s-base,perfect=[1,4,5,8].includes(n);
 const q=perfect?{'-1':'Diminished','0':'Perfect','1':'Augmented'}[d]:{'-2':'Diminished','-1':'Minor','0':'Major','1':'Augmented'}[d];
 return q?{n,q,name:n===8&&q==='Perfect'?'Octave':q+' '+ORD[n]}:null;
}

// ------------------------------------------------------------------ metres and rhythms (lengths in crotchet beats)
const METRES={
 '2/4':{id:'2/4',bar:2,beat:1,split:1,body:[[1,1],[.5,.5,1],[1,.5,.5],[.5,.5,.5,.5],[.75,.25,1],[.25,.25,.5,1],[.5,1,.5]],plain:[[1,1],[.5,.5,1],[1,.5,.5],[.5,.5,.5,.5]],half:[[1,1],[2]],end:[[2]]},
 '3/4':{id:'3/4',bar:3,beat:1,split:2,body:[[1,1,1],[2,1],[1,.5,.5,1],[.5,.5,1,1],[1.5,.5,1],[.75,.25,1,1],[1,.25,.25,.5,1]],plain:[[1,1,1],[2,1],[1,.5,.5,1],[.5,.5,1,1]],half:[[1,2],[2,1]],end:[[3]]},
 '4/4':{id:'4/4',bar:4,beat:1,split:2,body:[[1,1,1,1],[1,.5,.5,1,1],[1.5,.5,1,1],[.5,.5,1,.5,.5,1],[2,1,1],[1,1,2],[.75,.25,1,1,1],[.5,1,.5,1,1],[1,.25,.25,.5,2]],plain:[[1,1,1,1],[1,.5,.5,1,1],[2,1,1],[.5,.5,1,.5,.5,1],[1,1,2]],half:[[1,1,2],[2,2]],end:[[4],[2,2]]},
 '6/8':{id:'6/8',bar:3,beat:1.5,split:1.5,body:[[1.5,1.5],[1,.5,1,.5],[.5,.5,.5,1.5],[1,.5,.5,.5,.5],[1.5,1,.5],[.75,.25,.5,1.5]],plain:[[1.5,1.5],[1,.5,1,.5],[.5,.5,.5,1.5],[1.5,1,.5]],half:[[1,.5,1.5],[1.5,1.5]],end:[[3]]}
};
const METRE_WHY={'2/4':'Two crotchet beats in a bar, each splitting into two quavers: a march-like ONE-two.','3/4':'Three crotchet beats in a bar: ONE-two-three, the waltz and minuet feel.','4/4':'Four crotchet beats in a bar, with a lighter accent on beat 3.','6/8':'Two dotted-crotchet beats in a bar, each splitting into three quavers: a lilting ONE-two-three FOUR-five-six.'};
// note-value cells a student builds a rhythm from
const CELLS={
 simple:[{id:'q',d:[1],n:'crotchet'},{id:'ee',d:[.5,.5],n:'two quavers'},{id:'ssss',d:[.25,.25,.25,.25],n:'four semiquavers'},{id:'ess',d:[.5,.25,.25],n:'quaver and two semiquavers'},{id:'sse',d:[.25,.25,.5],n:'two semiquavers and a quaver'},{id:'dqs',d:[.75,.25],n:'dotted quaver and semiquaver'},{id:'h',d:[2],n:'minim'},{id:'dcq',d:[1.5,.5],n:'dotted crotchet and quaver'},{id:'eqe',d:[.5,1,.5],n:'quaver, crotchet, quaver'}],
 compound:[{id:'dc',d:[1.5],n:'dotted crotchet'},{id:'eee',d:[.5,.5,.5],n:'three quavers'},{id:'qe',d:[1,.5],n:'crotchet and quaver'},{id:'eq',d:[.5,1],n:'quaver and crotchet'},{id:'dqse',d:[.75,.25,.5],n:'dotted quaver, semiquaver, quaver'},{id:'dm',d:[3],n:'dotted minim'}]
};
const cellsFor=m=>m.beat===1.5?CELLS.compound:CELLS.simple;
const sum=a=>a.reduce((s,x)=>s+x,0);
const near=(a,b)=>Math.abs(a-b)<1e-6;

// ------------------------------------------------------------------ composing
// plan: one entry per bar, each a list of chords (one, or two splitting the bar). A chord is 'V7' or {r:'V7', k}.
function harmony(plan,home,M){
 return plan.map(chords=>{
  const list=chords.map(c=>typeof c==='string'?{r:c,k:home}:c);
  const lens=list.length===1?[M.bar]:[M.split,M.bar-M.split];
  let at=0;return {segs:list.map((c,i)=>{const s={r:c.r,k:c.k,at,len:lens[i]};at+=lens[i];return s;})};
 });
}
const segAt=(bar,at)=>bar.segs.find(s=>at>=s.at-1e-6&&at<s.at+s.len-1e-6)||bar.segs[bar.segs.length-1];
function windowFor(k,lo=60,hi=81){let a=99,b=-99;for(let d=-9;d<=12;d++){const m=pitch(k,d).midi;if(m>=lo&&m<=hi){a=Math.min(a,d);b=Math.max(b,d);}}return [Math.max(a,-5),Math.min(b,9)];}
// choose a chord tone near `ref`, inside the window, with a little chance
function chordTone(D,seg,ref,win,avoid){
 const c=[];for(let d=win[0];d<=win[1];d++)if(isTone(d,seg.r))c.push({d,s:Math.abs(d-ref)+D.r()*1.6+(d===avoid?2.6:0)+(Math.abs(d-ref)>4?3:0)});
 c.sort((a,b)=>a.s-b.s);return c.length?c[0].d:ref;
}
// The melody: chord tones on the beats, steps between them, a tonic (or a note of V) at each cadence.
// o.rhythms: fixed rhythm per bar; o.copy {bar: earlier bar}; o.seq {bars, shift}; o.ends {bar: 'tonic'|'open'}; o.win
function tune(D,P,o={}){
 const M=P.metre,bars=[];
 let prev=null;
 const win0=o.win||windowFor(P.home);
 for(let b=0;b<P.bars.length;b++){
  const bar=P.bars[b],k=bar.segs[0].k,win=k===P.home?win0:windowFor(k);
  if(o.copy&&o.copy[b]!=null){bars.push(bars[o.copy[b]].map(n=>({...n})));prev=bars[b][bars[b].length-1].deg;continue;}
  const si=o.seq?o.seq.bars.indexOf(b):-1;
  if(si>0){bars.push(bars[o.seq.bars[0]].map(n=>{const seg=segAt(bar,n.at);return {...n,deg:n.deg+o.seq.shift*si,k:seg.k,r:seg.r};}));prev=bars[b][bars[b].length-1].deg;continue;}
  const end=o.ends&&o.ends[b];
  const lastSeg=bar.segs[bar.segs.length-1].at,fits=list=>list.filter(r=>sum(r.slice(0,-1))>=lastSeg-1e-6);
  const rh=(o.rhythms&&o.rhythms[b])||(end?D.pick(fits(end==='tonic'&&b===P.bars.length-1?M.end:M.half).concat(fits(M.half)).concat([[M.split,M.bar-M.split]]).slice(0,3)):D.pick(o.plain?M.plain:M.body));
  const nextEnd=o.ends&&o.ends[b+1]==='tonic';
  const w=si===0?[win[0]+(o.seq.shift<0?2*-o.seq.shift:0),win[1]-(o.seq.shift>0?2*o.seq.shift:0)]:win;
  const out=[];let at=0;
  rh.forEach((d,i)=>{
   const seg=segAt(bar,at),strong=near(at%M.beat,0),last=i===rh.length-1;
   let deg;
   if(prev==null)deg=chordTone(D,seg,D.pick([0,2,4]),w);
   else if(end&&last&&end==='tonic'){deg=[-7,0,7].filter(x=>x>=w[0]-1&&x<=w[1]+1).sort((a,b)=>Math.abs(a-prev)-Math.abs(b-prev))[0]??0;}
   else if(strong||last&&end)deg=chordTone(D,seg,nextEnd&&at>=M.bar/2?(prev>3?7:0):prev,w,prev);
   else{let dir=prev>(w[0]+w[1])/2+1?(D.chance(.7)?-1:1):prev<(w[0]+w[1])/2-1?(D.chance(.7)?1:-1):D.pick([1,-1]);if(prev+dir<w[0]||prev+dir>w[1])dir=-dir;deg=prev+dir;}
   out.push({deg,d,at,k:seg.k,r:seg.r});prev=deg;at+=d;
  });
  bars.push(out);
 }
 return fixMinor(bars);
}
// melodic minor where a tune needs it: a 7th falling away from the tonic is lowered, a 6th rising to the 7th is raised
function fixMinor(bars){
 const flat=bars.flat();
 flat.forEach((n,i)=>{
  n.alt=0;const nx=flat[i+1];if(!n.k.minor)return;
  const m=((n.deg%7)+7)%7;
  if(m===6&&nx&&nx.k===n.k&&nx.deg<n.deg&&!/^V7?$/.test(n.r))n.alt=-1;
  if(m===5&&nx&&nx.k===n.k&&nx.deg===n.deg+1&&!/^(iv|VI)$/.test(n.r))n.alt=1;
 });
 bars.forEach(bar=>bar.forEach(n=>Object.assign(n,pitch(n.k,n.deg,n.alt))));
 return bars;
}
// chord voicings: the bass root and close chords above it
function bassOf(seg,lo=40,hi=52){for(let d=-21;d<=0;d++){const p=pitch(seg.k,CH[seg.r][0]+d*7);if(p.midi>=lo&&p.midi<=hi)return p.midi;}return pitch(seg.k,CH[seg.r][0]-14).midi;}
function upper(seg,lo=53,size){
 const out=[];for(let d=-14;d<=14;d++){if(!isTone(d,seg.r))continue;const p=pitch(seg.k,d);if(p.midi>=lo)out.push(p.midi);}
 out.sort((a,b)=>a-b);return out.slice(0,size||CH[seg.r].length);
}
function triad(seg,lo=48){const r=bassOf(seg,lo,lo+11),t=CH[seg.r].map(c=>pitch(seg.k,c).midi-pitch(seg.k,CH[seg.r][0]).midi);return t.map(x=>r+x);}
// the accompaniment, as events in beats (converted to seconds by the tempo map later)
const STYLE={
 alberti:'Alberti bass: a broken chord played low–high–middle–high in even quavers.',
 block:'Block chords: all the notes of each chord struck together, on the beat.',
 broken:'Broken chords (arpeggios): the notes of each chord played one after another, rising and falling.',
 oompah:'“Oom-pah”: a bass note on the strong beat, then short chords on the weaker beats.',
 sustained:'Sustained chords: each chord held for as long as the harmony lasts.'
};
function accomp(P,style,inst,binst){
 const ev=[],M=P.metre,bv=.36,cv=.27;
 P.bars.forEach((bar,b)=>{
  const t0=b*M.bar,lastBar=b===P.bars.length-1;
  bar.segs.forEach(seg=>{
   const at=t0+seg.at,len=seg.len,root=bassOf(seg),up=upper(seg);
   if(lastBar&&seg===bar.segs[bar.segs.length-1]){ev.push({b:at,midi:root,d:len,inst:binst||inst,v:bv},{b:at,midi:up,d:len,inst,v:cv});return;}
   if(style==='sustained'){ev.push({b:at,midi:root,d:len,inst:binst||inst,v:bv},{b:at,midi:up,d:len,inst,v:cv});}
   else if(style==='block'){const step=M.beat;for(let x=0;x<len-1e-6;x+=step)ev.push({b:at+x,midi:root,d:step*.9,inst:binst||inst,v:bv},{b:at+x,midi:up,d:step*.9,inst,v:cv+.04});}
   else if(style==='oompah'){
    const step=M.beat===1.5?.5:1;
    for(let x=0;x<len-1e-6;x+=step){const pos=seg.at+x,strong=M.beat===1.5?near(pos%1.5,0):M.bar===4?near(pos%2,0):near(pos,0);ev.push(strong?{b:at+x,midi:root,d:step*.95,inst:binst||inst,v:bv}:{b:at+x,midi:up,d:step*.6,inst,v:cv});}
   }
   else if(style==='alberti'){
    const tr=triad(seg,48),pat=[tr[0],tr[2],tr[1],tr[2]];
    for(let x=0,i=0;x<len-1e-6;x+=.5,i++)ev.push({b:at+x,midi:pat[i%4],d:.5,inst,v:cv+.03});
   }
   else{ // broken: up and down the chord in quavers
    const tr=triad(seg,43),pat=[tr[0],tr[1],tr[2],tr[0]+12,tr[2],tr[1]];
    for(let x=0,i=0;x<len-1e-6;x+=.5,i++)ev.push({b:at+x,midi:pat[i%6],d:.5,inst,v:cv+.03});
   }
  });
 });
 return ev;
}
function melodyEvents(bars,M,inst,v=.56,shift=0){
 const ev=[];bars.forEach((bar,b)=>bar.forEach(n=>{if(!n.rest)ev.push({b:b*M.bar+n.at,midi:n.midi+shift,d:n.d,inst,v});}));return ev;
}
// tempo: crotchet beats to seconds, with an optional rallentando (last two bars) or accelerando (throughout)
function clock(P,bpm,change){
 const M=P.metre,spb=60/bpm/(M.beat===1.5?1.5:1),total=P.bars.length*M.bar;
 const s=change==='rall'?total-2*M.bar:0,e=total,k=change==='rall'?.75:change==='accel'?-.4:0;
 return x=>{if(!k||x<=s)return x*spb;const y=Math.min(x,e)-s;return spb*(s+y+k*y*y/(2*(e-s)))+(x>e?(x-e)*spb*(1+k):0);};
}
// dynamics: a multiplier on each note's loudness
function loudness(P,kind){
 const total=P.bars.length*P.metre.bar,half=Math.floor(P.bars.length/2)*P.metre.bar;
 return x=>kind==='cresc'?.38+.9*x/total:kind==='dim'?1.22-.88*x/total:kind==='terraced'?(x<half-1e-6?1.18:.42):kind==='soft'?.55:.9;
}
function toSeconds(ev,P,{bpm=96,tempo='steady',dyn='steady'}={}){
 const T=clock(P,bpm,tempo),L=loudness(P,dyn);
 return ev.map(e=>({t:T(e.b),midi:e.midi,dur:Math.max(.08,(T(e.b+e.d)-T(e.b))*(e.legato??.96)),inst:e.inst,vol:Math.min(.95,e.v*L(e.b)),cents:e.cents}));
}
function countIn(M,bpm){
 const spb=60/bpm/(M.beat===1.5?1.5:1),ev=[];
 for(let x=0;x<M.bar-1e-6;x+=M.beat)ev.push({t:x*spb,midi:76,dur:.08,inst:'woodblock',vol:near(x,0)?.8:.45,cents:near(x,0)?300:0});
 return {ev,len:M.bar*spb};
}
const shiftEv=(ev,s)=>ev.map(e=>({...e,t:e.t+s}));

// cadence plans for a four-bar phrase, in a major key (minor keys swap in i, iv and VI)
const CAD={
 perfect:{name:'Perfect',plans:[[['I'],['IV'],['V7'],['I']],[['I'],['vi'],['V7'],['I']],[['I'],['IV'],['ii','V7'],['I']],[['I'],['vi'],['ii','V7'],['I']]],why:'V (or V7) to I: the dominant falls home to the tonic, so it sounds finished, like a full stop.'},
 imperfect:{name:'Imperfect',plans:[[['I'],['vi'],['IV'],['V']],[['I'],['IV'],['I'],['V']],[['I'],['vi'],['ii'],['V']]],why:'It ends on V, the dominant, so it sounds unfinished, like a comma.'},
 plagal:{name:'Plagal',plans:[[['I'],['vi'],['IV'],['I']],[['I'],['V'],['IV'],['I']]],why:'IV to I: the “Amen” cadence, finished but softer than a perfect cadence.'},
 interrupted:{name:'Interrupted',plans:[[['I'],['IV'],['V7'],['vi']],[['I'],['ii'],['V7'],['vi']]],why:'V goes to vi instead of I: the ending you expect is dodged, often with a sudden minor sound.'}
};
const CAD_IDS=Object.keys(CAD);
// the minor version of a plan (ii and iii have no tidy minor version here, so they become iv and VI)
const inKey=(plan,k)=>plan.map(bar=>bar.map(r=>({r:roman(r,k),k})));
function chordList(plan){return plan.map(bar=>bar.map(c=>c.r).join('–')).join(' | ');}

const INSTS={flute:'flute',violin:'violin',clarinet:'clarinet',trumpet:'trumpet',piano:'piano',guitar:'guitar',cello:'cello',harpsichord:'harpsichord',viola:'viola'};
const INST_WHY={flute:'Breathy and pure, with no reed buzz.',violin:'Bowed, bright and singing.',clarinet:'A single reed: smooth and round, hollow in the low notes.',trumpet:'Brass: bright and bold, with a clear edge.',piano:'Struck strings: a clear attack that fades.',guitar:'Plucked: a soft attack and a quick fade.',cello:'Bowed and low: warm and rich.',harpsichord:'Plucked by quills: bright and twangy, dies away fast.',viola:'Bowed, darker and warmer than a violin.'};
const INST_ACCEPT={flute:['flute'],violin:['violin','fiddle'],clarinet:['clarinet'],trumpet:['trumpet','cornet'],piano:['piano','pianoforte'],guitar:['guitar'],cello:['cello','violoncello'],harpsichord:['harpsichord'],viola:['viola']};

// a period: two four-bar phrases, the second often starting like the first
function period(D,o={}){
 const metre=METRES[o.metre||D.pick(['2/4','3/4','4/4','4/4','6/8'])];
 const home=KEY[o.key||D.pick(o.minor?['a','e','d','g','c']:o.minor===false?['C','G','D','F','Bb','Eb']:['C','G','D','F','Bb','Eb','A','a','e','d','g'])];
 const c1=o.c1||D.pick(['imperfect','imperfect','perfect','interrupted']),c2=o.c2||D.pick(['perfect','perfect','plagal','interrupted','imperfect']);
 const p1=D.pick(CAD[c1].plans);
 const p2=D.pick(CAD[c2].plans.filter(p=>p[1][0]===p1[1][0]))||D.pick(CAD[c2].plans);
 const parallel=o.parallel??(p2[0][0]===p1[0][0]&&p2[1][0]===p1[1][0]&&D.chance(.75));
 const plan=inKey([...p1,...p2],home);
 const P={home,metre,plan,bars:harmony(plan,home,metre)};
 P.tune=tune(D,P,{ends:{3:'open',7:c2==='imperfect'?'open':'tonic'},copy:parallel?{4:0,5:1}:null,plain:o.plain});
 Object.assign(P,{c1,c2,parallel,len:8});
 return P;
}
// a phrase pair that changes key: home key to a cadence, then a new key confirmed by its own perfect cadence
function modulating(D,o={}){
 const metre=METRES[o.metre||D.pick(['3/4','4/4','4/4','2/4'])];
 const home=KEY[o.key||D.pick(['C','G','D','F','Bb','a','e','d','g'])];
 const kinds=home.minor?['relative','dominant','none']:['dominant','relative','subdominant','none'];
 const kind=o.to||D.pick(kinds.filter(x=>x==='none'||RELS[x](home)));
 const nk=kind==='none'?home:RELS[kind](home);
 const p1=inKey(D.pick([[['I'],['IV'],['V7'],['I']],[['I'],['vi'],['V7'],['I']],[['I'],['IV'],['ii','V7'],['I']]]),home);
 const p2=kind==='none'?inKey(D.pick([[['vi'],['ii'],['V7'],['I']],[['IV'],['I'],['V7'],['I']]]),home):inKey([['V7'],['I'],['IV','V7'],['I']],nk);
 const plan=[...p1,...p2],P={home,metre,plan,bars:harmony(plan,home,metre),kind,nk,len:8};
 P.tune=tune(D,P,{ends:{3:'tonic',7:'tonic'}});
 return P;
}

// ------------------------------------------------------------------ engraving
const SH=[3,0,4,1,5,2,6],FL=[6,2,5,1,4,0,3];
const ksAcc=(sig,li)=>sig>0?(SH.indexOf(li)<sig?1:0):sig<0?(FL.indexOf(li)<-sig?-1:0):0;
const SIG_STEPS={sharp:[38,35,39,36,33,37,34],flat:[34,37,33,36,32,35,31]};
// o: {bars: [[{midi, step, acc, d, rest, box, miss, col, slot, sel, label}]], sig, time, perc, bare, gap, from, final, pick, chosen, beat}
function engrave(o){
 const g=o.gap||10,perc=!!o.perc,bare=!!o.bare,beat=o.beat||1;
 const top=g*(bare?1.6:perc?3.2:4.6),bot=top+g*4,H=bot+g*(bare?1.4:perc?1.2:3.4);
 const Y=st=>perc?top+2*g:bot-(st-30)*g/2;
 const sig=perc?0:o.sig||0,ks=Math.abs(sig);
 const L=(x1,y1,x2,y2,w=1)=>'<line x1="'+x1.toFixed(1)+'" y1="'+y1.toFixed(1)+'" x2="'+x2.toFixed(1)+'" y2="'+y2.toFixed(1)+'" stroke="currentColor" stroke-width="'+w+'"/>';
 let head='',x;
 if(bare)x=g*.6;
 else{
  if(perc){head+='<rect x="'+g*1.6+'" y="'+(top+g)+'" width="'+g*.45+'" height="'+g*2+'" fill="currentColor"/><rect x="'+g*2.5+'" y="'+(top+g)+'" width="'+g*.45+'" height="'+g*2+'" fill="currentColor"/>';x=g*3.8;}
  else{head+='<text class="clef" x="'+g*1.1+'" y="'+(top+g*4.17)+'" font-size="'+(g*4.42)+'" fill="currentColor">\u{1D11E}</text>';x=g*4.5;}
  for(let i=0;i<ks;i++)head+='<text class="acc" x="'+(x+i*g*1.05)+'" y="'+(Y((sig>0?SIG_STEPS.sharp:SIG_STEPS.flat)[i])+g*.45)+'" font-size="'+g*1.9+'" fill="currentColor">'+(sig>0?'♯':'♭')+'</text>';
  x+=ks*g*1.05+(ks?g*.4:0);
  if(o.time){const [n,d]=o.time.split('/');head+='<text class="tsig" x="'+(x+g*.9)+'" y="'+(top+g*1.85)+'" font-size="'+g*2.35+'" text-anchor="middle" fill="currentColor">'+n+'</text><text class="tsig" x="'+(x+g*.9)+'" y="'+(top+g*3.85)+'" font-size="'+g*2.35+'" text-anchor="middle" fill="currentColor">'+d+'</text>';x+=g*2.4;}
 }
 const placed=[],barX=[];
 o.bars.forEach((bar,bi)=>{
  const bx=x;x+=g*(bare?.3:1.3);
  let at=0;const cur={};
  bar.forEach(n=>{
   const st=perc?34:n.miss&&n.midi==null?34:n.step;let acc=null;
   if(!perc&&!n.rest&&!n.box&&st!=null&&n.midi!=null){const li=((st%7)+7)%7,want=n.acc||0,have=st in cur?cur[st]:ksAcc(sig,li);if(want!==have){acc=want;cur[st]=want;}}
   if(acc!==null)x+=g*1.3;
   const w=n.box?g*(1.2+3.2*n.d):n.whole?g*8:g*(1.75+2.35*Math.sqrt(n.d));
   placed.push({...n,x:n.whole?x+w/2-g*.3:x+g*.75,st,accShow:acc,bi,at,w});x+=w;at+=n.d;
  });
  x+=g*.2;barX.push([bx,x]);
 });
 const W=x+(bare?g*.2:g*.8);
 let s='';
 if(!bare){
  if(perc)s+=L(g*.6,top+2*g,x,top+2*g,1);else for(let i=0;i<5;i++)s+=L(g*.6,top+i*g,x,top+i*g,.9);
  barX.forEach(([,e],i)=>{const last=i===barX.length-1;s+=L(e,perc?top+g:top,e,perc?top+3*g:bot,last&&o.final?1:1.1);if(last&&o.final)s+='<rect x="'+(e+g*.35)+'" y="'+(perc?top+g:top)+'" width="'+g*.45+'" height="'+(perc?2*g:4*g)+'" fill="currentColor"/>';});
  if(o.nums!==false)barX.forEach(([b0],i)=>{s+='<text class="bn" x="'+(b0+g*.15)+'" y="'+(top-g*1.6)+'" font-size="'+g*1.15+'" fill="currentColor">'+((o.from||1)+i)+'</text>';});
 }
 const picks=!o.pick?'':barX.map(([b0,b1],i)=>{const n=(o.from||1)+i;return '<rect class="au-barhit'+(o.chosen===n?' on':'')+(o.right===n?' ok':'')+'" data-bar="'+n+'" x="'+(b0+g*.3)+'" y="'+(top-g*2.6)+'" width="'+(b1-b0-g*.4)+'" height="'+(bot-top+g*4.6)+'" rx="'+g*.8+'"><title>Bar '+n+'</title></rect>';}).join('');
 // stems and beams: notes shorter than a beat are beamed within their beat
 const groups=[];
 o.bars.forEach((bar,bi)=>{
  const ns=placed.filter(p=>p.bi===bi);let G=null;
  ns.forEach(p=>{
   const can=!p.rest&&!p.box&&p.d<1-1e-6&&Math.floor(p.at/beat+1e-6)===Math.floor((p.at+p.d)/beat-1e-6);
   const bt=Math.floor(p.at/beat+1e-6);
   if(can&&G&&G.bt===bt)G.ns.push(p);else{G=can?{bt,ns:[p]}:null;if(G)groups.push(G);}
  });
 });
 const inGroup=new Map();groups.forEach(G=>{if(G.ns.length>1)G.ns.forEach(p=>inGroup.set(p,G));});
 groups.forEach(G=>{if(G.ns.length<2)return;const avg=sum(G.ns.map(p=>p.st))/G.ns.length;G.up=perc||avg<34;const ys=G.ns.map(p=>Y(p.st));G.y=G.up?Math.min(...ys)-g*3.3:Math.max(...ys)+g*3.3;});
 placed.forEach(p=>{
  const col=p.col||'currentColor';
  if(p.box){const bx0=p.x-g*.6,bw=p.w-g*.5;s+='<g class="au-box"><rect x="'+bx0+'" y="'+(perc?top+g*.4:top-g*.4)+'" width="'+bw+'" height="'+(perc?g*3.2:g*4.8)+'" rx="'+g*.6+'" fill="none" stroke="var(--accent)" stroke-width="1.3" stroke-dasharray="4 3"/><text x="'+(bx0+bw/2)+'" y="'+(top+g*2.5)+'" font-size="'+g*1.4+'" text-anchor="middle" fill="var(--accent)">'+(p.label||'?')+'</text></g>';return;}
  if(p.rest){s+=rest(p,g,top,col);return;}
  const ny=Y(p.st),hollow=p.d>=2-1e-6,G=inGroup.get(p),up=G?G.up:perc||p.st<34;
  let g0='';
  if(!perc){for(let st=28;st>=p.st;st-=2)g0+=L(p.x-g*1.15,Y(st),p.x+g*1.15,Y(st),1);for(let st=40;st<=p.st;st+=2)g0+=L(p.x-g*1.15,Y(st),p.x+g*1.15,Y(st),1);}
  if(p.accShow!==null&&p.accShow!==undefined)g0+='<text class="acc" x="'+(p.x-g*2.15)+'" y="'+(ny+g*.45)+'" font-size="'+g*1.9+'" fill="'+col+'">'+(p.accShow===0?'♮':ACC[p.accShow])+'</text>';
  const unknown=p.miss&&p.midi==null;
  g0+='<ellipse cx="'+p.x+'" cy="'+ny+'" rx="'+g*.66+'" ry="'+g*.47+'" transform="rotate(-18 '+p.x+' '+ny+')" '+(unknown?'fill="var(--paper,#fff)" stroke="var(--ink-3,#888)" stroke-width="1.2" stroke-dasharray="2 2"':hollow?'fill="none" stroke="'+col+'" stroke-width="1.6"':'fill="'+col+'"')+'/>';
  if(near(p.d,.75)||near(p.d,1.5)||near(p.d,3))g0+='<circle cx="'+(p.x+g*1.15)+'" cy="'+(ny-((p.st-30)%2===0?g*.5:0))+'" r="'+g*.17+'" fill="'+col+'"/>';
  const sx=up?p.x+g*.62:p.x-g*.62;
  let sy=null;
  if(p.d<4-1e-6){sy=G?G.y:up?ny-g*3.4:ny+g*3.4;g0+=L(sx,ny,sx,sy,1.2);}
  if(!G&&p.d<1-1e-6){const n=p.d<=.25+1e-6?2:1;for(let i=0;i<n;i++){const fy=sy+(up?1:-1)*i*g*.8;g0+='<path d="M'+sx+' '+fy+'c'+g*.2+' '+(up?g*1.3:-g*1.3)+' '+g*1.6+' '+(up?g*1.5:-g*1.5)+' '+g*1+' '+(up?g*3:-g*3)+'" fill="none" stroke="'+col+'" stroke-width="1.5"/>';}}
  if(unknown)g0+='<text x="'+p.x+'" y="'+(top-g*.5)+'" font-size="'+g*1.3+'" text-anchor="middle" fill="var(--ink-3,#888)">?</text>';
  if(p.label&&!p.miss){const ly=Math.min(top-g*.6,(up&&sy!=null?sy:ny)-g*.8);g0+='<text class="mk" x="'+p.x+'" y="'+ly+'" font-size="'+g*1.35+'" text-anchor="middle" fill="var(--sr-hi,#c48a12)">'+p.label+'</text>';}
  if(p.slot!=null)s+='<g class="au-slot'+(p.sel?' sel':'')+'" data-slot="'+p.slot+'" tabindex="0" role="button" aria-label="Missing note '+(p.slot+1)+(p.midi!=null?', now '+letterName(p):'')+'">'+(p.sel?'<rect x="'+(p.x-g*1.4)+'" y="'+(top-g*1.6)+'" width="'+g*2.8+'" height="'+(bot-top+g*3.2)+'" rx="'+g*.7+'" fill="var(--tint,#e9edfe)"/>':'<rect x="'+(p.x-g*1.4)+'" y="'+(top-g*1.6)+'" width="'+g*2.8+'" height="'+(bot-top+g*3.2)+'" fill="transparent"/>')+g0+'</g>';
  else s+=g0;
 });
 groups.forEach(G=>{
  if(G.ns.length<2)return;
  const xs=G.ns.map(p=>G.up?p.x+g*.62:p.x-g*.62),th=g*.48,dy=G.up?1:-1;
  const bar=(x1,x2,o2)=>{const y=G.y+dy*o2;return '<rect x="'+Math.min(x1,x2)+'" y="'+(G.up?y:y-th)+'" width="'+Math.abs(x2-x1)+'" height="'+th+'" fill="'+(G.ns[0].col||'currentColor')+'"/>';};
  s+=bar(xs[0],xs[xs.length-1]+.6,0);
  G.ns.forEach((p,i)=>{
   if(p.d>.25+1e-6)return;
   const nx=G.ns[i+1],pv=G.ns[i-1];
   if(nx&&nx.d<=.25+1e-6)s+=bar(xs[i],xs[i+1]+.6,g*.8);
   else if(!(pv&&pv.d<=.25+1e-6))s+=bar(xs[i],xs[i]+(nx?g*1.1:-g*1.1),g*.8);
  });
 });
 return '<svg class="au-staff'+(bare?' bare':'')+'" viewBox="0 0 '+W.toFixed(1)+' '+H.toFixed(1)+'" style="max-width:'+Math.round(W*(o.scale||1.25))+'px" role="img" aria-label="'+esc(o.aria||'Printed music')+'">'+head+s+picks+'</svg>';
}
function rest(p,g,top,col){
 const x=p.x,m=top+2*g;let s='';
 if(p.whole||p.d>=4-1e-6)s='<rect x="'+(x-g*.6)+'" y="'+(top+g)+'" width="'+g*1.2+'" height="'+g*.5+'" fill="'+col+'"/>';
 else if(p.d>=2-1e-6)s='<rect x="'+(x-g*.6)+'" y="'+(m-g*.5)+'" width="'+g*1.2+'" height="'+g*.5+'" fill="'+col+'"/>';
 else if(p.d>=1-1e-6)s='<path d="M'+(x-g*.3)+' '+(top+g*.6)+'l'+g*.75+' '+g*1+'l-'+g*.6+' '+g*.8+'l'+g*.7+' '+g*.9+'c-'+g*.9+'-'+g*.35+'-'+g*1.1+' '+g*.35+'-'+g*.35+' '+g*1+'" fill="none" stroke="'+col+'" stroke-width="'+g*.22+'" stroke-linejoin="round"/>';
 else s='<circle cx="'+(x-g*.3)+'" cy="'+(top+g*1.55)+'" r="'+g*.26+'" fill="'+col+'"/><path d="M'+(x-g*.3)+' '+(top+g*1.75)+'q'+g*.5+' '+g*.15+' '+g*.8+'-'+g*.35+'L'+(x-g*.1)+' '+(top+g*3.1)+'" fill="none" stroke="'+col+'" stroke-width="1.4"/>';
 if(!p.whole&&(near(p.d,1.5)||near(p.d,.75)))s+='<circle cx="'+(x+g*.9)+'" cy="'+(top+g*1.5)+'" r="'+g*.17+'" fill="'+col+'"/>';
 return s;
}
// split a score into systems: two bars a line on phones, four on wider screens
function score(o){
 const per=o.per||(innerWidth<560?2:4),out=[];
 for(let i=0;i<o.bars.length;i+=per)out.push(engrave({...o,bars:o.bars.slice(i,i+per),from:(o.from||1)+i,time:i===0?o.time:null,final:o.final&&i+per>=o.bars.length}));
 return '<div class="au-score">'+out.join('')+'</div>';
}
const cellSvg=(c,beat)=>engrave({bars:[c.d.map(d=>({d}))],perc:true,bare:true,gap:6.5,beat:beat||1,scale:1,aria:c.n});

// ------------------------------------------------------------------ questions from a piece
const keyNorm=t=>' '+String(t||'').toLowerCase().replace(/♭/g,'b').replace(/♯/g,'#').replace(/[-‐–]/g,' ').replace(/\bflat\b/g,'b').replace(/\bsharp\b/g,'#')+' ';
function keysIn(text){const out=[],re=/(?:^|[^a-z#])([a-g])\s*(#|b)?\s*(major|maj|minor|min)\b/g;let m;const t=keyNorm(text);while((m=re.exec(t)))out.push({l:LET.indexOf(m[1].toUpperCase()),a:m[2]==='#'?1:m[2]==='b'?-1:0,minor:m[3].startsWith('min')});return out;}
const norm=s=>' '+String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,'').replace(/[^a-z0-9#\s]/g,' ').replace(/\s+/g,' ')+' ';
const has=(t,w)=>norm(t).includes(' '+norm(w).trim());

function qKey(k,{when='at the start',end=false}={}){
 return {t:'key',q:'Name the key '+when+'. Give the tonality too (major or minor).',m:1,key:k,ms:[k.name+' (1)'],why:end?'The second phrase ends with a perfect cadence onto '+letterName(pitch(k,0))+', and its leading note '+letterName(pitch(k,6))+' is heard on the way: '+k.name+'.':'The key signature has '+(k.sig?Math.abs(k.sig)+' '+(k.sig>0?'sharp':'flat')+(Math.abs(k.sig)>1?'s':''):'no sharps or flats')+', which fits '+k.name+' or its relative '+(k.minor?'major':'minor')+'. The music sounds '+(k.minor?'minor, and the raised 7th ('+letterName(pitch(k,6))+') gives it away':'major, and it settles on '+letterName(pitch(k,0)))+'.'};
}
function qCad(P,which,c){
 const bar=which==='end'?P.bars.length:4,segs=[...P.bars[bar-2].segs,...P.bars[bar-1].segs].slice(-2),k=segs[1].k;
 return {t:'mc',q:'Name the cadence at the '+(which==='end'?'end of the extract':'end of bar 4')+'.',m:1,opts:CAD_IDS.map(x=>CAD[x].name),a:CAD_IDS.indexOf(c),why:segs.map(s=>s.r).join(' – ')+' in '+k.name+'. '+CAD[c].why};
}
function qMetre(M){return {t:'mc',q:'Which time signature fits this music?',m:1,opts:['2/4','3/4','4/4','6/8'],a:['2/4','3/4','4/4','6/8'].indexOf(M.id),why:METRE_WHY[M.id]};}
function qInst(inst,part='the melody'){return {t:'text',q:'Name the instrument that plays '+part+'.',m:1,accept:[INST_ACCEPT[inst]],deny:Object.keys(INST_ACCEPT).filter(x=>x!==inst).flatMap(x=>INST_ACCEPT[x]).filter(w=>!INST_ACCEPT[inst].some(a=>a.includes(w)||w.includes(a))),ms:[INST_ACCEPT[inst][0][0].toUpperCase()+INST_ACCEPT[inst][0].slice(1)+' (1)'],why:INST_WHY[inst]};}
function qStyle(style){const ids=['alberti','block','broken','oompah','sustained'],names=['Alberti bass','Block chords','Broken chords (arpeggios)','“Oom-pah” (bass, then chords)','Sustained chords'];return {t:'mc',q:'Describe the accompaniment.',m:1,opts:names,a:ids.indexOf(style),why:STYLE[style]};}
function qRepeat(P){
 const opts=['Bars 5–6 repeat bars 1–2','Bars 7–8 repeat bars 3–4','Bars 5–8 repeat bars 1–4 exactly','No bars of the melody are repeated'];
 return {t:'mc',q:'Which bars of the melody are repeated?',m:1,opts,a:P.parallel?0:3,why:P.parallel?'The second phrase starts the same way as the first (bars 5–6 = bars 1–2), then ends differently: a question-and-answer pair of phrases.':'The second phrase starts differently from the first, so nothing is repeated exactly.'};
}
// interval between two neighbouring notes of the printed melody (a leap of a 3rd or more)
function qInterval(D,bars,limit=4){
 const flat=[];bars.slice(0,limit).forEach((bar,bi)=>bar.forEach((n,ni)=>{if(!n.rest)flat.push({n,bi,ni});}));
 const all=['Minor 3rd','Major 3rd','Perfect 4th','Augmented 4th','Diminished 5th','Perfect 5th','Minor 6th','Major 6th','Minor 7th','Major 7th','Octave'];
 const pairs=[];for(let i=0;i<flat.length-1;i++){const iv=intervalOf(flat[i].n,flat[i+1].n);if(iv&&iv.n>=3&&all.includes(iv.name))pairs.push([flat[i],flat[i+1],iv]);}
 if(!pairs.length)return null;
 const [x,y,iv]=D.pick(pairs);
 const at=all.indexOf(iv.name);let opts=[iv.name];
 [-1,1,-2,2,3,-3].forEach(d=>{const o=all[at+d];if(o&&opts.length<4&&!opts.includes(o))opts.push(o);});
 opts=D.shuffle(opts);
 return {t:'mc',q:'Name the interval between the notes marked <b class="mk">x</b> and <b class="mk">y</b> in the printed music.',m:1,opts,a:opts.indexOf(iv.name),mark:[x,y],why:letterName(x.n)+' to '+letterName(y.n)+': count the letter names ('+iv.n+') for the number, then the semitones ('+Math.abs(y.n.midi-x.n.midi)+') for the quality.'};
}
// a gap in one bar's rhythm, on beat boundaries, that the cells can make
function rhythmGap(D,P,bars){
 const M=P.metre,cells=cellsFor(M),opts=[];
 bars.forEach((bar,bi)=>{
  if(bi===0)return;
  for(let s=0;s<M.bar-1e-6;s+=M.beat)for(const L of [M.beat,2*M.beat]){
   if(s+L>M.bar+1e-6)continue;
   const inside=bar.filter(n=>n.at>=s-1e-6&&n.at<s+L-1e-6);
   if(!inside.length||!near(inside[0].at,s)||!near(sum(inside.map(n=>n.d)),L))continue;
   const ds=inside.map(n=>n.d);
   if(ds.every(d=>d>=M.beat-1e-6)&&ds.length<2)continue; // a single long note is too easy
   if(!split(ds,cells))continue;
   opts.push({bar:bi,s,L,ds,score:ds.length+(ds.some(d=>d<.5)?2:0)+(ds.some(d=>near(d,.75)||near(d,1.5))?1.5:0)});
  }
 });
 if(!opts.length)return null;
 opts.sort((a,b)=>b.score-a.score);
 return D.pick(opts.slice(0,4));
}
function split(ds,cells){
 if(!ds.length)return [];
 for(const c of cells){if(c.d.length<=ds.length&&c.d.every((d,i)=>near(d,ds[i]))){const r=split(ds.slice(c.d.length),cells);if(r)return [c.id,...r];}}
 return null;
}
function qRhythm(D,P,bars,{m=2}={}){
 const g=rhythmGap(D,P,bars);if(!g)return null;
 const b0=Math.round(g.s/P.metre.beat),nb=Math.round(g.L/P.metre.beat);
 const where=P.metre.beat===1.5?(nb===2?'the whole bar':(b0===0?'the first':'the second')+' beat'):nb===1?'beat '+(b0+1):'beats '+(b0+1)+'–'+(b0+nb);
 return {t:'rhythm',q:'Complete the rhythm of bar '+(g.bar+1)+' ('+where+'), where the box is. Tap the note values in order.',m,bar:g.bar,s:g.s,L:g.L,ans:g.ds,cells:cellsFor(P.metre).filter(c=>sum(c.d)<=g.L+1e-6).map(c=>c.id),ms:['All correct ('+m+')',m>1?'One beat wrong ('+(m-1)+')':''].filter(Boolean),why:'The rhythm is '+split(g.ds,cellsFor(P.metre)).map(id=>cellsFor(P.metre).find(c=>c.id===id).n).join(', then ')+'.'};
}
// missing notes: three or four neighbouring notes of one bar (pitches hidden, rhythm shown)
function qNotes(D,P,bars,{m=3}={}){
 const cand=[];
 bars.forEach((bar,bi)=>{if(bi===0)return;for(let i=0;i+2<bar.length;i++){const n=Math.min(bar.length-i,D.pick([3,4]));if(n>=3)cand.push({bar:bi,from:i,n});}});
 if(!cand.length)return null;
 const c=D.pick(cand),ans=bars[c.bar].slice(c.from,c.from+c.n).map(n=>n.midi);
 return {t:'notes',q:'Fill in the '+c.n+' missing notes in bar '+(c.bar+1)+'. Tap a gap, then a key. The rhythm is printed for you.',m,bar:c.bar,from:c.from,n:c.n,ans,ms:c.n===m?['One mark for each correct note']:['All '+c.n+' correct ('+m+')','Fewer correct: part marks'],why:'The notes are '+bars[c.bar].slice(c.from,c.from+c.n).map(letterName).join(', ')+'. Hear the shape first (step or leap, up or down), then count the steps from the note before.'};
}
const DEVICES={
 sequence:{name:'Sequence',accept:[['sequence','sequential','repeated higher','repeated lower','repeated at a higher','repeated at a lower','higher each time','lower each time','at a different pitch']],why:'A sequence repeats a short idea straight away at a higher or lower pitch.'},
 ostinato:{name:'Ostinato',accept:[['ostinato','riff','ground bass','repeated pattern','repeating pattern','repeated figure','repeating figure']],why:'An ostinato is a short pattern repeated over and over, here in the bass.'},
 pedal:{name:'Pedal',accept:[['pedal','held note','held bass','sustained note','sustained bass','repeated bass note','same bass note','same note in the bass']],why:'A pedal is one note held (or repeated) in the bass while the chords above it change.'},
 imitation:{name:'Imitation',accept:[['imitation','imitat','canon','round']],why:'In imitation one part copies another a little later. When the copy is exact all the way, it is a canon.'}
};
function qDevice(dev,where){
 return {t:'text',q:'Name the musical device used '+where+'.',m:1,accept:DEVICES[dev].accept,deny:Object.keys(DEVICES).filter(x=>x!==dev).flatMap(x=>[x==='imitation'?'imitat':x==='sequence'?'sequen':x,...(x==='imitation'?['canon']:[])]),hint:dev==='pedal'?'drone':null,ms:[DEVICES[dev].name+' (1)'],why:DEVICES[dev].why};
}
function qTexture(kind){
 const opts=['Monophonic','Homophonic (melody and accompaniment)','Polyphonic (contrapuntal)','Heterophonic'],why={0:'One line on its own.',1:'A tune with chords or an accompaniment under it.',2:'Two or more independent lines at once, here one imitating the other.',3:'Two parts play the same tune, one of them decorating it.'};
 return {t:'mc',q:'Which word best describes the texture?',m:1,opts,a:kind,why:why[kind]};
}
function qTempo(kind){const ids=['steady','rall','accel'],opts=['It stays steady','It slows down at the end (rallentando)','It gets faster (accelerando)'];return {t:'mc',q:'What happens to the tempo?',m:1,opts,a:ids.indexOf(kind),why:{steady:'The beat stays the same speed all the way through.',rall:'The last two bars slow down: a rallentando (rall.), often used to signal the end.',accel:'The beat keeps getting quicker: an accelerando (accel.).'}[kind]};}
function qDyn(kind){const ids=['steady','cresc','dim','terraced'],opts=['They stay about the same','They get gradually louder (crescendo)','They get gradually quieter (diminuendo)','A sudden change from loud to soft (terraced dynamics)'];return {t:'mc',q:'Describe the dynamics.',m:1,opts,a:ids.indexOf(kind),why:{steady:'There is no real change in loudness.',cresc:'The music grows louder bit by bit: a crescendo.',dim:'The music fades bit by bit: a diminuendo (decrescendo).',terraced:'Loud, then suddenly soft like an echo, with no gradual change between: terraced dynamics, typical of Baroque music.'}[kind]};}
function qModRel(P){
 const h=P.home,ids=h.minor?['relative','dominant','none']:['dominant','subdominant','relative','none'];
 const label=id=>id==='none'?'It stays in '+h.name:RELS[id](h)?RELS[id](h).name+', the '+(id==='relative'?'relative '+(h.minor?'major':'minor'):id):null;
 const list=ids.map(id=>[id,label(id)]).filter(x=>x[1]);
 return {t:'mc',q:'The music starts in '+h.name+'. Where does the second phrase (bars 5–8) go?',m:1,opts:list.map(x=>x[1]),a:list.findIndex(x=>x[0]===P.kind),why:P.kind==='none'?'Bars 5–8 stay in '+h.name+' and end with a perfect cadence in the same key.':'Bars 5–8 move to '+P.nk.name+': listen for the new leading note ('+letterName(pitch(P.nk,6))+') and the perfect cadence that confirms the new key.'};
}

// ------------------------------------------------------------------ the pieces behind each question set
const MEL_INSTS=['flute','violin','clarinet','trumpet'];
function printed(P,bars,o={}){return {bars,sig:P.home.sig,time:o.noTime?null:P.metre.id,beat:P.metre.beat,final:o.final};}
// one complete exam-style extract: about ten marks, 3–4 hearings, printed music for bars 1–4
const SCEN={
 classical(D){
  const P=period(D,{}),inst=D.pick(MEL_INSTS),style=P.metre.id==='6/8'?D.pick(['broken','block','oompah']):D.pick(['alberti','block','broken','oompah']),bpm=P.metre.id==='6/8'?D.int(56,72):D.int(84,116);
  const ev=toSeconds([...melodyEvents(P.tune,P.metre,inst),...accomp(P,style,'piano')],P,{bpm});
  const qs=[qInst(inst),qMetre(P.metre)];
  const gapQ=D.chance(.5)?qRhythm(D,P,P.tune.slice(0,4)):qNotes(D,P,P.tune.slice(0,4));
  if(gapQ)qs.push(gapQ);
  qs.push(qKey(P.home),qCad(P,'4',P.c1),qCad(P,'end',P.c2),qStyle(style),qRepeat(P));
  return {ctx:'A short piece in Classical style for a melody instrument and piano.',P,ev,qs,plays:4,print:printed(P,P.tune.slice(0,4),{noTime:true}),
   about:'Melody: '+inst+'. Accompaniment: piano ('+STYLE[style].split(':')[0].toLowerCase()+'). '+P.metre.id+', '+P.home.name+'. Chords: '+chordList(P.plan)+'.'};
 },
 baroque(D){
  const P=modulating(D,{}),inst=D.pick(['violin','flute','trumpet']),bpm=D.int(76,104),dyn=D.pick(['terraced','terraced','steady']);
  const ev=toSeconds([...melodyEvents(P.tune,P.metre,inst),...accomp(P,'block','harpsichord','cello')],P,{bpm,dyn});
  const qs=[qKey(P.home),qModRel(P)];
  if(P.kind!=='none')qs.push({...qKey(P.nk,{when:'at the end (bar 8)',end:true})});
  qs.push(qCad(P,'end','perfect'));
  const iv=qInterval(D,P.tune);if(iv)qs.push(iv);
  const gapQ=D.chance(.5)?qNotes(D,P,P.tune.slice(0,4),{m:3}):qRhythm(D,P,P.tune.slice(0,4));if(gapQ)qs.push(gapQ);
  qs.push(qDyn(dyn),qInst('harpsichord','the chords in the accompaniment'));
  return {ctx:'A short piece in Baroque style for a melody instrument and continuo.',P,ev,qs,plays:4,print:printed(P,P.tune.slice(0,4)),
   about:'Melody: '+inst+'. Continuo: harpsichord chords and a cello bass. Starts in '+P.home.name+(P.kind==='none'?' and stays there':' and moves to '+P.nk.name)+'. Chords: '+chordList(P.plan)+'.'};
 },
 device(D){
  const dev=D.pick(['sequence','ostinato','pedal','imitation']);
  const X=DEVICE_PIECE[dev](D),P=X.P,tempo=D.pick(['steady','rall','rall','accel']);
  const ev=toSeconds(X.ev,P,{bpm:X.bpm,tempo,dyn:X.dyn||'steady'});
  const qs=[qDevice(dev,X.where),...X.extra(D),qTexture(dev==='imitation'?2:1),qTempo(tempo)];
  const gapQ=qRhythm(D,P,X.printBars)||qNotes(D,P,X.printBars);if(gapQ)qs.push(gapQ);
  qs.push(qInst(X.inst));
  return {ctx:X.ctx,P,ev,qs,plays:3,print:printed(P,X.printBars),about:X.about};
 },
 differ(D){
  const P=period(D,{metre:D.pick(['2/4','3/4','4/4']),plain:true}),inst=D.pick(MEL_INSTS),style=D.pick(['block','broken','sustained','alberti']),bpm=D.int(80,104),dyn=D.pick(['steady','cresc','dim']);
  const ch=alter(D,P,P.tune.slice(0,4));
  const heard=P.tune.map((b,i)=>i===ch.bar?ch.notes:b);
  const ev=toSeconds([...melodyEvents(heard,P.metre,inst),...accomp(P,style,'piano')],P,{bpm,dyn});
  const qs=[{t:'bar',q:'One bar of the printed melody (bars 1–4) is different from what you hear. Tap that bar.',m:1,a:ch.bar+1,why:'Bar '+(ch.bar+1)+': '+ch.what},
   {t:'mc',q:'What is different in that bar?',m:1,opts:['Some notes are higher than printed','Some notes are lower than printed','The rhythm is different'],a:['up','down','rhythm'].indexOf(ch.kind),why:ch.what}];
  qs.push(qKey(P.home),qCad(P,'end',P.c2),qInst(inst));
  const iv=qInterval(D,P.tune);if(iv)qs.push(iv);
  qs.push(qDyn(dyn));
  return {ctx:'A short melody with piano accompaniment. The printed music shows the melody of bars 1–4.',P,ev,qs,plays:4,print:printed(P,P.tune.slice(0,4)),
   about:'Melody: '+inst+'. '+P.home.name+', '+P.metre.id+'. Bar '+(ch.bar+1)+' was played differently: '+ch.what};
 }
};
// change one bar (not bar 1): move one or two notes by a step or a third, or rearrange the rhythm
function alter(D,P,bars){
 for(let tries=0;tries<30;tries++){
  const bi=D.int(1,bars.length-1),bar=bars[bi],kind=D.pick(['up','down','rhythm']);
  if(kind==='rhythm'){
   const ds=bar.map(n=>n.d),perm=D.shuffle(ds);
   if(perm.every((d,i)=>near(d,ds[i]))||bar.length<3)continue;
   let at=0;const notes=bar.map((n,i)=>{const x={...n,d:perm[i],at};at+=perm[i];return x;});
   return {bar:bi,kind,notes,what:'the same notes in a different rhythm ('+perm.map(dName).join(', ')+' instead of '+ds.map(dName).join(', ')+').'};
  }
  const idx=D.shuffle(bar.map((_,i)=>i)).slice(0,D.pick([1,2])).sort((a,b)=>a-b),by=kind==='up'?D.pick([1,2]):-D.pick([1,2]);
  const notes=bar.map((n,i)=>idx.includes(i)?{...n,...pitch(n.k,n.deg+by,0),deg:n.deg+by}:n);
  if(notes.some(n=>n.midi<60||n.midi>84))continue;
  return {bar:bi,kind,notes,what:(idx.length>1?'notes '+idx.map(i=>i+1).join(' and '):'note '+(idx[0]+1))+' of the bar '+(idx.length>1?'are':'is')+' played '+(kind==='up'?'higher':'lower')+' than printed ('+idx.map(i=>letterName(notes[i])+' instead of '+letterName(bar[i])).join('; ')+').'};
 }
 const bar=bars[1];return {bar:1,kind:'up',notes:bar.map((n,i)=>i===0?{...n,...pitch(n.k,n.deg+2,0),deg:n.deg+2}:n),what:'the first note is played higher than printed.'};
}
const dName=d=>({.25:'semiquaver',.5:'quaver',.75:'dotted quaver',1:'crotchet',1.5:'dotted crotchet',2:'minim',3:'dotted minim',4:'semibreve'})[d]||d+' beats';
// the four device pieces
const DEVICE_PIECE={
 sequence(D){
  const home=KEY[D.pick(['C','G','D','F','Bb','Eb'])],metre=METRES[D.pick(['2/4','3/4','4/4'])],down=D.chance(.5);
  const raw=down?[['I'],['vi'],['ii','V'],['I'],['IV'],['iii'],['ii'],['V7','I']]:[['I'],['ii'],['iii'],['IV','V'],['I'],['vi'],['V7'],['I']];
  const plan=inKey(raw,home),P={home,metre,plan,bars:harmony(plan,home,metre),len:8};
  const seqBars=down?[4,5,6]:[0,1,2],shift=down?-1:1;
  P.tune=tune(D,P,{seq:{bars:seqBars,shift},ends:{3:'open',7:'tonic'},rhythms:{[seqBars[0]]:D.pick(metre.body.filter(r=>r.length>=3))}});
  const inst=D.pick(MEL_INSTS),style=D.pick(['block','broken','sustained']);
  return {P,inst,bpm:D.int(84,112),where:'in the melody in bars '+(seqBars[0]+1)+'–'+(seqBars[2]+1),printBars:P.tune.slice(0,4),ctx:'A short piece for a melody instrument and piano.',
   ev:[...melodyEvents(P.tune,metre,inst),...accomp(P,style,'piano')],
   extra:()=>[{t:'mc',q:'In which direction does the idea move in bars '+(seqBars[0]+1)+'–'+(seqBars[2]+1)+'?',m:1,opts:['Higher each time (ascending)','Lower each time (descending)','It stays at the same pitch'],a:down?1:0,why:'Each bar starts one step '+(down?'lower':'higher')+' than the one before.'}],
   about:'A '+(down?'descending':'ascending')+' sequence in bars '+(seqBars[0]+1)+'–'+(seqBars[2]+1)+', '+home.name+'. Chords: '+chordList(plan)+'.'};
 },
 ostinato(D){
  const home=KEY[D.pick(['C','G','D','a','e','d','g'])],mid=D.pick(['4/4','3/4','6/8']),metre=METRES[mid];
  const RIFFS={'4/4':[[[0,1],[4,.5],[5,.5],[4,1],[2,1]],[[0,.5],[0,.5],[2,.5],[4,.5],[5,.5],[4,.5],[2,.5],[1,.5]],[[0,1.5],[4,.5],[7,1],[4,1]]],'3/4':[[[0,1],[4,.5],[2,.5],[4,1]],[[0,.5],[2,.5],[4,1],[2,1]]],'6/8':[[[0,1],[4,.5],[2,1],[4,.5]],[[0,.5],[2,.5],[4,.5],[7,1.5]]]};
  const riff=D.pick(RIFFS[mid]),n=8;
  const plan=Array.from({length:n},()=>['I']),hp=inKey(plan,home),P={home,metre,plan:hp,bars:harmony(hp,home,metre),len:n};
  P.tune=tune(D,P,{ends:{7:'tonic'}});
  const binst=D.pick(['cello','guitar','piano']),inst=D.pick(['flute','violin','clarinet']);
  const ev=[];for(let b=0;b<n;b++){let at=0;riff.forEach(([d,len])=>{ev.push({b:b*metre.bar+at,midi:pitch(home,d-7).midi-(binst==='cello'?12:0),d:len,inst:binst,v:.42});at+=len;});}
  // the melody enters in bar 2, over the repeating bass
  P.tune[0]=[{rest:true,whole:true,d:metre.bar,at:0,k:home,r:'I'}];const mel=P.tune;
  return {P,inst,bpm:mid==='6/8'?D.int(54,66):D.int(84,108),where:'in the bass part',printBars:P.tune.slice(0,4),ctx:'A short piece for two instruments.',
   ev:[...melodyEvents(mel,metre,inst),...ev],
   extra:()=>[{t:'mc',q:'What does the bass part do at the very start?',m:1,opts:['It plays its pattern on its own before the melody enters','It holds one long note','It enters after the melody','It copies the melody'],a:0,why:'Bar 1 is the bass pattern alone; the melody joins in bar 2 while the pattern keeps repeating.'}],
   about:'A one-bar ostinato in the bass ('+binst+'), repeated eight times under a '+inst+' melody, '+home.name+'. The harmony stays on the tonic chord.'};
 },
 pedal(D){
  const home=KEY[D.pick(['C','G','D','F','a','e','d'])],metre=METRES[D.pick(['3/4','4/4','4/4'])],dom=D.chance(.4);
  const raw=dom?[['I'],['V'],['I'],['V7'],['I'],['ii','V'],['V7'],['I']]:[['I'],['IV'],['V7'],['I'],['vi'],['IV'],['V7'],['I']];
  const hp=inKey(raw,home),P={home,metre,plan:hp,bars:harmony(hp,home,metre),len:8};
  P.tune=tune(D,P,{ends:{3:'open',7:'tonic'}});
  const inst=D.pick(MEL_INSTS),pd=pitch(home,dom?-10:-14).midi,ev=[];
  for(let b=0;b<8;b++){ev.push({b:b*metre.bar,midi:pd,d:metre.bar,inst:'cello',v:.42});P.bars[b].segs.forEach(seg=>ev.push({b:b*metre.bar+seg.at,midi:upper(seg,55),d:seg.len,inst:'piano',v:.27}));}
  return {P,inst,bpm:D.int(72,100),where:'in the bass (cello) part',printBars:P.tune.slice(0,4),ctx:'A short piece for a melody instrument, piano and cello.',
   ev:[...melodyEvents(P.tune,metre,inst),...ev],
   extra:()=>[{t:'mc',q:'Which note of the scale does the cello hold?',m:1,opts:['The tonic (1st note)','The dominant (5th note)','The subdominant (4th note)','The leading note (7th note)'],a:dom?1:0,why:'The held note is '+letterName(pitch(home,dom?4:0))+', the '+(dom?'dominant':'tonic')+' of '+home.name+'.'}],
   about:'A '+(dom?'dominant':'tonic')+' pedal on '+letterName(pitch(home,dom?4:0))+' in the cello under changing chords ('+chordList(hp)+'), '+home.name+'.'};
 },
 imitation(D){
  const home=KEY[D.pick(['C','G','D','F','a','e','d','g'])],metre=METRES[D.pick(['4/4','3/4'])];
  const pat=metre.bar===4?['I','V']:['I','V'];
  const raw=[pat,pat,pat,pat,pat,['I']],hp=inKey(raw,home),P={home,metre,plan:hp,bars:harmony(hp,home,metre),len:6};
  P.tune=tune(D,P,{ends:{5:'tonic'},win:[0,8]});
  const pair=D.pick([['violin','cello'],['clarinet','cello'],['violin','viola'],['flute','cello']]),[i1,i2]=pair;
  const lower=P.tune.slice(0,4).map(bar=>bar.map(n=>({...n})));
  const ev=[...melodyEvents(P.tune,metre,i1)];
  lower.forEach((bar,b)=>bar.forEach(n=>ev.push({b:(b+1)*metre.bar+n.at,midi:n.midi-12,d:n.d,inst:i2,v:.5})));
  ev.push({b:5*metre.bar,midi:pitch(home,-7).midi,d:metre.bar,inst:i2,v:.5});
  return {P,inst:i1,bpm:D.int(76,100),where:'when the second instrument enters in bar 2',printBars:P.tune.slice(0,4),ctx:'A short piece for two instruments.',ev,
   extra:()=>[qInst(i2,'the second part, which enters in bar 2')],
   about:'The '+i2+' copies the '+i1+'’s melody exactly, one bar later and an octave lower: a canon (strict imitation) over '+home.name+'.'};
 }
};

// ------------------------------------------------------------------ the drills (one skill at a time)
const DRILL={
 rhythm(D){
  const metre=METRES[D.pick(['2/4','3/4','4/4','4/4','6/8'])],home=KEY[D.pick(['C','G','F','D','a'])];
  const plan=inKey([['I'],['IV'],['V'],['I']],home),P={home,metre,plan,bars:harmony(plan,home,metre),len:4};
  P.tune=tune(D,P,{ends:{3:'tonic'}});
  const q=qRhythm(D,P,P.tune.slice(0,3),{m:1});if(!q)return null;
  const bpm=metre.beat===1.5?D.int(50,62):D.int(72,88),ci=countIn(metre,bpm);
  return {intro:'One bar of clicks counts you in, then a four-bar melody.',P,ev:[...ci.ev,...shiftEv(toSeconds([...melodyEvents(P.tune,metre,'piano',.6),...accomp(P,'sustained','piano')],P,{bpm,dyn:'soft'}),ci.len)],qs:[q],print:printed(P,P.tune,{final:true})};
 },
 melody(D){
  const metre=METRES[D.pick(['2/4','3/4','4/4'])],home=KEY[D.pick(['C','G','F','D','a','e'])];
  const plan=inKey(D.pick([[['I'],['IV'],['V'],['I']],[['I'],['V'],['V'],['I']],[['I'],['vi'],['V'],['I']]]),home),P={home,metre,plan,bars:harmony(plan,home,metre),len:4};
  P.tune=tune(D,P,{ends:{3:'tonic'},plain:true});
  const q=qNotes(D,P,P.tune.slice(0,3),{m:3});if(!q)return null;
  return {intro:'A four-bar melody, played with soft chords.',P,ev:toSeconds([...melodyEvents(P.tune,metre,'piano',.62),...accomp(P,'sustained','piano')],P,{bpm:D.int(66,84),dyn:'soft'}),qs:[q],print:printed(P,P.tune,{final:true})};
 },
 differ(D){
  const X=SCEN.differ(D);return {intro:'A melody with piano. Follow the printed music as you listen.',P:X.P,ev:X.ev,qs:X.qs.slice(0,2),print:X.print};
 },
 cadence(D){
  const c=D.pick(CAD_IDS),P=period(D,{c2:c,c1:D.pick(['imperfect','perfect'])}),inst=D.pick(MEL_INSTS),style=D.pick(['block','alberti','sustained','broken']);
  return {intro:'Eight bars: two phrases. Listen to how each one ends.',P,ev:toSeconds([...melodyEvents(P.tune,P.metre,inst),...accomp(P,style,'piano')],P,{bpm:D.int(84,108)}),qs:[qCad(P,'4',P.c1),qCad(P,'end',c)]};
 },
 keys(D){
  const P=modulating(D,{}),inst=D.pick(MEL_INSTS);
  const qs=[qModRel(P)];if(P.kind!=='none')qs.push(qKey(P.nk,{when:'at the end',end:true}));
  return {intro:'Eight bars. The first phrase sets up the home key; listen for what happens in the second.',P,ev:toSeconds([...melodyEvents(P.tune,P.metre,inst),...accomp(P,'block','piano')],P,{bpm:D.int(80,104)}),qs};
 },
 devices(D){
  const dev=D.pick(['sequence','ostinato','pedal','imitation']),X=DEVICE_PIECE[dev](D);
  return {intro:'Listen for one musical device. Name it in a word or two.',P:X.P,ev:toSeconds(X.ev,X.P,{bpm:X.bpm}),qs:[qDevice(dev,X.where),...X.extra(D)]};
 },
 metre(D){
  const P=period(D,{}),inst=D.pick(MEL_INSTS),style=P.metre.id==='6/8'?'broken':D.pick(['oompah','alberti','block','broken']);
  return {intro:'Eight bars. Tap your foot: how many beats in a bar, and does each beat split into two or three?',P,ev:toSeconds([...melodyEvents(P.tune,P.metre,inst),...accomp(P,style,'piano')],P,{bpm:P.metre.id==='6/8'?D.int(54,66):D.int(88,112)}),qs:[qMetre(P.metre)]};
 },
 tempo(D){
  const P=period(D,{}),inst=D.pick(MEL_INSTS),tempo=D.pick(['steady','rall','accel']),dyn=D.pick(['steady','cresc','dim','terraced']);
  return {intro:'Eight bars. Keep tapping the beat: does it stay with you? And how loud is it as it goes on?',P,ev:toSeconds([...melodyEvents(P.tune,P.metre,inst),...accomp(P,'block','piano')],P,{bpm:D.int(88,108),tempo,dyn}),qs:[qTempo(tempo),qDyn(dyn)]};
 },
 accomp(D){
  const P=period(D,{metre:D.pick(['2/4','3/4','4/4'])}),inst=D.pick(MEL_INSTS),style=D.pick(Object.keys(STYLE));
  return {intro:'Eight bars. Listen under the melody: what is the piano doing?',P,ev:toSeconds([...melodyEvents(P.tune,P.metre,inst),...accomp(P,style,'piano')],P,{bpm:D.int(84,104)}),qs:[qStyle(style),qInst(inst)]};
 }
};
const DRILLS={rhythm:['Complete the rhythm','Fill in a missing beat from the note values you hear'],melody:['Missing notes','Put the notes you hear on the stave'],differ:['Spot the difference','Which printed bar is not what you hear?'],cadence:['Cadences in a phrase','Phrase endings inside real music'],keys:['Keys and modulation','Where does the second phrase go?'],devices:['Devices','Sequence, ostinato, pedal, imitation'],metre:['Time signatures','2/4, 3/4, 4/4 or 6/8 in a piece'],tempo:['Tempo and dynamics','What changes as the music goes on?'],accomp:['Accompaniments','Alberti bass, block or broken chords, oom-pah']};

// ------------------------------------------------------------------ marking
function mark(q,v){
 if(q.t==='mc')return v===q.a?q.m:0;
 if(q.t==='bar')return v===q.a?q.m:0;
 if(q.t==='key'){const ks=keysIn(v);return ks.length&&ks.every(k=>k.l===q.key.l&&k.a===q.key.a&&k.minor===q.key.minor)?q.m:0;}
 if(q.t==='text'){
  if(!String(v||'').trim())return 0;
  if((q.deny||[]).some(w=>has(v,w)))return 0; // a list of guesses scores nothing, as in a mark scheme
  return Math.min(q.m,q.accept.filter(g=>g.some(w=>has(v,w))).length);
 }
 if(q.t==='rhythm'){
  const got=flatCells(v);if(!got.length)return 0;
  if(got.length===q.ans.length&&got.every((d,i)=>near(d,q.ans[i])))return q.m;
  if(q.m<2||!near(sum(got),q.L))return 0;
  // one beat wrong loses one mark
  const on=ds=>{const s=[];let at=0;ds.forEach(d=>{s.push(at);at+=d;});return s;};
  const a=on(q.ans),b=on(got),beats=Math.round(q.L/(q.beat||1));let wrong=0;
  for(let i=0;i<beats;i++){const lo=i*(q.beat||1),hi=lo+(q.beat||1),A=a.filter(x=>x>=lo-1e-6&&x<hi-1e-6),B=b.filter(x=>x>=lo-1e-6&&x<hi-1e-6);if(A.length!==B.length||A.some((x,j)=>!near(x,B[j])))wrong++;}
  return Math.max(0,q.m-wrong);
 }
 if(q.t==='notes'){const v2=v||[],right=q.ans.filter((m,i)=>v2[i]===m).length;return right===q.n?q.m:Math.floor(right*q.m/q.n);}
 return 0;
}
const CELL_BY={};Object.values(CELLS).flat().forEach(c=>CELL_BY[c.id]=c);
const flatCells=ids=>(ids||[]).flatMap(id=>CELL_BY[id].d);
function answerText(q,v){
 if(v==null||v===''||(Array.isArray(v)&&!v.length))return '—';
 if(q.t==='mc')return q.opts[v];
 if(q.t==='bar')return 'Bar '+v;
 if(q.t==='rhythm')return v.map(id=>CELL_BY[id].n).join(', ');
 if(q.t==='notes')return v.map(m=>m==null?'?':letterName(spellIn(q.k,m))).join(', ');
 return String(v);
}
function rightText(q){
 if(q.t==='mc')return q.opts[q.a];
 if(q.t==='bar')return 'Bar '+q.a;
 if(q.t==='key')return q.key.name;
 if(q.t==='rhythm')return split(q.ans,cellsFor({beat:q.beat||1})).map(id=>CELL_BY[id].n).join(', ');
 if(q.t==='notes')return q.ans.map(m=>letterName(spellIn(q.k,m))).join(', ');
 return (q.ms||[]).join(' ');
}

// ------------------------------------------------------------------ storage
const KEY_STORE='score-room-aural';
function load(){try{const v=JSON.parse(localStorage.getItem(KEY_STORE));return v&&typeof v==='object'?{x:v.x||[],d:v.d||{}}:{x:[],d:{}};}catch{return {x:[],d:{}};}}
function save(v){try{localStorage.setItem(KEY_STORE,JSON.stringify(v));}catch{}}

// ------------------------------------------------------------------ the page
let S=null; // the open set: {kind:'x'|'drill', id, seed, set, ans, plays, marked, sel}
const newSeed=()=>1+Math.floor(Math.random()*99998);
function build(kind,id,seed){
 // every builder can, rarely, find no gap to ask about; step to the next seed until one works
 for(let s=seed,i=0;i<20;i++,s++){
  const D=dice(s*7919+(kind==='x'?11:id.length*131));
  let set=null;
  try{set=kind==='x'?SCEN[D.pick(Object.keys(SCEN))](D):DRILL[id](D);}catch(e){if(i===19)throw e;}
  if(set&&set.qs.every(Boolean)){set.qs.forEach(q=>{q.k=set.P.home;q.beat=set.P.metre.beat;});return {set,seed:s};}
 }
 return null;
}
function home(){
 const st=load(),n=st.x.length,avg=n?Math.round(100*sum(st.x.map(x=>x.got))/sum(st.x.map(x=>x.max))):0;
 return '<article class="inner sr-page au"><section class="au-hero"><div><p class="eyebrow">Paper 1 · Listening</p><h1>Listening workshop</h1><p class="lede">Every piece here is new music written by your browser, so there is always another to hear. Answer the way Paper 1 asks: complete the rhythm, fill in missing notes, spot the bar that differs, and name what you hear in words.</p></div>'+
  '<a class="au-start" href="#aural.x'+newSeed()+'"><span class="kicker">Exam-style extract</span><strong>Start a new extract</strong><small>About ten marks · 3 or 4 hearings · printed music · marked with a mark scheme</small>'+(n?'<em>'+n+' marked · '+avg+'% on average</em>':'')+'<span class="au-go">Start →</span></a></section>'+
  '<section class="au-drills"><h2>Practise one skill</h2><p class="small muted">Unlimited hearings. A new piece every time.</p><ol>'+Object.entries(DRILLS).map(([id,[t,sub]],i)=>{const r=st.d[id];return '<li><a href="#aural.'+id+'"><span class="n">'+(i+1)+'</span><span><strong>'+t+'</strong><small>'+sub+'</small>'+(r&&r.a?'<em>'+r.r+' of '+r.a+' right'+(r.best>1?' · best run '+r.best:'')+'</em>':'')+'</span></a></li>';}).join('')+'</ol></section>'+
  (n?'<section class="au-hist"><h2>Your recent extracts</h2><ol>'+st.x.slice(0,8).map(x=>'<li><a href="#aural.x'+x.n+'">Extract '+x.n+'</a><span>'+x.got+' / '+x.max+'</span></li>').join('')+'</ol></section>':'')+
  '<p class="small muted au-note">The music and questions are original, written for this site in the style of Paper 1; they are not Cambridge questions. Sounds are recorded instruments, or a plain synthesised tone when a recording cannot load. For real recordings, try <a href="#listening">Listening practice</a>.</p></article>';
}
function view(kind,id,seed){
 const got=build(kind,id,seed);
 if(!got)return '<article class="inner sr-page"><p>This one could not be made. <a href="#aural">Back to the workshop</a></p></article>';
 S={kind,id,seed:got.seed,set:got.set,ans:{},plays:0,marked:false,sel:{}};
 const x=S.set,total=sum(x.qs.map(q=>q.m)),title=kind==='x'?'Extract '+S.seed:DRILLS[id][0];
 const side=kind==='x'?'':'<nav class="au-side" aria-label="Skills">'+Object.entries(DRILLS).map(([d,[t]])=>'<a href="#aural.'+d+'"'+(d===id?' aria-current="page"':'')+'>'+t+'</a>').join('')+'</nav>';
 return '<article class="inner sr-page au au-set'+(kind==='x'?' is-x':'')+'"><div class="au-head"><p class="eyebrow">'+(kind==='x'?'Exam-style extract':'Listening workshop · one skill')+'</p><h1>'+title+'</h1></div><div class="au-grid">'+side+'<div class="au-main">'+
  '<section class="au-deck"><div class="au-deck-text"><p class="au-ctx">'+(kind==='x'?esc(x.ctx):esc(x.intro))+'</p><p class="small">'+total+' mark'+(total===1?'':'s')+(kind==='x'?' · played up to '+x.plays+' times':' · play it as often as you like')+'</p></div>'+
  '<button type="button" class="sr-play au-play" id="au-play" aria-label="Play the extract"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></button>'+
  (kind==='x'?'<div class="au-hear" aria-label="Hearings used">'+Array.from({length:x.plays},()=>'<i></i>').join('')+'</div>':'')+'<p class="au-status small" id="au-status" role="status"></p></section>'+
  (x.print?'<section class="au-insert"><p class="kicker">Printed music</p><div id="au-print"></div></section>':'')+
  '<ol class="au-qs">'+x.qs.map((q,i)=>qHTML(q,i)).join('')+'</ol>'+
  '<div class="au-foot" id="au-foot"><button type="button" class="btn" id="au-mark">'+(kind==='x'?'Finish and mark':'Check')+'</button></div><div id="au-result"></div></div></div></article>';
}
function qHTML(q,i){
 const head='<div class="au-q-head"><span class="au-q-n">'+String.fromCharCode(97+i)+'</span><p>'+q.q+'</p><span class="au-q-m">['+q.m+']</span></div>';
 let body='';
 if(q.t==='mc')body='<div class="au-opts" role="group">'+q.opts.map((o,j)=>'<button type="button" data-opt="'+j+'" aria-pressed="false">'+o+'</button>').join('')+'</div>';
 else if(q.t==='text'||q.t==='key')body='<input type="text" class="au-text" autocomplete="off" spellcheck="false" aria-label="Your answer" placeholder="'+(q.t==='key'?'For example: D minor':'A word or two')+'">';
 else if(q.t==='bar')body='<p class="small muted">Tap a bar in the printed music above, or choose here:</p><div class="au-opts au-bars" role="group">'+[1,2,3,4].map(n=>'<button type="button" data-barpick="'+n+'" aria-pressed="false">Bar '+n+'</button>').join('')+'</div>';
 else if(q.t==='rhythm')body='<div class="au-work" data-work="'+i+'"></div><div class="au-cells" role="group" aria-label="Note values">'+q.cells.map(id=>'<button type="button" data-cell="'+id+'" title="'+CELL_BY[id].n+'" aria-label="'+CELL_BY[id].n+'">'+cellSvg(CELL_BY[id],q.beat)+'</button>').join('')+'<button type="button" class="secondary au-undo" data-undo>Undo</button></div>';
 else if(q.t==='notes')body='<div class="au-work" data-work="'+i+'"></div><div class="au-kb" data-kb="'+i+'"></div><p class="small muted au-read" data-read="'+i+'"></p>';
 return '<li class="au-q" data-q="'+i+'">'+head+body+'<div class="au-fb" data-fb="'+i+'"></div></li>';
}
// the bars a rhythm or notes question works on, with the student's answer in place
function workBars(q,v,show){
 const P=S.set.P,bar=S.set.P.tune[q.bar];
 if(q.t==='rhythm'){
  const before=bar.filter(n=>n.at<q.s-1e-6),after=bar.filter(n=>n.at>=q.s+q.L-1e-6),mine=flatCells(v||[]),left=q.L-sum(mine);
  const col=show==null?'var(--accent)':show?'var(--good)':'var(--bad)';
  const mid=[...mine.map(d=>({d,step:34,midi:0,col})),...(left>1e-6?[{d:left,box:true,label:'?'}]:[])];
  let at=0;const out=[...before,...mid,...after].map(n=>{const x={...n,at};at+=n.d;return x;});
  let svg=engrave({bars:[out],beat:P.metre.beat,from:q.bar+1,perc:true,scale:1.9,aria:'Bar '+(q.bar+1)+' rhythm'});
  if(show===false)svg+='<p class="small au-cap">The answer:</p>'+engrave({bars:[bar.map(n=>({...n,col:n.at>=q.s-1e-6&&n.at<q.s+q.L-1e-6?'var(--good)':null}))],beat:P.metre.beat,from:q.bar+1,perc:true,scale:1.9});
  return svg;
 }
 const sel=S.sel[q.idx]??0,ans=v||[];
 const notes=bar.map((n,j)=>{
  const k=j-q.from;if(k<0||k>=q.n)return n;
  const m=ans[k];const p=m==null?{midi:null}:spellIn(P.home,m);
  const col=show==null?'var(--accent)':m===q.ans[k]?'var(--good)':'var(--bad)';
  return {...n,...p,miss:true,slot:show==null?k:null,sel:show==null&&k===sel,col};
 });
 let svg=engrave({bars:[notes],sig:P.home.sig,beat:P.metre.beat,from:q.bar+1,scale:1.7,aria:'Bar '+(q.bar+1)+' with missing notes'});
 if(show!=null&&ans.some((m,k)=>m!==q.ans[k]))svg+='<p class="small au-cap">The answer:</p>'+engrave({bars:[bar.map((n,j)=>j>=q.from&&j<q.from+q.n?{...n,col:'var(--good)'}:n)],sig:P.home.sig,beat:P.metre.beat,from:q.bar+1,scale:1.7});
 return svg;
}
function drawPrint(){
 const host=document.querySelector('#au-print');if(!host||!S.set.print)return;
 const pr=S.set.print,qs=S.set.qs;
 const bars=pr.bars.map((bar,bi)=>bar.map((n,j)=>{
  let x=n;
  qs.forEach((q,qi)=>{
   if(q.t==='notes'&&q.bar===bi&&j>=q.from&&j<q.from+q.n)x={...x,miss:true,midi:null,step:34,col:'var(--ink-3)'};
   if(q.t==='mc'&&q.mark){if(q.mark[0].bi===bi&&q.mark[0].ni===j)x={...x,label:'x'};if(q.mark[1].bi===bi&&q.mark[1].ni===j)x={...x,label:'y'};}
  });
  return x;
 }));
 // a rhythm gap is shown as a box
 qs.forEach((q,qi)=>{if(q.t!=='rhythm')return;const b=bars[q.bar];const before=b.filter(n=>n.at<q.s-1e-6),after=b.filter(n=>n.at>=q.s+q.L-1e-6);bars[q.bar]=[...before,{d:q.L,box:true,label:String.fromCharCode(97+qi)},...after];});
 const bq=qs.find(q=>q.t==='bar');
 host.innerHTML=score({...pr,gap:11,bars,pick:!!bq,chosen:bq?S.ans[qs.indexOf(bq)]:null,right:S.marked&&bq?bq.a:null});
}
function drawWork(i){
 const q=S.set.qs[i],el=document.querySelector('[data-work="'+i+'"]');if(!el)return;
 el.innerHTML=workBars(q,S.ans[i],S.marked?mark(q,S.ans[i])===q.m:null);
 if(q.t==='rhythm'){const left=q.L-sum(flatCells(S.ans[i]||[]));document.querySelectorAll('[data-q="'+i+'"] [data-cell]').forEach(b=>{b.disabled=S.marked||sum(CELL_BY[b.dataset.cell].d)>left+1e-6;});const u=document.querySelector('[data-q="'+i+'"] [data-undo]');if(u)u.disabled=S.marked||!(S.ans[i]||[]).length;}
 if(q.t==='notes'){const r=document.querySelector('[data-read="'+i+'"]');if(r&&!S.marked){const a=S.ans[i]||[];r.textContent='Gap '+((S.sel[i]??0)+1)+' of '+q.n+' selected. '+(a.some(m=>m!=null)?'So far: '+a.map(m=>m==null?'?':letterName(spellIn(q.k,m))).join(', ')+'.':'');}}
}
function setup(){
 const root=document.querySelector('.au-set');if(!root)return;
 const x=S.set;
 x.qs.forEach((q,i)=>{q.idx=i;});
 drawPrint();
 x.qs.forEach((q,i)=>{if(q.t==='rhythm'||q.t==='notes')drawWork(i);});
 x.qs.forEach((q,i)=>{
  if(q.t!=='notes')return;
  const all=[...q.ans];const lo=Math.min(...all),hi=Math.max(...all);
  let from=lo-3,to=Math.max(hi+3,from+14);
  while(SR.SHARP[((from%12)+12)%12].length>1)from--;while(SR.SHARP[((to%12)+12)%12].length>1)to++;
  SR.keyboard(root.querySelector('[data-kb="'+i+'"]'),{from,to,onPlay:m=>{
   if(S.marked)return;const a=S.ans[i]||Array(q.n).fill(null),sel=S.sel[i]??0;a[sel]=m;S.ans[i]=a;
   const nxt=a.findIndex((v,k)=>v==null&&k>sel);S.sel[i]=nxt>=0?nxt:Math.min(sel+1,q.n-1);drawWork(i);
  }});
 });
 const play=root.querySelector('#au-play'),status=root.querySelector('#au-status');
 const label=()=>{
  if(S.kind!=='x'||S.marked){status.textContent=S.plays?'Play it again whenever you like.':'Press play to hear it.';return;}
  root.querySelectorAll('.au-hear i').forEach((d,k)=>d.classList.toggle('used',k<S.plays));
  status.textContent=S.plays>=x.plays?'That was the last hearing.':S.plays?'Hearing '+S.plays+' of '+x.plays+' done. Play it again when you are ready.':'Read the questions first, then press play.';
  play.disabled=S.plays>=x.plays&&!play.classList.contains('on');
 };
 label();
 play.onclick=()=>{
  if(play.classList.contains('on')){SR.stop();play.classList.remove('on');label();return;}
  if(S.kind==='x'&&!S.marked&&S.plays>=x.plays)return;
  S.plays++;play.classList.add('on');play.setAttribute('aria-label','Stop');
  status.textContent=S.kind==='x'&&!S.marked?'Hearing '+S.plays+' of '+x.plays+'…':'Playing…';
  SR.play(x.ev,{onEnd:()=>{play.classList.remove('on');play.setAttribute('aria-label','Play the extract');label();}}).then(ok=>{if(ok===false&&!SR.context()){status.textContent='Sound is not available in this browser.';}});
 };
 root.addEventListener('click',e=>{
  const t=e.target.closest('button,[data-slot],[data-bar]');if(!t||S.marked&&!t.closest('#au-result'))return;
  const li=t.closest('[data-q]'),i=li?+li.dataset.q:-1,q=i>=0?x.qs[i]:null;
  if(t.dataset.opt!=null&&q){S.ans[i]=+t.dataset.opt;li.querySelectorAll('[data-opt]').forEach(b=>b.setAttribute('aria-pressed',String(b===t)));return;}
  if(t.dataset.cell&&q){const a=S.ans[i]||[];if(sum(flatCells([...a,t.dataset.cell]))<=q.L+1e-6){S.ans[i]=[...a,t.dataset.cell];drawWork(i);playCell(t.dataset.cell);}return;}
  if(t.hasAttribute('data-undo')&&q){S.ans[i]=(S.ans[i]||[]).slice(0,-1);drawWork(i);return;}
  if(t.dataset.slot!=null&&q){S.sel[i]=+t.dataset.slot;drawWork(i);return;}
  const barN=t.dataset.bar||t.dataset.barpick;
  if(barN){const bi=x.qs.findIndex(qq=>qq.t==='bar');if(bi<0)return;S.ans[bi]=+barN;root.querySelectorAll('[data-barpick]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.barpick===+barN)));drawPrint();return;}
  if(t.id==='au-mark')finish();
 });
 root.addEventListener('keydown',e=>{const s=e.target.closest('[data-slot]');if(s&&(e.key==='Enter'||e.key===' ')){e.preventDefault();s.dispatchEvent(new MouseEvent('click',{bubbles:true}));}});
 root.querySelectorAll('.au-text').forEach(f=>f.addEventListener('input',()=>{S.ans[+f.closest('[data-q]').dataset.q]=f.value;}));
}
// hear a note-value cell on one note
function playCell(id){const ds=CELL_BY[id].d;let t=0;SR.play(ds.map(d=>{const e={t,midi:72,dur:d*.42*.9,inst:'piano',vol:.5};t+=d*.42;return e;}));}
function finish(){
 const x=S.set,root=document.querySelector('.au-set');
 S.marked=true;SR.stop();
 let got=0;const max=sum(x.qs.map(q=>q.m));
 x.qs.forEach((q,i)=>{
  const v=S.ans[i],m=mark(q,v);got+=m;
  const li=root.querySelector('[data-q="'+i+'"]');li.classList.add(m===q.m?'full':m?'part':'none');
  li.querySelector('.au-q-m').textContent=m+'/'+q.m;
  if(q.t==='mc')li.querySelectorAll('[data-opt]').forEach(b=>{b.disabled=true;if(+b.dataset.opt===q.a)b.classList.add('right');else if(+b.dataset.opt===v)b.classList.add('wrong');});
  if(q.t==='bar')li.querySelectorAll('[data-barpick]').forEach(b=>{b.disabled=true;if(+b.dataset.barpick===q.a)b.classList.add('right');else if(+b.dataset.barpick===v)b.classList.add('wrong');});
  li.querySelectorAll('input').forEach(f=>f.readOnly=true);
  if(q.t==='rhythm'||q.t==='notes')drawWork(i);
  const extra=q.t==='text'&&q.hint&&has(v,q.hint)&&!m?' A drone is close, but a note held in the bass under changing chords is a <b>pedal</b>.':'';
  const denied=q.t==='text'&&m===0&&(q.deny||[]).some(w=>has(v,w))&&q.accept.some(g=>g.some(w=>has(v,w)))?' Naming more than one answer scores nothing, as in a mark scheme.':'';
  const keyHint=q.t==='key'&&!m&&String(v||'').trim()&&!keysIn(v).length?' Give the letter and major or minor, for example “B♭ major”.':'';
  li.querySelector('[data-fb]').innerHTML=(q.t==='mc'||q.t==='bar'?'':'<p class="au-yours"><span>Your answer</span> '+esc(answerText(q,v))+'</p>')+'<p class="au-ms"><span>'+(m===q.m?'Right':'Answer')+'</span> '+esc(rightText(q))+(q.t==='rhythm'||q.t==='notes'?'':'')+'</p>'+(q.ms&&(q.t==='rhythm'||q.t==='notes')?'<p class="small muted">Mark scheme: '+q.ms.join('; ')+'.</p>':'')+'<p class="au-why">'+q.why+extra+denied+keyHint+'</p>';
  if(typeof recordAttempt==='function'&&m<q.m&&answerText(q,v)!=='—')try{recordAttempt('Listening workshop',(S.kind==='x'?'Extract '+S.seed:DRILLS[S.id][0])+' · '+q.q.replace(/<[^>]+>/g,''),answerText(q,v),m,q.m,rightText(q)+'. '+q.why.replace(/<[^>]+>/g,''));}catch{}
 });
 drawPrint();
 const st=load();
 if(S.kind==='x'){st.x=[{n:S.seed,got,max,at:Date.now()},...st.x.filter(e=>e.n!==S.seed)].slice(0,40);}
 else{const r=st.d[S.id]||{r:0,a:0,run:0,best:0};r.a++;if(got===max){r.r++;r.run=(r.run||0)+1;r.best=Math.max(r.best||0,r.run);}else r.run=0;st.d[S.id]=r;}
 save(st);
 const pct=max?Math.round(100*got/max):0;
 root.querySelector('#au-foot').hidden=true;
 const again=S.kind==='x'?'#aural.x'+newSeed():'#aural.'+S.id+'.'+newSeed();
 root.querySelector('#au-result').innerHTML='<section class="au-score-card"><div class="au-ring" style="--p:'+pct+'"><b>'+got+'</b><span>of '+max+'</span></div><div><h2>'+(pct>=80?'Strong listening.':pct>=50?'Good work: now fix the gaps.':'Keep going: listen for one thing at a time.')+'</h2>'+
  (x.about?'<p class="small">'+esc(x.about)+'</p>':'')+'<p class="small muted">Press play to hear it again as many times as you like, now that you know the answers.</p><div class="row"><a class="btn" href="'+again+'">'+(S.kind==='x'?'New extract':'Next one')+'</a><a class="btn ghost" href="#aural">Workshop</a></div></div></section>';
 const play=root.querySelector('#au-play');play.disabled=false;root.querySelector('#au-status').textContent='Marked. Play it again whenever you like.';
 root.querySelector('#au-result').scrollIntoView({block:'nearest',behavior:'smooth'});
}

// ------------------------------------------------------------------ routing: #aural, #aural.x<seed>, #aural.<drill>[.<seed>]
function mount(el,part){
 const [a,b]=String(part||'').split('.');
 let html;
 if(!a)html=home();
 else if(a[0]==='x'&&/^x\d*$/.test(a))html=view('x',null,+a.slice(1)||newSeed());
 else if(DRILL[a])html=view('drill',a,+b||newSeed());
 else html=home();
 el.outerHTML=html;
 if(a&&(a[0]==='x'||DRILL[a]))setup();
}
return {mount,DRILLS,_t:{dice,KEY,pitch,period,modulating,SCEN,DRILL,DEVICE_PIECE,mark,keysIn,intervalOf,split,CELLS,build,engrave,spellIn,letterName,rhythmGap,METRES}};
})();
