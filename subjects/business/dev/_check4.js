const fs=require('fs');
const h=fs.readFileSync('C:/Users/jayde/Documents/GitHub/fresh/subjects/business/videos/1.5.2-role-of-stakeholder-groups.html','utf8');
console.log('artwork uses flowline class:', /class="[^"]*flowline/.test(h));
console.log('artwork uses flow class:', /class="[^"]*flow[" ]/.test(h));
const script=h.split('<script>')[1];
const ids=[...script.matchAll(/id="([^"]+)"/g)].map(x=>x[1]);
const refs=[...script.matchAll(/url\(#([^)]+)\)/g)].map(x=>x[1]);
console.log('script ids:',ids.join(','));
console.log('script url refs:',refs.join(','));
console.log('unresolved:',refs.filter(r=>!ids.includes(r)));
// svg tag balance
console.log('svg open',(h.match(/<svg/g)||[]).length,'close',(h.match(/<\/svg>/g)||[]).length);
console.log('g open',(h.match(/<g /g)||[]).length,'g close',(h.match(/<\/g>/g)||[]).length);
// text overflow estimate per scene box widths
const texts=[...h.matchAll(/<text[^>]*font-size="(\d+)"[^>]*>([^<]*)</g)];
console.log('text nodes',texts.length);
// check every checkpoint correct index within opts
const vm=require('vm');const ctx={};vm.createContext(ctx);
vm.runInContext(script.split('\n(function(){')[0]+'\nglobalThis.O={V:VIDEO,N:NARRATION};',ctx);
ctx.O.V.scenes.forEach((s,i)=>{
  if(s.checkpoint){const c=s.checkpoint;console.log('cp scene',i+1,'opts',c.opts.length,'correct idx',c.correct,'valid',c.correct>=0&&c.correct<c.opts.length,'right/wrong present',!!c.right&&!!c.wrong);}
  if(s.quiz){s.quiz.forEach((q,k)=>console.log('quiz',k+1,'opts',q.opts.length,'correct',q.correct,'valid',q.correct<q.opts.length&&q.correct>=0,!!q.right&&!!q.wrong));}
});
console.log('no backticks in narration strings:',ctx.O.N.every(n=>!n.includes('`')&&!n.includes('$')));
