// Checks the Listening workshop's generated music and marking (node subjects/music/test/aural.js).
// For many seeds of every extract and drill: bars add up, notes are spelled right, melodies sit on chord tones on the beat,
// cadences, keys, intervals and time signatures in the answers match the music, every model answer scores full marks,
// and wrong answers do not.
const fs=require('fs'),path=require('path');
global.innerWidth=1280;global.SR={};global.localStorage={getItem:()=>null,setItem:()=>{}};
const AURAL=new Function(fs.readFileSync(path.join(__dirname,'..','aural.js'),'utf8')+';return AURAL;')();
const T=AURAL._t;
const NAT=[0,2,4,5,7,9,11],near=(a,b)=>Math.abs(a-b)<1e-6,sum=a=>a.reduce((s,x)=>s+x,0);
const RANGE={piano:[21,108],harpsichord:[41,89],violin:[55,100],viola:[48,88],cello:[36,76],flute:[60,96],clarinet:[50,91],trumpet:[54,84],guitar:[40,84],woodblock:[0,127]};
let fails=0,checks=0;
const fail=(msg,ctx)=>{fails++;if(fails<30)console.log('FAIL',msg,ctx||'');};
const ok=(c,msg,ctx)=>{checks++;if(!c)fail(msg,ctx);};
const CHORD={I:[0,2,4],ii:[1,3,5],iii:[2,4,6],IV:[3,5,7],V:[4,6,8],V7:[4,6,8,10],vi:[5,7,9],i:[0,2,4],iv:[3,5,7],VI:[5,7,9]};
// a separate interval namer, from semitones and letter steps
function ivName(a,b){const n=Math.abs(b.step-a.step)+1,s=Math.abs(b.midi-a.midi);const t={'3,3':'Minor 3rd','3,4':'Major 3rd','4,5':'Perfect 4th','4,6':'Augmented 4th','5,6':'Diminished 5th','5,7':'Perfect 5th','6,8':'Minor 6th','6,9':'Major 6th','7,10':'Minor 7th','7,11':'Major 7th','8,12':'Octave'};return t[n+','+s];}
function checkSet(label,set){
 const P=set.P,M=P.metre;
 // bars add up, notes are spelled consistently
 P.tune.forEach((bar,bi)=>{
  ok(near(sum(bar.map(n=>n.d)),M.bar),'bar length',label+' bar '+(bi+1)+' '+bar.map(n=>n.d));
  bar.forEach(n=>{if(n.rest)return;const li=((n.step%7)+7)%7,nat=(Math.floor(n.step/7)+1)*12+NAT[li];ok(n.midi===nat+n.acc,'spelling',label);ok(Math.abs(n.acc)<=1,'accidental size',label);
   // every note belongs to its key (major, or harmonic/melodic minor)
   const pc=((n.midi-n.k.pc)%12+12)%12,scale=n.k.minor?[0,2,3,5,7,8,9,10,11]:[0,2,4,5,7,9,11];ok(scale.includes(pc),'note outside the key',label+' '+n.midi+' in '+n.k.name);
  });
 });
 // on the beat, the melody sits on a note of the chord
 P.tune.forEach((bar,bi)=>bar.forEach(n=>{
  if(n.rest||!near(n.at%M.beat,0))return;
  const seg=P.bars[bi].segs.find(s=>n.at>=s.at-1e-6&&n.at<s.at+s.len-1e-6);
  const d=n.deg,tone=CHORD[seg.r].some(c=>(((d-c)%7)+7)%7===0);
  if(!tone&&!(label.includes('differ')))ok(false,'beat note not in chord',label+' bar '+(bi+1)+' '+seg.r+' deg '+d);else checks++;
  // and its actual pitch is a note of the chord as it sounds
  const pcs=CHORD[seg.r].map(c=>{const o=Math.floor(c/7),dd=c-o*7;return ((seg.k.minor?[0,2,3,5,7,8,11]:[0,2,4,5,7,9,11])[dd]+seg.k.pc)%12;});
  ok(pcs.includes(((n.midi%12)+12)%12),'beat pitch not in chord',label+' bar '+(bi+1)+' '+seg.r+' midi '+n.midi);
 }));
 // events are playable
 set.ev.forEach(e=>{const ms=Array.isArray(e.midi)?e.midi:[e.midi];const r=RANGE[e.inst||'piano'];ms.forEach(m=>ok(m>=r[0]&&m<=r[1],'out of range',label+' '+e.inst+' '+m));ok(e.t>=0&&e.dur>0&&e.vol>0&&e.vol<=1,'event timing',label);});
 // questions: model answers score full marks, wrong ones do not
 set.qs.forEach(q=>{
  q.k=P.home;q.beat=M.beat;
  if(q.t==='mc'){
   ok(q.a>=0&&q.a<q.opts.length,'mc answer index',label+' '+q.q);ok(new Set(q.opts).size===q.opts.length,'mc options repeat',label+' '+q.opts);
   ok(T.mark(q,q.a)===q.m,'mc full',label);ok(T.mark(q,(q.a+1)%q.opts.length)===0,'mc wrong',label);
   if(/cadence/.test(q.q)){
    const bar=/end of the extract/.test(q.q)?P.bars.length:4,segs=[...P.bars[bar-2].segs,...P.bars[bar-1].segs].slice(-2).map(s=>s.r),name=q.opts[q.a];
    const exp=/^V/.test(segs[0])&&/^(I|i)$/.test(segs[1])?'Perfect':/^(IV|iv)$/.test(segs[0])&&/^(I|i)$/.test(segs[1])?'Plagal':/^V/.test(segs[0])&&/^(vi|VI)$/.test(segs[1])?'Interrupted':/^V$/.test(segs[1])?'Imperfect':'?';
    ok(name===exp,'cadence answer',label+' '+segs+' '+name);
   }
   if(/time signature/.test(q.q))ok(q.opts[q.a]===M.id,'metre answer',label);
   if(/interval/.test(q.q)){const [x,y]=q.mark;ok(ivName(x.n,y.n)===q.opts[q.a],'interval answer',label+' '+q.opts[q.a]+' vs '+ivName(x.n,y.n));}
  }
  if(q.t==='key'){ok(T.mark(q,q.key.name)===q.m,'key full',label+' '+q.key.name);ok(T.mark(q,q.key.name.replace('♭','b'))===q.m,'key with b',label);
   const rel=Object.values(T.KEY).find(k=>k!==q.key&&k.sig===q.key.sig);if(rel)ok(T.mark(q,rel.name)===0,'relative key wrong',label);ok(T.mark(q,q.key.name.split(' ')[0])===0,'tonality needed',label);}
  if(q.t==='text'){q.accept.forEach(g=>ok(T.mark(q,g[0])>=1,'text accepts',label+' '+g[0]));ok(T.mark(q,'no idea')===0,'text wrong',label);
   if(q.deny&&q.deny.length)ok(T.mark(q,q.accept[0][0]+' or '+q.deny[0])===0,'list of guesses',label);}
  if(q.t==='rhythm'){
   const cells=T.split(q.ans,M.beat===1.5?T.CELLS.compound:T.CELLS.simple);ok(!!cells,'rhythm splits',label+' '+q.ans);
   ok(T.mark(q,cells)===q.m,'rhythm full',label);ok(near(sum(q.ans),q.L),'rhythm gap length',label);
   const alt=M.beat===1.5?['dc','dc','dc'].slice(0,Math.round(q.L/1.5)):Array(Math.round(q.L)).fill('q');if(alt.join()!==cells.join())ok(T.mark(q,alt)<q.m,'rhythm wrong',label);
  }
  if(q.t==='notes'){ok(T.mark(q,q.ans)===q.m,'notes full',label);ok(T.mark(q,q.ans.map(m=>m+1))===0,'notes wrong',label);ok(q.ans.length===q.n&&q.n>=3,'notes count',label);}
  if(q.t==='bar'){ok(T.mark(q,q.a)===q.m,'bar full',label);ok(q.a>=2&&q.a<=4,'bar range',label);}
 });
}
for(let seed=1;seed<=600;seed++){
 for(const id of ['x',...Object.keys(T.DRILL)]){
  const r=T.build(id==='x'?'x':'drill',id==='x'?null:id,seed);
  if(!r){fail('no set',id+' '+seed);continue;}
  checkSet(id+'#'+seed+(r.set.ctx&&/one bar/.test(r.set.ctx)?' differ':''),r.set);
  if(id==='differ')continue;
 }
}
// the modulating pieces end with a perfect cadence in the new key, whose leading note is heard
for(let seed=1;seed<=300;seed++){const D=T.dice(seed),P=T.modulating(D);const last=P.bars[7].segs[0],pen=P.bars[6].segs.slice(-1)[0];ok(last.k===P.nk&&pen.k===P.nk&&/^V/.test(pen.r),'modulation cadence',seed);}
// the same seed gives the same piece
const a=T.build('x',null,1234),b=T.build('x',null,1234);ok(JSON.stringify(a.set.ev)===JSON.stringify(b.set.ev),'seeded');
// key answers in other words
const kq={t:'key',m:1,key:T.KEY.Bb};['B flat major','Bb major','B♭ major','the key is b-flat major'].forEach(t=>ok(T.mark(kq,t)===1,'key words',t));['B major','Eb major','G minor','B flat'].forEach(t=>ok(T.mark(kq,t)===0,'key words wrong',t));
console.log(fails?fails+' failed of '+checks+' checks':'All '+checks+' checks passed');
process.exit(fails?1:0);
