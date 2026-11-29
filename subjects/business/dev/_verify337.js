const fs=require('fs');
const dir='C:/Users/jayde/Documents/GitHub/fresh/subjects/business/videos/';
const p=dir+'3.3.7-entering-new-markets.html';
const h=fs.readFileSync(p,'utf8');
const js=h.match(/<script>([\s\S]*)<\/script>/)[1];
fs.writeFileSync(dir+'_tmp.js',js);
console.log('html bytes',h.length);
console.log('em dash present',h.includes('\u2014'));
console.log('en dash present',h.includes('\u2013'));
console.log('template interpolation in js',js.includes('$'+'{'));
console.log('external http refs',/https?:\/\//.test(h));
console.log('backtick count in js', (js.match(/`/g)||[]).length);

const spec=fs.readFileSync('C:/Users/jayde/Documents/GitHub/fresh/subjects/business/SPEC.md','utf8');
const eng=spec.match(/```html\n([\s\S]*?)\n```/)[1];
const engCss=eng.match(/<style>([\s\S]*?)<\/style>/)[1];
const fileCss=h.match(/<style>([\s\S]*?)<\/style>/)[1];
console.log('CSS identical:',engCss.trim()===fileCss.trim());
const engJsBody=eng.match(/\n\(function\(\)\{[\s\S]*?\}\)\(\);/)[0];
const fileJsBody='\n'+js.match(/\n\(function\(\)\{[\s\S]*?\}\)\(\);/)[0].trim().replace(/^\(function/,'\n(function');
console.log('engine JS body found in file:', js.includes(engJsBody.trim()));
const ctrl=eng.match(/<div id="app"[\s\S]*?<\/div>\n<\/div>/)[0];
console.log('markup identical:', h.includes('<div id="app" class="paused">') && h.includes('<div id="track" aria-label="Timeline"><div id="labels"></div><div id="fill"></div><div id="marks"></div></div>'));

// evaluate config only
const cfgSrc=js.split('\n(function(){')[0];
const vm=require('vm');
const box={};
vm.createContext(box);
vm.runInContext(cfgSrc+'\nglobalThis.OUT={VIDEO:VIDEO,NARRATION:NARRATION};',box);
const VIDEO=box.OUT.VIDEO, NARRATION=box.OUT.NARRATION, scenes=VIDEO.scenes;
console.log('id',VIDEO.id,'scenes',scenes.length,'narration',NARRATION.length,'match',scenes.length===NARRATION.length);
console.log('narration all nonempty strings',NARRATION.every(s=>typeof s==='string'&&s.trim().length>0));
console.log('kinds',scenes.map(s=>s.kind).join(','));
console.log('svg carrying scenes',scenes.filter(s=>s.svg).length);
console.log('checkpoint scenes',scenes.filter(s=>s.checkpoint).map(s=>s.name+':at'+s.checkpoint.at+'/dur'+s.dur+' opts'+s.checkpoint.opts.length+' correct'+s.checkpoint.correct).join(' | '));
scenes.filter(s=>s.example).forEach(s=>console.log('example',s.name,'steps',s.example.steps.length,'q:',s.example.q));
const rec=scenes.find(s=>s.kind==='recap');
console.log('recap quiz',rec.quiz.length,'opts',rec.quiz.map(q=>q.opts.length).join(','),'correct',rec.quiz.map(q=>q.correct).join(','),'suggestion?',!!rec.suggestion);
console.log('every scene has name+dur',scenes.every(s=>s.name&&s.dur),'title first',scenes[0].kind==='title');
console.log('title has number+name+learn',/1\.5\.2/.test(scenes[0].html)&&/What you.ll learn/.test(scenes[0].html));
// line delays staged
scenes.forEach(s=>{if(s.lines){const d=s.lines.map(l=>l[0]);console.log(s.name,'lines',s.lines.length,'delays',d.join(','),'max<dur',Math.max(...d)<s.dur,'key',s.lines.filter(l=>l[2]).length);}});
// ids
const ids=[...h.matchAll(/id="([^"]+)"/g)].map(x=>x[1]);
console.log('ids total',ids.length,'unique',new Set(ids).size,'dupes',ids.filter((v,i)=>ids.indexOf(v)!==i));
const refs=[...new Set([...h.matchAll(/url\(#([^)]+)\)/g)].map(x=>x[1]))];
console.log('url refs',refs.join(','),'all resolved',refs.every(r=>ids.includes(r)));
// draw targets exist
scenes.filter(s=>s.example).forEach(s=>{
  const targets=new Set();
  s.example.steps.forEach(st=>{if(st.draw){const src=st.draw.toString();[...src.matchAll(/#([A-Za-z0-9_-]+)/g)].forEach(m=>targets.add(m[1]));}});
  console.log('draw ids',[...targets].join(','),'all exist',[...targets].every(t=>ids.includes(t)));
});
// banned phrases
const banned=['in this video','as mentioned'];
console.log('banned hits',NARRATION.filter(n=>banned.some(b=>n.toLowerCase().includes(b))));
// us spellings sanity
console.log('american spellings',/\b(color|labor|organize|behavior|defense|center)\b/i.test(h.replace(/--neutral/g,'')));
console.log('dollar signs in html', (h.match(/\$/g)||[]).length);

