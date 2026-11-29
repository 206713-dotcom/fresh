const fs=require('fs'),path=require('path');
const root='C:/Users/jayde/Documents/GitHub/fresh/';
const base='C:/Users/jayde/.local/share/opencode/shell/b4e44919b328580a2c5831912a56b3187798290f/';
const files=['sh_221103090001Xy14A566hQR10F.out','sh_221105e46001BtwK6OIL6uEyiJ.out','sh_221109233001AO5u7xdEwTohq9.out'];
let done=0,total=0,logs=[];
files.forEach((f,i)=>{
  const p=base+f; let last='',count=0,expected=0;
  if(fs.existsSync(p)){
    const lines=fs.readFileSync(p,'utf8').split(/\r?\n/).filter(Boolean);
    count=lines.filter(l=>/^\[\d+\/\d+\]/.test(l)).length;
    const m=lines.join(' ').match(/rendering (\d+) scenes/); if(m) expected=parseInt(m[1]);
    last=lines[lines.length-1]||'';
  }
  const g=JSON.parse(fs.readFileSync(root+'subjects/business/dev/render_final'+(i+1)+'.json','utf8')).videos;
  const scenes=g.reduce((n,v)=>n+(v.scenes?v.scenes.length:0),0);
  done+=count; total+=scenes;
  logs.push('shell'+(i+1)+': '+count+'/'+scenes+' clips = '+Math.round(count/scenes*100)+'% | last: '+last.slice(0,90));
});
console.log(logs.join('\n'));
console.log('TOTAL '+done+'/'+total+' = '+Math.round(done/total*100)+'%');
