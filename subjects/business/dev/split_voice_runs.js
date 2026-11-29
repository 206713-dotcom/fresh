const fs=require('fs');
const root='C:/Users/jayde/Documents/GitHub/fresh/';
const src=JSON.parse(fs.readFileSync(root+'subjects/business/dev/voice_source.json','utf8'));
for(let g=0;g<6;g++){
  const part=src.videos.filter((_,i)=>i%6===g);
  fs.writeFileSync(root+'subjects/business/dev/voice_run'+(g+1)+'.json',JSON.stringify({videos:part}));
  console.log('run'+(g+1)+': '+part.length+' videos, '+part.reduce((n,v)=>n+v.scenes.length,0)+' scenes');
}
