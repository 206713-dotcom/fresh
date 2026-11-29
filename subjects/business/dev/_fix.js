const fs=require('fs');
const dir='C:/Users/jayde/Documents/GitHub/fresh/subjects/business/videos/';
const p=dir+'1.5.2-role-of-stakeholder-groups.html';
let h=fs.readFileSync(p,'utf8');
const spec=fs.readFileSync('C:/Users/jayde/Documents/GitHub/fresh/subjects/business/SPEC.md','utf8');
const eng=spec.match(/```html\n([\s\S]*?)\n```/)[1];
// 1) media query rules: spec uses single leading space
eng.split('\n').forEach(line=>{
  if(/^ (\.|#|svg|input|output)/.test(line)){
    if(h.includes('\n  '+line.slice(1)))h=h.replace('\n  '+line.slice(1),'\n'+line);
  }
});
// 2) controls markup: spec uses one-space base indent inside #app
const engMarkup=eng.match(/<div id="app" class="paused">\n[\s\S]*?<\/div>\n<\/div>/)[0];
const fileMarkup=h.match(/<div id="app" class="paused">\n[\s\S]*?<\/div>\n<\/div>/)[0];
if(engMarkup!==fileMarkup){h=h.replace(fileMarkup,engMarkup);console.log('markup replaced');}
fs.writeFileSync(p,h);
// re-verify
const h2=fs.readFileSync(p,'utf8');
const norm=s=>s.replace(/\r\n/g,'\n').trim().split('\n').map(x=>x.trimEnd()).join('\n');
console.log('CSS byte-equal now:',norm(eng.match(/<style>([\s\S]*?)<\/style>/)[1])===norm(h2.match(/<style>([\s\S]*?)<\/style>/)[1]));
const engJs=eng.match(/\n\(function\(\)\{[\s\S]*?\}\)\(\);/)[0];
console.log('engine JS byte-identical:',h2.includes(engJs.trim()));
console.log('markup byte-identical:',h2.includes(engMarkup));
console.log('head byte-identical:',norm(eng.match(/<!DOCTYPE html>[\s\S]*?<title>([\s\S]*?)<\/title>/)[0].replace('__TITLE__','1.5.2 The role of stakeholder groups'))===norm(h2.match(/<!DOCTYPE html>[\s\S]*?<title>([\s\S]*?)<\/title>/)[0]));
fs.writeFileSync(dir+'_tmp.js',h2.match(/<script>([\s\S]*)<\/script>/)[1]);
