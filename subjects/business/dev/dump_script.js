const fs = require('fs');
const root='C:/Users/jayde/Documents/GitHub/fresh/subjects/business/data/';
const a=JSON.parse(fs.readFileSync(root+'syllabus_videos.json','utf8')).videos;
const b=JSON.parse(fs.readFileSync(root+'videos_manifest.json','utf8')).videos;
const all=a.concat(b);
let out='# FULL VOICEOVER SCRIPT — all 86 videos\n\n';
all.forEach(function(v){
  out+='## '+v.video_id+' | '+v.chapter_code+' | '+v.video_title+'\n\n';
  (v.scenes||[]).forEach(function(s){
    out+='Scene '+s.scene_number+' ('+s.start_sec+'-'+s.end_sec+'s): '+String(s.voiceover_script||'').trim()+'\n\n';
  });
});
fs.writeFileSync('C:/Users/jayde/Documents/GitHub/fresh/subjects/business/dev/FULL_SCRIPT.md',out);
console.log('wrote FULL_SCRIPT.md bytes='+out.length+' videos='+all.length+' scenes='+all.reduce((n,v)=>n+(v.scenes||[]).length,0));
